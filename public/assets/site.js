// 픽키맘 공개 화면 스크립트
(function () {
  'use strict';
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* 저장 안 되는 브라우저 */ } },
    del: function (k) { try { window.localStorage.removeItem(k); } catch (e) { /* 무시 */ } },
  };
  // 관리 화면에서 '이 기기 빼기'를 켠 기기는 세지 않아요.
  var noSelf = store.get('pm-noself') === '1';
  var lang = document.body.getAttribute('data-lang') || 'ko';

  function send(url, data) {
    if (noSelf) return;
    var body = JSON.stringify(data);
    try {
      if (navigator.sendBeacon) navigator.sendBeacon(url, new Blob([body], { type: 'application/json' }));
      else fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: body, keepalive: true });
    } catch (err) { /* 세지 못해도 화면은 그대로 */ }
  }
  var path = location.pathname;
  function hit(type, extra) {
    var d = { t: type, p: path };
    if (extra) for (var k in extra) d[k] = extra[k];
    send('/api/hit', d);
  }

  // 방문 집계: 쿠키 없이 날짜별 합계만 세요.
  (function () {
    var utm = '';
    try { utm = new URLSearchParams(location.search).get('utm_source') || ''; } catch (e) { utm = ''; }
    hit('pv', { r: document.referrer || '', u: utm, w: window.innerWidth || 0 });
  })();

  // 글을 끝까지 읽었는지 (한 화면에서 한 번만)
  var end = document.getElementById('read-end');
  if (end && 'IntersectionObserver' in window) {
    var started = Date.now();
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting && Date.now() - started > 8000) { hit('read'); io.disconnect(); }
    });
    io.observe(end);
  }

  // 픽키몰 예전 주소(/mall#s-진열대)로 오면 그 진열대 화면으로
  if (location.pathname === '/mall' && /^#s-[a-z]+$/.test(location.hash) && !document.querySelector(location.hash)) location.replace('/mall/' + location.hash.slice(3));

  // 진열대 화면: 지금 보는 진열대 단추가 보이게 옆으로 밀어 둬요
  var curShelf = document.querySelector('.mall-nav a[aria-current]');
  if (curShelf) curShelf.parentNode.scrollLeft = curShelf.offsetLeft - curShelf.parentNode.offsetLeft - 16;

  // 구매 링크 클릭 수 (날짜별 합계만 세요)
  document.addEventListener('click', function (e) {
    var ev = e.target.closest && e.target.closest('a[data-ev]');
    if (ev) hit(ev.getAttribute('data-ev'), { k: ev.getAttribute('data-k') || ev.getAttribute('href') || '' });
    var a = e.target.closest && e.target.closest('a[data-p]');
    if (a) send('/api/click', { p: Number(a.getAttribute('data-p')) });
    // 픽키몰 링크 (품목·자리·상품/비교만 세요)
    var mk = e.target.closest && e.target.closest('a[data-m]');
    if (mk) send('/api/click', { m: mk.getAttribute('data-m'), w: mk.getAttribute('data-w'), at: mk.getAttribute('data-at') });
    var l = e.target.closest && e.target.closest('.lang-menu a[data-lang]');
    if (l && l.getAttribute('data-lang') !== lang) { store.set('pm-lang', l.getAttribute('data-lang')); hit('lang'); }
    var menu = document.querySelector('details.lang[open]');
    if (menu && !menu.contains(e.target)) menu.removeAttribute('open');
  });

  // 사이트 안 검색어 (낱말별 횟수만)
  var sr = document.querySelector('[data-search]');
  if (sr && sr.getAttribute('data-search')) hit('search', { q: sr.getAttribute('data-search') });

  // 다른 언어 안내: 브라우저 언어에 맞는 번역이 있으면 한 번 알려 줘요.
  (function () {
    if (lang !== 'ko' || store.get('pm-lang')) return;
    var nav = (navigator.language || '').toLowerCase();
    var want = nav.indexOf('en') === 0 ? 'en' : nav.indexOf('zh') === 0 ? 'zh' : nav.indexOf('ja') === 0 ? 'ja' : '';
    if (!want) return;
    var code = { en: 'en', zh: 'zh-Hans', ja: 'ja' }[want];
    var alt = document.querySelector('link[rel="alternate"][hreflang="' + code + '"]');
    if (!alt) return;
    var text = { en: 'This page is available in English.', zh: '本页面提供中文版。', ja: 'このページは日本語でご覧いただけます。' }[want];
    var go = { en: 'View in English', zh: '查看中文版', ja: '日本語で見る' }[want];
    var bar = document.createElement('div');
    bar.className = 'lang-bar';
    bar.setAttribute('lang', code);
    bar.innerHTML = '<span></span><a class="btn btn-sm"></a><button type="button" aria-label="Close">×</button>';
    bar.querySelector('span').textContent = text;
    var link = bar.querySelector('a');
    link.textContent = go;
    link.href = alt.getAttribute('href');
    link.addEventListener('click', function () { store.set('pm-lang', want); });
    bar.querySelector('button').addEventListener('click', function () { store.set('pm-lang', 'ko'); bar.remove(); });
    document.body.insertBefore(bar, document.body.firstChild);
  })();

  // 준비물 목록: 체크는 이 기기에만 저장
  var page = document.querySelector('.list-page');
  if (page) {
    var key = 'pm-list:' + page.getAttribute('data-list');
    var saved = {};
    try { saved = JSON.parse(store.get(key) || '{}') || {}; } catch (e) { saved = {}; }
    var boxes = page.querySelectorAll('input[type="checkbox"][data-k]');
    var paint = function (box) { box.closest('li').classList.toggle('done', box.checked); };
    var counted = false;
    boxes.forEach(function (box) {
      box.checked = !!saved[box.getAttribute('data-k')];
      paint(box);
      box.addEventListener('change', function () {
        if (box.checked) saved[box.getAttribute('data-k')] = 1; else delete saved[box.getAttribute('data-k')];
        store.set(key, JSON.stringify(saved));
        paint(box);
        if (!counted) { counted = true; hit('list_check'); }
      });
    });
    var chips = page.querySelectorAll('.list-filter [data-f]');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.getAttribute('data-f');
        chips.forEach(function (c) { c.classList.toggle('on', c === chip); c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
        page.querySelectorAll('.li li').forEach(function (li) { li.hidden = !!f && li.getAttribute('data-state') !== f; });
        page.querySelectorAll('.lg').forEach(function (g) {
          g.hidden = !g.querySelector('.li li:not([hidden])');
        });
      });
    });
    page.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-act]');
      if (!btn) return;
      if (btn.getAttribute('data-act') === 'print') { hit('print'); window.print(); }
      if (btn.getAttribute('data-act') === 'clear' && window.confirm(page.getAttribute('data-confirm') || '')) {
        saved = {};
        store.del(key);
        boxes.forEach(function (box) { box.checked = false; paint(box); });
      }
    });
  }

  // 틀린 곳 알려 주기
  var rf = document.querySelector('.report-f');
  if (rf) {
    rf.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = rf.querySelector('.report-msg');
      var btn = rf.querySelector('button');
      btn.disabled = true;
      fetch('/api/report', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ path: rf.getAttribute('data-path'), title: rf.getAttribute('data-title'), message: rf.message.value, contact: rf.contact.value }),
      }).then(function (r) { return r.json(); }).then(function (d) {
        if (d && d.ok) { rf.reset(); msg.textContent = '보내 주셔서 고마워요. 확인해서 고칠게요.'; }
        else { msg.textContent = (d && d.message) || '보내지 못했어요. 잠시 뒤에 다시 해 주세요.'; btn.disabled = false; }
      }).catch(function () { msg.textContent = '보내지 못했어요. 잠시 뒤에 다시 해 주세요.'; btn.disabled = false; });
    });
  }

  // ───────── 편의 기능 (이 기기에만 저장해요) ─────────
  var J = {
    get: function (k, fb) { try { var v = JSON.parse(store.get(k)); return v == null ? fb : v; } catch (e) { return fb; } },
    set: function (k, v) { store.set(k, JSON.stringify(v)); },
  };
  function toast(msg) {
    var t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toast.tm); toast.tm = setTimeout(function () { t.classList.remove('on'); }, 2600);
  }
  // 글자 크게
  var big = document.querySelector('.hd-big');
  if (big) {
    var paintBig = function () { var on = document.documentElement.classList.contains('big'); big.setAttribute('aria-pressed', on ? 'true' : 'false'); };
    paintBig();
    big.addEventListener('click', function () {
      var on = document.documentElement.classList.toggle('big');
      store.set('pm-big', on ? '1' : '0'); paintBig();
      toast(on ? '글자를 크게 보여 드려요.' : '글자 크기를 원래대로 돌렸어요.');
    });
  }
  // 저장한 글 수
  function paintCount() {
    var n = J.get('pm-saved', []).length, c = document.querySelector('.hd-cnt');
    if (c) { c.textContent = n > 99 ? '99+' : String(n); c.hidden = !n; }
  }
  paintCount();
  // 글 저장(♡)
  document.querySelectorAll('[data-save]').forEach(function (b) {
    var p = b.getAttribute('data-save');
    var paint = function () {
      var on = J.get('pm-saved', []).indexOf(p) >= 0;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
      var h = b.querySelector('.hrt'); if (h) h.textContent = on ? '♥' : '♡';
      var t = b.querySelector('.g-save-t'); if (t) t.textContent = on ? '저장함' : '저장';
    };
    paint();
    b.addEventListener('click', function () {
      var l = J.get('pm-saved', []), i = l.indexOf(p);
      if (i >= 0) { l.splice(i, 1); toast('저장을 뺐어요.'); } else { l.unshift(p); toast('내 목록에 저장했어요. 위쪽 ♡에서 다시 볼 수 있어요.'); hit('save', { k: p }); }
      J.set('pm-saved', l.slice(0, 300)); paint(); paintCount();
    });
  });
  // 최근 본 글
  if (/^\/(benefits|life|forms)\/[a-z0-9-]+$/.test(path)) {
    var rec = J.get('pm-recent', []).filter(function (x) { return x !== path; });
    rec.unshift(path); J.set('pm-recent', rec.slice(0, 20));
  }
  // 공유: 휴대전화에서는 카카오톡·문자 같은 공유 창을 띄우고, 컴퓨터에서는 링크를 복사해요.
  function shareUrl() { return location.href.replace(/[?&]utm_[^&#]*/g, ''); }
  function shareTitle() { var h = document.querySelector('h1'); return (h ? h.textContent.trim() + ' | ' : '') + '픽키맘'; }
  function copy(text, done) {
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, function () { window.prompt('이 주소를 복사하세요', text); });
    else { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { window.prompt('이 주소를 복사하세요', text); } ta.remove(); }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-sh]');
    if (!b) return;
    var how = b.getAttribute('data-sh'), url = shareUrl(), title = shareTitle();
    if (how === 'print') { hit('print'); window.print(); return; }
    if (how === 'sms') { hit('share', { k: 'sms' }); location.href = 'sms:?&body=' + encodeURIComponent(title + '\n' + url); return; }
    if (how === 'native' && navigator.share) {
      navigator.share({ title: title, url: url }).then(function () { hit('share', { k: 'native' }); }).catch(function () {});
      return;
    }
    copy(url, function () { hit('share', { k: 'copy' }); toast('링크를 복사했어요. 카카오톡이나 문자에 붙여 넣어 보내세요.'); });
  });
  // 목록 안에서 찾기
  var lf = document.querySelector('[data-filter]');
  if (lf) {
    var grid = document.querySelector(lf.getAttribute('data-filter'));
    var cards = grid ? grid.querySelectorAll('[data-q]') : [];
    var cnt = document.querySelector('.lf-n'), none = document.querySelector('.lf-empty');
    lf.addEventListener('input', function () {
      var words = lf.value.trim().toLowerCase().split(/\s+/).filter(Boolean), n = 0;
      cards.forEach(function (c) {
        var q = c.getAttribute('data-q'), show = words.every(function (w) { return q.indexOf(w) >= 0; });
        c.hidden = !show; if (show) n++;
      });
      if (cnt) cnt.textContent = n + (lf.getAttribute('data-unit') || '편');
      if (none) none.hidden = n > 0;
    });
  }
  // 체크표를 눌러 확인한 줄 표시 (이 기기에만)
  var gbody = document.querySelector('.g-body');
  if (gbody) {
    // 금액표처럼 읽기만 하는 표에는 붙이지 않고, 머리 칸에 '확인'이 있는 체크표에만 붙여요
    var ck = J.get('pm-rows:' + path, {}), isCk = function (t) { return /확인/.test((t.querySelector('thead') || t).textContent) && t.querySelector('thead'); };
    gbody.querySelectorAll('.tbl tbody tr').forEach(function (tr, i) {
      if (!isCk(tr.closest('table'))) return;
      tr.classList.add('rowck'); tr.tabIndex = 0;
      if (ck[i]) tr.classList.add('is-done');
      var tog = function () { tr.classList.toggle('is-done'); var c = J.get('pm-rows:' + path, {}); if (tr.classList.contains('is-done')) c[i] = 1; else delete c[i]; J.set('pm-rows:' + path, c); };
      tr.addEventListener('click', function (e) { if (!e.target.closest('a')) tog(); });
      tr.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
    });
    var firstTbl = [].filter.call(gbody.querySelectorAll('.tbl'), isCk)[0];
    if (firstTbl) { var hint = document.createElement('p'); hint.className = 'rowck-hint'; hint.textContent = '표의 줄을 누르면 확인한 항목으로 표시돼요.'; firstTbl.parentNode.insertBefore(hint, firstTbl); }
  }

  // ───────── 협찬·리뷰·제휴 문의 ─────────
  var inq = document.querySelector('form[data-inquiry]');
  if (inq) {
    var err = inq.querySelector('.pt-err'), doneBox = document.querySelector('.pt-done');
    // '이 내용으로 문의' 카드를 누르면 문의 종류가 골라져요.
    document.querySelectorAll('[data-pick-type]').forEach(function (a) {
      a.addEventListener('click', function () {
        var r = inq.querySelector('input[name=type][value="' + a.getAttribute('data-pick-type') + '"]');
        if (r) r.checked = true;
      });
    });
    // 쓰던 내용은 이 기기에 잠깐 남겨 두었다가(연락처 제외) 보내면 지워요.
    var DKEY = 'pm-inq-draft';
    try { var d0 = JSON.parse(sessionStorage.getItem(DKEY) || 'null'); if (d0) ['company', 'product', 'timing', 'message'].forEach(function (k) { if (d0[k] && inq[k] && !inq[k].value) inq[k].value = d0[k]; }); } catch (e) { /* 없음 */ }
    inq.addEventListener('input', function () {
      try { sessionStorage.setItem(DKEY, JSON.stringify({ company: inq.company.value, product: inq.product.value, timing: inq.timing.value, message: inq.message.value })); } catch (e) { /* 저장 못 해도 괜찮아요 */ }
    });
    var busy = false;
    inq.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      var need = [['company', '회사·브랜드 이름을 적어 주세요.'], ['name', '담당자 이름을 적어 주세요.'], ['email', '답장 받을 이메일을 적어 주세요.'], ['message', '문의 내용을 적어 주세요.']];
      for (var i = 0; i < need.length; i++) {
        var f = inq[need[i][0]];
        if (!f.value.trim()) { err.textContent = need[i][1]; f.focus(); return; }
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inq.email.value.trim())) { err.textContent = '이메일 주소를 확인해 주세요.'; inq.email.focus(); return; }
      if (!inq.agree.checked) { err.textContent = '개인정보 수집·이용에 동의해 주세요.'; inq.agree.focus(); return; }
      var body = {};
      ['ref', 'website', 'company', 'name', 'email', 'phone', 'category', 'product', 'url', 'offer', 'timing', 'message'].forEach(function (k) { body[k] = inq[k].value; });
      body.type = (inq.querySelector('input[name=type]:checked') || {}).value || 'etc';
      body.agree = 1;
      if (body.url && !/^https?:\/\//i.test(body.url)) body.url = 'https://' + body.url;
      busy = true; err.textContent = '';
      var btn = inq.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = '보내는 중…';
      fetch('/api/inquiry', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && j.ok, j: j }; }); })
        .then(function (res) {
          if (!res.ok) throw new Error(res.j.message || '보내지 못했어요. 잠시 뒤에 다시 시도해 주세요.');
          try { sessionStorage.removeItem(DKEY); } catch (e2) { /* 무시 */ }
          inq.hidden = true; doneBox.hidden = false;
          doneBox.querySelector('.pt-no-v').textContent = res.j.no;
          doneBox.focus(); doneBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        })
        .catch(function (ex) { err.textContent = ex.message; busy = false; btn.disabled = false; btn.textContent = '문의 보내기'; });
    });
  }
})();
