// 픽키맘 계산기와 내 목록. 넣은 값은 서버로 보내지 않고 이 화면 안에서만 계산해요.
(function () {
  'use strict';
  var store = {
    get: function (k, fb) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? fb : v; } catch (e) { return fb; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var data = function (id) { var el = document.getElementById(id); try { return el ? JSON.parse(el.textContent) : null; } catch (e) { return null; } };
  var num = function (v) { var n = Number(String(v == null ? '' : v).replace(/[^\d.\-]/g, '')); return isFinite(n) ? n : 0; };
  var won = function (n) { return Math.round(n).toLocaleString('ko-KR') + '원'; };
  var pct1 = function (n) { return (Math.round(n * 10) / 10).toLocaleString('ko-KR') + '%'; };

  // 날짜는 한국 날짜 그대로 다뤄요 (시간대 영향 없게 UTC 자정 기준)
  function parseDay(s) { var m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null; }
  function today() { var d = new Date(Date.now() + 9 * 3600e3); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())); }
  function addDays(d, n) { return new Date(d.getTime() + n * 86400e3); }
  function addMonths(d, n) {
    var y = d.getUTCFullYear(), m = d.getUTCMonth() + n, day = d.getUTCDate();
    var last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return new Date(Date.UTC(y, m, Math.min(day, last)));
  }
  var WD = ['일', '월', '화', '수', '목', '금', '토'];
  function fmt(d) { return d.getUTCFullYear() + '년 ' + (d.getUTCMonth() + 1) + '월 ' + d.getUTCDate() + '일(' + WD[d.getUTCDay()] + ')'; }
  function iso(d) { return d.toISOString().slice(0, 10); }
  function diffDays(a, b) { return Math.round((b - a) / 86400e3); }
  function monthsOld(birth, at) {
    var m = (at.getUTCFullYear() - birth.getUTCFullYear()) * 12 + at.getUTCMonth() - birth.getUTCMonth();
    if (at.getUTCDate() < birth.getUTCDate()) m -= 1;
    return m;
  }

  // 결과를 주소(#)에 담아 공유하면 받은 사람도 같은 결과를 봐요.
  function setHash(params) {
    var q = Object.keys(params).filter(function (k) { return params[k] !== '' && params[k] != null; })
      .map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]); }).join('&');
    try { history.replaceState(null, '', location.pathname + (q ? '#' + q : '')); } catch (e) { location.hash = q; }
  }
  function getHash() {
    var out = {};
    location.hash.replace(/^#/, '').split('&').forEach(function (p) {
      if (!p) return;
      var i = p.indexOf('=');
      if (i > 0) out[decodeURIComponent(p.slice(0, i))] = decodeURIComponent(p.slice(i + 1));
    });
    return out;
  }
  function showOut(html) {
    var out = $('#out');
    out.innerHTML = html;
    out.hidden = false;
    document.body.classList.add('has-out');
    return out;
  }
  function scrollToOut() { var out = $('#out'); if (out && out.scrollIntoView) out.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  function flash(msg) { var el = $('.sh-msg'); if (el) { el.textContent = msg; setTimeout(function () { el.textContent = ''; }, 3500); } }

  // 계산 결과를 '내 목록'에 저장
  function saveResult(key, title, summary) {
    var list = store.get('pm-results', []);
    var url = location.pathname + location.hash;
    list = list.filter(function (r) { return r.url !== url; });
    list.unshift({ key: key, title: title, summary: summary, url: url, at: iso(today()) });
    store.set('pm-results', list.slice(0, 20));
    flash('내 목록에 저장했어요. 위쪽 ♡ 내 목록에서 다시 볼 수 있어요.');
  }
  var counted = false;
  function countUse(key) {
    if (counted) return; counted = true;
    try {
      if (localStorage.getItem('pm-noself') === '1') return;
      var b = JSON.stringify({ t: 'tool', p: location.pathname, k: key });
      if (navigator.sendBeacon) navigator.sendBeacon('/api/hit', new Blob([b], { type: 'application/json' }));
    } catch (e) { /* 세지 못해도 괜찮아요 */ }
  }
  function resultActions(key, title, summary) {
    countUse(key);
    var wrap = document.createElement('div');
    wrap.className = 'out-acts';
    wrap.innerHTML = '<button type="button" class="btn btn-line btn-sm" data-save>이 결과 저장</button><button type="button" class="btn btn-line btn-sm" data-sh="native">결과 공유</button><button type="button" class="btn btn-line btn-sm" data-sh="print">인쇄</button>';
    wrap.querySelector('[data-save]').addEventListener('click', function () { saveResult(key, title, summary); });
    $('#out').appendChild(wrap);
  }
  // 체크하며 보기: 확인한 항목 표시 (이 기기에만)
  function bindChecks(root) {
    var done = store.get('pm-checked', {});
    $$('input[data-chk]', root).forEach(function (cb) {
      var k = cb.getAttribute('data-chk');
      cb.checked = !!done[k];
      cb.closest('li').classList.toggle('is-done', cb.checked);
      cb.addEventListener('change', function () {
        var d = store.get('pm-checked', {});
        if (cb.checked) d[k] = 1; else delete d[k];
        store.set('pm-checked', d);
        cb.closest('li').classList.toggle('is-done', cb.checked);
      });
    });
  }

  var INDEX = data('guide-index') || [];
  var MEDIAN = data('median') || {};
  var TAGS = data('tag-labels') || {};
  function medianPct(size, incomeMan) {
    var y = today().getUTCFullYear();
    var year = MEDIAN[y] ? y : (y > 2027 ? 2027 : 2026);
    var base = MEDIAN[year] ? MEDIAN[year][Math.min(Math.max(size, 1), 7) - 1] : 0;
    return { year: year, base: base, pct: base ? (incomeMan * 10000) / base * 100 : 0 };
  }
  var KIND_LABEL = { benefit: '지원금', life: '생활꿀팁', form: '서식' };
  var dlText = function (d) { if (!d) return ''; var t = parseDay(d); var n = diffDays(today(), t); return n < 0 ? '' : (n === 0 ? '오늘 마감' : 'D-' + n); };

  // ───────── 우리 집 혜택 찾기 ─────────
  function finder(form) {
    function read() {
      var tags = $$('input[name=tag]:checked', form).map(function (i) { return i.value; });
      var region = ($('input[name=region]:checked', form) || {}).value || 'other';
      return { tags: tags, region: region, size: num(form.size.value) || 4, income: form.income.value === '' ? null : num(form.income.value) };
    }
    function fill(s) {
      var tags = (s.t || '').split(',');
      $$('input[name=tag]', form).forEach(function (i) { i.checked = tags.indexOf(i.value) >= 0; });
      if (s.r) $$('input[name=region]', form).forEach(function (i) { i.checked = i.value === s.r; });
      if (s.n) form.size.value = s.n;
      if (s.m) form.income.value = s.m;
    }
    function run(scroll) {
      var st = read();
      if (!st.tags.length && st.income == null) { showOut('<p class="out-empty">아이 나이나 집 상황을 하나 이상 골라 주세요.</p>'); if (scroll) scrollToOut(); return; }
      setHash({ t: st.tags.join(','), r: st.region, n: st.income == null ? '' : st.size, m: st.income == null ? '' : st.income });
      var mp = st.income == null ? null : medianPct(st.size, st.income);
      var tags = st.tags.slice();
      var autoLow = mp && mp.pct <= 65 && tags.indexOf('lowinc') < 0;
      if (autoLow) tags.push('lowinc');
      var regionOk = function (r) {
        if (!r || r === 'local') return true;
        return r.split(',').indexOf(st.region) >= 0;
      };
      var skipped = 0;
      var match = [], basic = [], extra = [];
      INDEX.forEach(function (g) {
        var hit = g.g.filter(function (t) { return tags.indexOf(t) >= 0; });
        if (!regionOk(g.r)) { if (hit.length && g.k === 'benefit') skipped++; return; }
        if (g.k === 'benefit') {
          if (hit.length) match.push({ g: g, hit: hit });
          else if (g.g.indexOf('all') >= 0) basic.push({ g: g, hit: [] });
        } else if (hit.length) extra.push({ g: g, hit: hit });
      });
      var order = function (a, b) { return b.hit.length - a.hit.length || (a.g.d && !b.g.d ? -1 : 0) || INDEX.indexOf(a.g) - INDEX.indexOf(b.g); };
      match.sort(order); extra.sort(order);
      function item(x) {
        var g = x.g, badges = [];
        if (g.d && dlText(g.d)) badges.push('<span class="dl dl-soon">' + dlText(g.d) + '</span>');
        if (g.r === 'local') badges.push('<span class="ob ob-r">지역마다 달라요</span>');
        else if (g.r) badges.push('<span class="ob ob-r">' + (g.r === 'seoul' ? '서울' : '서울·경기') + '</span>');
        if (g.i) {
          if (mp) badges.push(mp.pct <= g.i ? '<span class="ob ob-ok">소득 기준 ' + g.i + '% · 우리 집 약 ' + pct1(mp.pct) + '</span>' : '<span class="ob ob-no">소득 기준 ' + g.i + '%를 넘을 수 있어요</span>');
          else badges.push('<span class="ob">소득 기준 중위 ' + g.i + '% 이하</span>');
        }
        var why = x.hit.filter(function (t) { return TAGS[t]; }).map(function (t) { return TAGS[t]; }).slice(0, 2).join(' · ');
        return '<li><label class="oc"><input type="checkbox" data-chk="' + esc(g.c) + '" aria-label="확인함 표시"></label><a href="' + esc(g.p) + '"><span class="ok-k">' + KIND_LABEL[g.k] + '</span><b>' + esc(g.t) + '</b>' + (why ? '<span class="why">' + esc(why) + '</span>' : '') + (badges.length ? '<span class="obs">' + badges.join('') + '</span>' : '') + '</a></li>';
      }
      var html = '<div class="out-hd"><h2>확인해 볼 지원 <b>' + match.length + '</b>가지</h2>' +
        (mp ? '<p>입력한 소득은 ' + mp.year + '년 ' + st.size + '인 가구 기준중위소득(' + won(mp.base) + ')의 <b>약 ' + pct1(mp.pct) + '</b>예요. 실제 선정에 쓰는 소득인정액은 재산까지 반영해 달라질 수 있어요.' + (autoLow ? ' 소득이 낮은 가구가 받을 수 있는 지원도 함께 넣었어요.' : '') + '</p>' : '') +
        (skipped ? '<p class="muted">다른 지역 사업 ' + skipped + '가지는 뺐어요.</p>' : '') +
        '<p class="muted">오른쪽 칸을 누르면 \'확인함\'으로 표시돼요. 이 기기에만 남아요.</p></div>';
      html += match.length ? '<ol class="olist">' + match.map(item).join('') + '</ol>' : '<p class="out-empty">고른 상황에 딱 맞는 지원 글이 아직 없어요. 아래 기본 확인부터 해 보세요.</p>';
      if (basic.length) html += '<h3 class="out-h3">누구나 한 번씩 확인해 볼 것</h3><ol class="olist">' + basic.slice(0, 10).map(item).join('') + '</ol>';
      if (extra.length) html += '<h3 class="out-h3">함께 쓰면 좋은 서식·생활꿀팁</h3><ol class="olist">' + extra.slice(0, 12).map(item).join('') + '</ol>';
      html += '<p class="out-note">이 목록은 고른 상황과 관련 있는 글을 모은 거예요. 실제로 받을 수 있는지는 글마다 적힌 공식 창구에서 확인해 주세요.</p>';
      var out = showOut(html);
      bindChecks(out);
      resultActions('benefit-finder', '우리 집 혜택 찾기', st.tags.map(function (t) { return TAGS[t]; }).filter(Boolean).slice(0, 3).join(', ') + ' · 지원 ' + match.length + '가지');
      if (scroll) scrollToOut();
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); run(true); });
    form.addEventListener('reset', function () { setTimeout(function () { $('#out').hidden = true; setHash({}); }, 0); });
    var h = getHash();
    if (h.t || h.m) { fill(h); run(false); }
  }

  // ───────── 기준중위소득 ─────────
  var STEPS = [[32, '생계급여'], [40, '의료급여'], [48, '주거급여'], [50, '교육급여'], [60, ''], [65, ''], [100, ''], [120, ''], [150, ''], [180, '']];
  function median(form) {
    function run(scroll) {
      var size = num(form.size.value) || 4, inc = num(form.income.value);
      if (!form.income.value) { showOut('<p class="out-empty">가구 월 소득을 만 원 단위로 넣어 주세요.</p>'); return; }
      setHash({ n: size, m: inc });
      var rows = [2026, 2027].filter(function (y) { return MEDIAN[y]; }).map(function (y) {
        var base = MEDIAN[y][size - 1];
        return { y: y, base: base, pct: inc * 10000 / base * 100 };
      });
      var cur = medianPct(size, inc);
      var html = '<div class="out-hd"><h2>' + size + '인 가구 월 ' + inc.toLocaleString('ko-KR') + '만 원은</h2></div>' +
        '<div class="big-nums">' + rows.map(function (r) { return '<div class="bn"><span>' + r.y + '년 기준</span><b>약 ' + pct1(r.pct) + '</b><em>기준중위소득 ' + won(r.base) + '</em></div>'; }).join('') + '</div>' +
        '<h3 class="out-h3">' + cur.year + '년 구간별로 보면</h3><ul class="steps">' + STEPS.map(function (s) {
          var line = cur.base * s[0] / 100, ok = cur.pct <= s[0];
          return '<li class="' + (ok ? 'in' : '') + '"><b>' + s[0] + '%</b><span>' + won(line) + (s[1] ? ' · ' + s[1] : '') + '</span><em>' + (ok ? '안쪽' : '넘음') + '</em></li>';
        }).join('') + '</ul>';
      var withInc = INDEX.filter(function (g) { return g.i; }).sort(function (a, b) { return a.i - b.i; });
      var inside = withInc.filter(function (g) { return cur.pct <= g.i; }), outside = withInc.filter(function (g) { return cur.pct > g.i; });
      var li = function (g) { return '<li><a href="' + esc(g.p) + '"><span class="ok-k">기준 ' + g.i + '%</span><b>' + esc(g.t) + '</b></a></li>'; };
      if (inside.length) html += '<h3 class="out-h3">소득 기준 안쪽일 수 있는 지원</h3><ol class="olist olist-s">' + inside.map(li).join('') + '</ol>';
      if (outside.length) html += '<h3 class="out-h3">소득 기준을 넘을 수 있는 지원</h3><ol class="olist olist-s olist-dim">' + outside.map(li).join('') + '</ol>';
      html += '<p class="out-note">세전 월 소득만으로 어림한 값이에요. 실제 선정은 소득인정액(소득 평가액 + 재산의 소득 환산액)으로 해요. <a href="/tools/benefit-finder">우리 집 혜택 찾기</a>에서 상황과 함께 골라 보세요.</p>';
      showOut(html);
      resultActions('median-income', '기준중위소득 계산', size + '인 가구 월 ' + inc + '만 원 · 약 ' + pct1(cur.pct));
      if (scroll) scrollToOut();
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); run(true); });
    var h = getHash();
    if (h.m) { form.size.value = h.n || 4; form.income.value = h.m; run(false); }
  }

  // ───────── 아기 생일로 보는 날짜 ─────────
  function babyDates(form) {
    function items(b, order) {
      var y = b.getUTCFullYear();
      var L = [
        { d: addMonths(b, 1), t: '출생신고 기한', n: '출생 후 1개월 이내에 해요. 30일로 바꿔 세기보다 이 날짜보다 일찍 마치는 걸 목표로 해요.', p: '/forms/after-birth-checklist' },
        { d: addDays(b, 59), t: '부모급여·아동수당 60일째', n: '출생일을 포함해 60일 안에 신청하면 태어난 달부터 받을 수 있어요. 행복출산으로 한 번에 신청해요.', p: '/benefits/happy-birth' },
        { d: addDays(b, 59), t: '기저귀·조제분유 바우처 60일째', n: '대상 가구라면 60일 안에 신청할 때 24개월분을 받아요. 늦으면 남은 기간만큼이에요.', p: '/benefits/diaper-formula-voucher' },
        { d: addDays(b, 60), t: '산모·신생아 방문 돌봄 신청 마감 무렵', n: '통상 출산 예정일 40일 전부터 출산 후 60일까지 신청해요. 예외는 보건소에서 확인해요.', p: '/benefits/postpartum-home-care' },
        { d: addDays(b, 119), t: '배우자 출산휴가 120일째', n: '유급 20일을 이날까지 모두 써야 해요. 3번까지 나눠 쓸 수 있어요.', p: '/benefits/spouse-maternity-leave-20-days' },
        { d: addMonths(b, 12), t: '생후 12개월', n: '2026년 일반 기준으로 부모급여가 월 100만 원에서 50만 원으로 바뀌어요. 어린이집에 다니면 보육료로 바뀌어요.', p: '/benefits/parent-pay-daycare-change' },
        { d: addMonths(b, 18), t: '생후 18개월', n: '6+6 부모함께 육아휴직은 아이가 생후 18개월 이내일 때 부모가 차례로 또는 함께 써야 특례가 적용돼요.', p: '/benefits/six-plus-six-parental-leave' },
        { d: addMonths(b, 24), t: '생후 24개월', n: '부모급여가 끝나요. 첫만남이용권은 출생일로부터 2년이 지나면 남은 포인트를 쓸 수 없어요(' + (order > 1 ? '둘째 이상 300만 원' : '첫째 200만 원') + ').', p: '/benefits/first-meeting-voucher' },
        { d: addMonths(b, 36), t: '생후 3년', n: '출산가구 전기요금 복지할인은 출생일로부터 3년 미만인 영아가 있는 가구가 대상이에요.', p: '/benefits/birth-household-electricity-discount' },
        { d: new Date(Date.UTC(y + 6, 11, 1)), t: '취학통지서를 받는 달', n: '만 6세가 된 해 12월에 취학통지서를 받아요. 정부24 온라인 발급 기간은 해마다 공지를 확인해요.', p: '/forms/school-enrollment-notice' },
        { d: new Date(Date.UTC(y + 7, 2, 2)), t: '초등학교 입학', n: '만 6세가 된 해의 다음 해 3월에 입학해요. 정확한 입학식 날짜는 배정 학교 안내를 봐요.', p: '/benefits/first-grade-after-school-care' },
      ];
      return L.sort(function (a, b2) { return a.d - b2.d; });
    }
    // 아동수당 지급 연령: 2026년 9세 미만, 2027년 10세, 2028년 11세, 2029년 12세, 2030년부터 13세 미만 (2017년생 특례 별도)
    function childAllowanceEnd(b) {
      var limit = function (yr) { return yr <= 2026 ? 9 : yr >= 2030 ? 13 : yr - 2017; };
      var start = new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), 1));
      for (var m = 1; m < 12 * 15; m++) {
        var at = addMonths(start, m);
        if (at.getUTCFullYear() < 2026) continue;
        if (Math.floor(monthsOld(b, at) / 12) >= limit(at.getUTCFullYear())) return addMonths(at, -1);
      }
      return null;
    }
    function run(scroll) {
      var b = parseDay(form.birth.value), order = num(form.order.value) || 1;
      if (!b) { showOut('<p class="out-empty">출생일(또는 예정일)을 넣어 주세요.</p>'); return; }
      setHash({ b: form.birth.value, o: order });
      var t = today(), L = items(b, order);
      var end = childAllowanceEnd(b);
      var age = monthsOld(b, t);
      var html = '<div class="out-hd"><h2>' + fmt(b) + ' 출생 기준</h2><p>' + (age >= 0 ? '오늘 기준 생후 <b>' + age + '개월</b>이에요.' : '출산 예정일 기준으로 계산했어요. 실제 출생일로 다시 계산해 주세요.') + '</p></div>' +
        '<ol class="tl">' + L.map(function (x, i) {
          var dd = diffDays(t, x.d), past = dd < 0;
          return '<li class="' + (past ? 'past' : '') + '"><label class="oc"><input type="checkbox" data-chk="baby-' + iso(b) + '-' + i + '" aria-label="챙김 표시"></label><div><p class="tl-d">' + fmt(x.d) + ' <span class="dl ' + (past ? 'dl-over' : dd <= 14 ? 'dl-soon' : 'dl-ok') + '">' + (past ? '지났어요' : dd === 0 ? '오늘' : 'D-' + dd) + '</span></p><b>' + esc(x.t) + '</b><p>' + esc(x.n) + '</p><a href="' + x.p + '">근거 글 보기 →</a></div></li>';
        }).join('') + '</ol>' +
        (end && end >= addMonths(t, -1) ? '<div class="out-box"><b>아동수당은 언제까지?</b><p>지급 연령이 해마다 늘어나는 일정(2026년 9세 미만 → 2030년부터 13세 미만)으로 계산하면 <b>' + end.getUTCFullYear() + '년 ' + (end.getUTCMonth() + 1) + '월분</b>까지 받는 것으로 어림돼요. 2017년생 특례와 지급정지 사유는 주민센터에서 확인해요. <a href="/benefits/child-allowance-age">근거 글 →</a></p></div>' : '') +
        '<p class="out-note">확인을 돕는 날짜예요. 실제 기한과 금액은 주민센터·담당 기관과 해당 연도 공지에서 확인해 주세요.</p>';
      var out = showOut(html);
      bindChecks(out);
      var acts = document.createElement('div');
      acts.className = 'out-acts';
      acts.innerHTML = '<button type="button" class="btn btn-sm" data-ics>내 달력에 넣기 (.ics)</button>';
      out.appendChild(acts);
      acts.querySelector('[data-ics]').addEventListener('click', function () {
        var up = L.filter(function (x) { return x.d >= t; });
        downloadIcs('pickymom-baby-dates.ics', up.map(function (x) { return { day: x.d, title: '[픽키맘] ' + x.t, desc: x.n + ' ' + location.origin + x.p }; }));
      });
      resultActions('baby-dates', '아기 생일로 보는 날짜', fmt(b) + ' 출생 · ' + (order > 1 ? '둘째 이상' : '첫째'));
      if (scroll) scrollToOut();
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); run(true); });
    var h = getHash();
    if (h.b) { form.birth.value = h.b; form.order.value = h.o || 1; run(false); }
  }
  function downloadIcs(name, events) {
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var ymd = function (d) { return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()); };
    var escI = function (s) { return String(s).replace(/[\\;,]/g, function (c) { return '\\' + c; }).replace(/\n/g, '\\n'); };
    var stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//pickymom//ko', 'CALSCALE:GREGORIAN'];
    events.forEach(function (e, i) {
      lines.push('BEGIN:VEVENT', 'UID:' + ymd(e.day) + '-' + i + '@pickymom', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + ymd(e.day), 'DTEND;VALUE=DATE:' + ymd(addDays(e.day, 1)),
        'SUMMARY:' + escI(e.title), 'DESCRIPTION:' + escI(e.desc), 'BEGIN:VALARM', 'TRIGGER:-P3D', 'ACTION:DISPLAY', 'DESCRIPTION:' + escI(e.title), 'END:VALARM', 'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  // ───────── 줄을 더하는 표 (고정비, 단위가격) ─────────
  function rowsTool(form, cfg) {
    var box = $('#rows', form);
    function addRow(v) {
      var div = document.createElement('div');
      div.className = 'rw';
      div.innerHTML = cfg.row(v || {}) + '<button type="button" class="rw-x" aria-label="이 줄 지우기">×</button>';
      div.querySelector('.rw-x').addEventListener('click', function () { div.remove(); if (!$$('.rw', box).length) addRow(); });
      box.appendChild(div);
      return div;
    }
    function rows() { return $$('.rw', box).map(function (r) { var o = {}; $$('[name]', r).forEach(function (i) { o[i.name] = i.value; }); return o; }); }
    function setRows(list) { box.innerHTML = ''; (list.length ? list : [{}]).forEach(addRow); }
    $('[data-add]', form).addEventListener('click', function () { var r = addRow(); var f = r.querySelector('input'); if (f) f.focus(); });
    var sample = $('[data-sample]', form);
    if (sample) sample.addEventListener('click', function () { setRows(cfg.sample); });
    form.addEventListener('submit', function (e) { e.preventDefault(); cfg.run(rows(), true); });
    var h = getHash();
    if (h.d) { try { setRows(cfg.decode(h.d)); cfg.run(rows(), false); return; } catch (e) { /* 잘못된 주소 */ } }
    var saved = store.get(cfg.storeKey, null);
    setRows(saved && saved.length ? saved : cfg.start);
  }
  var packRows = function (list, keys) { return list.map(function (r) { return keys.map(function (k) { return String(r[k] || '').replace(/[~|]/g, ' '); }).join('~'); }).join('|'); };
  var unpackRows = function (s, keys) { return s.split('|').map(function (line) { var p = line.split('~'), o = {}; keys.forEach(function (k, i) { o[k] = p[i] || ''; }); return o; }); };

  var CYCLE = { m: ['매달', 1], y: ['매년', 12], q: ['3개월마다', 3], w: ['매주', 12 / 52] };
  function fixedCosts(form) {
    var keys = ['name', 'amt', 'cyc'];
    rowsTool(form, {
      storeKey: 'pm-fixed',
      start: [{ cyc: 'm' }, { cyc: 'm' }, { cyc: 'm' }],
      sample: [{ name: '휴대전화 2회선', amt: '89000', cyc: 'm' }, { name: '인터넷·TV', amt: '38500', cyc: 'm' }, { name: '영상 구독', amt: '13900', cyc: 'm' }, { name: '음악 구독', amt: '11990', cyc: 'm' }, { name: '자동차보험', amt: '780000', cyc: 'y' }, { name: '쇼핑 멤버십', amt: '7890', cyc: 'm' }],
      row: function (v) {
        return '<label class="rw-n">이름<input name="name" value="' + esc(v.name || '') + '" placeholder="예: 휴대전화"></label>' +
          '<label class="rw-a">금액(원)<input name="amt" type="number" inputmode="numeric" min="0" value="' + esc(v.amt || '') + '" placeholder="예: 45000"></label>' +
          '<label class="rw-c">주기<select name="cyc">' + Object.keys(CYCLE).map(function (k) { return '<option value="' + k + '"' + ((v.cyc || 'm') === k ? ' selected' : '') + '>' + CYCLE[k][0] + '</option>'; }).join('') + '</select></label>';
      },
      decode: function (s) { return unpackRows(s, keys); },
      run: function (list, scroll) {
        var items = list.filter(function (r) { return num(r.amt) > 0; }).map(function (r) {
          var c = CYCLE[r.cyc] || CYCLE.m; return { name: r.name || '이름 없음', amt: num(r.amt), cyc: c[0], month: num(r.amt) / c[1] };
        }).sort(function (a, b) { return b.month - a.month; });
        if (!items.length) { showOut('<p class="out-empty">금액을 하나 이상 넣어 주세요.</p>'); return; }
        store.set('pm-fixed', list);
        setHash({ d: packRows(list.filter(function (r) { return num(r.amt) > 0; }), keys) });
        var total = items.reduce(function (s, x) { return s + x.month; }, 0);
        var html = '<div class="out-hd"><h2>고정비 ' + items.length + '가지</h2></div>' +
          '<div class="big-nums"><div class="bn"><span>한 달 환산</span><b>' + won(total) + '</b></div><div class="bn"><span>일 년 합계</span><b>' + won(total * 12) + '</b></div><div class="bn"><span>하루로 나누면</span><b>' + won(total * 12 / 365) + '</b></div></div>' +
          '<ol class="bars">' + items.map(function (x) {
            var w = Math.max(3, Math.round(x.month / items[0].month * 100));
            return '<li><span class="bar-n">' + esc(x.name) + ' <em>' + x.cyc + ' ' + won(x.amt) + '</em></span><span class="bar"><i style="width:' + w + '%"></i></span><b>월 ' + won(x.month) + '</b></li>';
          }).join('') + '</ol>' +
          '<p class="out-note">큰 순서로 위 세 가지가 전체의 ' + Math.round(items.slice(0, 3).reduce(function (s, x) { return s + x.month; }, 0) / total * 100) + '%예요. 통신비부터 나란히 적어 보는 법은 <a href="/forms/monthly-fixed-cost-sheet">월고정비 비교표</a>, 다음 결제일 확인은 <a href="/life/check-next-subscription">구독 결제일 글</a>을 참고하세요.</p>';
        showOut(html);
        resultActions('fixed-costs', '고정비 계산', items.length + '가지 · 월 ' + won(total));
        if (scroll) scrollToOut();
      },
    });
  }

  var UNIT = { g: ['g', 1, 'w'], kg: ['kg', 1000, 'w'], ml: ['ml', 1, 'v'], l: ['L', 1000, 'v'], ea: ['개', 1, 'c'], sh: ['매', 1, 'c'], roll: ['롤', 1, 'c'] };
  var BASE = { w: ['100g', 100], v: ['100ml', 100], c: ['1개(매·롤)', 1] };
  function unitPrice(form) {
    var keys = ['name', 'price', 'size', 'unit', 'cnt'];
    rowsTool(form, {
      storeKey: 'pm-unit',
      start: [{ unit: 'g', cnt: '1' }, { unit: 'g', cnt: '1' }],
      row: function (v) {
        return '<label class="rw-n">상품<input name="name" value="' + esc(v.name || '') + '" placeholder="예: A마트 우유"></label>' +
          '<label class="rw-a">낼 돈(원)<input name="price" type="number" inputmode="numeric" min="0" value="' + esc(v.price || '') + '" placeholder="쿠폰·배송비 반영"></label>' +
          '<label class="rw-s">용량<input name="size" type="number" inputmode="decimal" min="0" step="any" value="' + esc(v.size || '') + '" placeholder="예: 900"></label>' +
          '<label class="rw-u">단위<select name="unit">' + Object.keys(UNIT).map(function (k) { return '<option value="' + k + '"' + ((v.unit || 'g') === k ? ' selected' : '') + '>' + UNIT[k][0] + '</option>'; }).join('') + '</select></label>' +
          '<label class="rw-k">묶음 수<input name="cnt" type="number" inputmode="numeric" min="1" value="' + esc(v.cnt || '1') + '"></label>';
      },
      decode: function (s) { return unpackRows(s, keys); },
      run: function (list, scroll) {
        var items = list.filter(function (r) { return num(r.price) > 0 && num(r.size) > 0; }).map(function (r) {
          var u = UNIT[r.unit] || UNIT.g, total = num(r.size) * u[1] * Math.max(1, num(r.cnt) || 1);
          return { name: r.name || '이름 없음', price: num(r.price), base: u[2], per: num(r.price) / total * BASE[u[2]][1], amount: num(r.size) + u[0] + (num(r.cnt) > 1 ? ' × ' + num(r.cnt) : '') };
        });
        if (items.length < 1) { showOut('<p class="out-empty">가격과 용량을 넣어 주세요.</p>'); return; }
        store.set('pm-unit', list);
        setHash({ d: packRows(list.filter(function (r) { return num(r.price) > 0; }), keys) });
        var groups = {};
        items.forEach(function (x) { (groups[x.base] = groups[x.base] || []).push(x); });
        var html = '<div class="out-hd"><h2>' + BASE[Object.keys(groups)[0]][0] + '당 값으로 맞춰 봤어요</h2></div>';
        var summary = '';
        Object.keys(groups).forEach(function (k) {
          var g = groups[k].sort(function (a, b) { return a.per - b.per; });
          if (!summary) summary = g[0].name + ' ' + BASE[k][0] + '당 ' + won(g[0].per);
          html += (Object.keys(groups).length > 1 ? '<h3 class="out-h3">' + BASE[k][0] + '당</h3>' : '') + '<ol class="rank">' + g.map(function (x, i) {
            return '<li class="' + (i === 0 ? 'best' : '') + '"><b>' + esc(x.name) + '</b><span>' + won(x.price) + ' · ' + esc(x.amount) + '</span><em>' + BASE[k][0] + '당 ' + won(x.per) + '</em>' + (i === 0 ? '<i>가장 싸요</i>' : '<i>' + Math.round((x.per / g[0].per - 1) * 100) + '% 비싸요</i>') + '</li>';
          }).join('') + '</ol>';
        });
        html += '<p class="out-note">같은 기준으로 비교하는 법은 <a href="/life/unit-price-100g">100g당 가격 글</a>, 쿠폰 최소금액이 정말 이득인지는 <a href="/life/grocery-coupon-minimum">장보기 쿠폰 글</a>을 참고하세요. 다 쓰지 못하고 버리는 양까지 생각하면 큰 용량이 늘 이득은 아니에요.</p>';
        showOut(html);
        resultActions('unit-price', '단위가격 비교', summary);
        if (scroll) scrollToOut();
      },
    });
  }

  function paydayBudget(form) {
    var f = ['income', 'fixed', 'save', 'spent', 'extra'];
    function run(scroll) {
      var v = {}; f.forEach(function (k) { v[k] = num(form[k].value); });
      var pay = parseDay(form.payday.value), t = today();
      if (!v.income || !pay) { showOut('<p class="out-empty">들어온 돈과 다음 월급날을 넣어 주세요.</p>'); return; }
      var days = diffDays(t, pay);
      if (days <= 0) { showOut('<p class="out-empty">다음 월급날은 오늘 이후 날짜로 넣어 주세요.</p>'); return; }
      var p = { p: form.payday.value }; f.forEach(function (k) { p[k] = form[k].value; }); setHash(p);
      var left = (v.income - v.fixed - v.save - v.spent - v.extra) * 10000;
      var daily = left / days;
      var html = '<div class="out-hd"><h2>다음 월급날까지 ' + days + '일</h2><p>' + fmt(pay) + ' 전날까지 쓸 수 있는 돈이에요.</p></div>';
      if (left <= 0) {
        html += '<div class="out-box warn"><b>남는 돈이 ' + won(left) + '이에요.</b><p>고정비나 저축 금액을 다시 보거나, 이번 달만 떼어 둘 돈을 줄여 보세요. <a href="/tools/fixed-costs">고정비 계산기</a>로 큰 항목부터 찾아볼 수 있어요.</p></div>';
      } else {
        html += '<div class="big-nums"><div class="bn"><span>하루에</span><b>' + won(Math.floor(daily / 100) * 100) + '</b></div><div class="bn"><span>한 주에</span><b>' + won(Math.floor(daily * 7 / 1000) * 1000) + '</b></div><div class="bn"><span>남은 돈</span><b>' + won(left) + '</b></div></div>';
      }
      html += '<ul class="kv"><li><span>들어온 돈</span><b>' + won(v.income * 10000) + '</b></li><li><span>고정비</span><b>− ' + won(v.fixed * 10000) + '</b></li><li><span>저축·비상금</span><b>− ' + won(v.save * 10000) + '</b></li><li><span>이미 쓴 돈</span><b>− ' + won(v.spent * 10000) + '</b></li><li><span>떼어 둘 돈</span><b>− ' + won(v.extra * 10000) + '</b></li></ul>' +
        '<p class="out-note">월급날부터 다음 월급 전날까지를 한 회차로 묶어 보는 법은 <a href="/forms/payday-budget">월급날 가계부 글</a>에 엑셀과 함께 있어요.</p>';
      showOut(html);
      resultActions('payday-budget', '하루 생활비', days + '일 · 하루 ' + won(Math.max(0, daily)));
      if (scroll) scrollToOut();
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); run(true); });
    var h = getHash();
    if (h.p) { form.payday.value = h.p; f.forEach(function (k) { if (h[k] != null) form[k].value = h[k]; }); run(false); }
    else {
      // 다음 달 25일을 기본 월급날로 넣어 둬요.
      var t = today(), d = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + (t.getUTCDate() >= 25 ? 1 : 0), 25));
      form.payday.value = iso(d);
    }
  }

  // ───────── 내 목록 ─────────
  function myList(root) {
    var by = {};
    INDEX.forEach(function (g) { by[g.p] = g; });
    function item(path, extra) {
      var g = by[path];
      if (!g) return '';
      return '<li><a href="' + esc(path) + '"><span class="ok-k">' + KIND_LABEL[g.k] + '</span><b>' + esc(g.t) + '</b>' + (g.d && dlText(g.d) ? '<span class="obs"><span class="dl dl-soon">' + dlText(g.d) + '</span></span>' : '') + '</a>' + (extra || '') + '</li>';
    }
    function render() {
      // 공유받은 목록 링크(#saved=...)로 열었다면 먼저 보여 주고 저장할지 물어요.
      var h = getHash();
      var shared = h.saved ? h.saved.split(',').filter(function (p) { return by[p]; }) : null;
      var saved = store.get('pm-saved', []);
      var recent = store.get('pm-recent', []);
      var results = store.get('pm-results', []);
      var S = root.querySelector('[data-list=saved]');
      if (shared && shared.length) {
        S.innerHTML = '<div class="out-box"><b>받은 목록 ' + shared.length + '편</b><p>이 기기의 저장한 글에 더할까요?</p><button type="button" class="btn btn-sm" data-merge>내 목록에 더하기</button></div><ol class="olist">' + shared.map(function (p) { return item(p); }).join('') + '</ol>';
        S.querySelector('[data-merge]').addEventListener('click', function () {
          var cur = store.get('pm-saved', []);
          shared.forEach(function (p) { if (cur.indexOf(p) < 0) cur.unshift(p); });
          store.set('pm-saved', cur); setHash({}); render(); flash('저장한 글에 더했어요.');
        });
      } else {
        S.innerHTML = saved.length ? '<ol class="olist">' + saved.map(function (p) { return item(p, '<button type="button" class="rm" data-rm="' + esc(p) + '" aria-label="저장 빼기">×</button>'); }).join('') + '</ol>' : '<p class="out-empty">아직 저장한 글이 없어요. 글 위쪽의 ♡ 저장을 눌러 보세요.</p>';
      }
      var cnt = root.querySelector('[data-count=saved]');
      if (cnt) cnt.textContent = saved.length ? saved.length + '편' : '';
      root.querySelector('[data-list=recent]').innerHTML = recent.length ? '<ol class="olist olist-s">' + recent.map(function (p) { return item(p); }).join('') + '</ol>' : '<p class="out-empty">최근 본 글이 없어요.</p>';
      root.querySelector('[data-list=results]').innerHTML = results.length ? '<ol class="olist olist-s">' + results.map(function (r, i) { return '<li><a href="' + esc(r.url) + '"><span class="ok-k">계산</span><b>' + esc(r.title) + '</b><span class="why">' + esc(r.summary) + ' · ' + esc(r.at) + '</span></a><button type="button" class="rm" data-rmr="' + i + '" aria-label="결과 지우기">×</button></li>'; }).join('') + '</ol>' : '<p class="out-empty">저장한 계산 결과가 없어요. <a href="/tools">계산기</a>에서 결과를 저장할 수 있어요.</p>';
    }
    root.addEventListener('click', function (e) {
      var rm = e.target.closest('[data-rm]');
      if (rm) { store.set('pm-saved', store.get('pm-saved', []).filter(function (p) { return p !== rm.getAttribute('data-rm'); })); render(); }
      var rr = e.target.closest('[data-rmr]');
      if (rr) { var l = store.get('pm-results', []); l.splice(Number(rr.getAttribute('data-rmr')), 1); store.set('pm-results', l); render(); }
      var cl = e.target.closest('[data-clear]');
      if (cl) { store.set('pm-recent', []); render(); }
      var act = e.target.closest('[data-my]');
      if (act && act.getAttribute('data-my') === 'print') window.print();
      if (act && act.getAttribute('data-my') === 'link') {
        var saved = store.get('pm-saved', []);
        if (!saved.length) { flash('저장한 글이 없어요.'); return; }
        var url = location.origin + '/my#saved=' + encodeURIComponent(saved.join(','));
        var done = function () { flash('목록 링크를 복사했어요. 다른 기기나 가족에게 보내 보세요.'); };
        if (navigator.share) navigator.share({ title: '픽키맘 저장한 글 ' + saved.length + '편', url: url }).catch(function () {});
        else if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { prompt('이 주소를 복사하세요', url); });
        else prompt('이 주소를 복사하세요', url);
      }
    });
    render();
  }

  var form = $('form[data-tool]');
  if (form) {
    var key = form.getAttribute('data-tool');
    ({ 'benefit-finder': finder, 'median-income': median, 'baby-dates': babyDates, 'fixed-costs': fixedCosts, 'unit-price': unitPrice, 'payday-budget': paydayBudget })[key](form);
  }
  var my = document.getElementById('my');
  if (my) myList(my);
})();
