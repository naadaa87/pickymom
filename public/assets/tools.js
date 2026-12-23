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

  // ───────── 간단 계산기 묶음: 입력 칸 이름을 그대로 주소에 담고, 계산 함수가 돌려준 값을 보여 줘요 ─────────
  var nums = function (list) { return '<div class="big-nums">' + list.map(function (x) { return '<div class="bn"><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join('') + '</div>'; };
  var kv = function (list) { return '<ul class="kv">' + list.map(function (x) { return '<li><span>' + x[0] + '</span><b>' + x[1] + '</b></li>'; }).join('') + '</ul>'; };
  var head = function (t, p) { return '<div class="out-hd"><h2>' + t + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; };
  var note = function (t) { return '<p class="out-note">' + t + '</p>'; };
  var dec = function (n, d) { var k = Math.pow(10, d == null ? 1 : d); return (Math.round(n * k) / k).toLocaleString('ko-KR'); };
  function simple(form, key, title, calc) {
    var names = $$('input[name],select[name]', form).map(function (e) { return e.name; });
    function run(scroll) {
      var v = {}, p = {}; names.forEach(function (n) { v[n] = form[n].value; p[n] = form[n].value; });
      var r = calc(v);
      if (r.err) { showOut('<p class="out-empty">' + r.err + '</p>'); return; }
      setHash(p); showOut(r.html); resultActions(key, title, r.sum); if (scroll) scrollToOut();
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); run(true); });
    var h = getHash(), any = false;
    names.forEach(function (n) { if (h[n] != null) { form[n].value = h[n]; any = true; } });
    if (any) run(false);
  }
  function ageTool(form) {
    simple(form, 'age', '만 나이', function (v) {
      var b = parseDay(v.birth), t = parseDay(v.at) || today();
      if (!b) return { err: '생년월일을 넣어 주세요.' };
      if (b > t) return { err: '생년월일이 기준 날짜보다 늦어요. 날짜를 다시 확인해 주세요.' };
      var m = monthsOld(b, t), y = b.getUTCFullYear(), a = Math.floor(m / 12);
      var next = addMonths(b, (a + 1) * 12), zod = ['원숭이', '닭', '개', '돼지', '쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양'][y % 12];
      var html = head('만 ' + a + '세예요', fmt(t) + ' 기준') + nums([['만 나이', a + '세'], ['개월수', m + '개월'], ['태어난 지', (diffDays(b, t) + 1).toLocaleString('ko-KR') + '일째']]) +
        kv([['연 나이', (t.getUTCFullYear() - y) + '세'], ['다음 생일까지', diffDays(t, next) + '일'], ['띠', zod + '띠 (양력 해 기준)']]) + '<h3 class="out-h3">학교에 들어가는 해</h3>' +
        kv([['초등학교', (y + 7) + '년 3월'], ['중학교', (y + 13) + '년 3월'], ['고등학교', (y + 16) + '년 3월'], ['만 19세가 되는 날', fmt(addMonths(b, 228))], ['만 65세가 되는 날', fmt(addMonths(b, 780))]]) +
        note('설 전에 태어난 1~2월생은 띠가 한 해 앞일 수 있어요. 아동수당은 <a href="/benefits/child-allowance-age">나이 기준</a>, 부모님은 <a href="/benefits/parents-basic-pension">기초연금 신청 시기</a>를 함께 확인하세요.');
      return { html: html, sum: '만 ' + a + '세 · ' + m + '개월' };
    });
  }
  function pregTool(form) {
    simple(form, 'pregnancy-weeks', '임신 주수', function (v) {
      var x = parseDay(v.day), t = today();
      if (!x) return { err: '날짜를 넣어 주세요.' };
      var l = v.mode === 'due' ? addDays(x, -280) : x, due = addDays(l, 280), n = diffDays(l, t);
      if (n < 0 || n > 308) return { err: '오늘 날짜로는 임신 기간을 벗어나요. 고른 항목과 날짜를 다시 확인해 주세요.' };
      var w = Math.floor(n / 7), left = diffDays(t, due);
      return { html: head('오늘은 ' + w + '주 ' + (n % 7) + '일이에요', '출산 예정일 ' + fmt(due)) + nums([['임신 주수', w + '주 ' + (n % 7) + '일'], ['예정일까지', left >= 0 ? left + '일' : Math.abs(left) + '일 지남'], ['지나온 날', n + '일']]) +
        '<h3 class="out-h3">챙길 날짜</h3>' + kv([['12주가 되는 날', fmt(addDays(l, 84))], ['32주가 되는 날', fmt(addDays(l, 224))], ['출산휴가를 가장 일찍 시작하는 날', fmt(addDays(due, -44))], ['37주가 되는 날', fmt(addDays(l, 259))]]) +
        note('직장에 다닌다면 12주 이내와 32주 이후에 <a href="/benefits/pregnancy-reduced-hours">하루 2시간 단축근무</a>를 신청할 수 있어요. 출산휴가는 아이가 태어난 뒤 45일이 남아야 해서 한 아이라면 예정일 44일 전부터 시작할 수 있어요. 병원에서 받은 예정일이 있으면 그 날짜가 먼저예요.'), sum: w + '주 ' + (n % 7) + '일 · 예정일 ' + iso(due) };
    });
  }
  function ddayTool(form) {
    simple(form, 'dday', '디데이', function (v) {
      var a = parseDay(v.a) || today(), b = parseDay(v.b), one = v.one === '1' ? 1 : 0, plus = Math.floor(num(v.plus));
      if (!b && !plus && !one) return { err: '끝 날짜나 며칠 뒤인지 넣어 주세요.' };
      var html = '', sum = '';
      if (b) {
        var n = diffDays(a, b), w = Math.abs(n), dt = one && n >= 0 ? (n + 1) + '일째' : (n === 0 ? '오늘이에요' : (n > 0 ? n + '일 남았어요' : w + '일 지났어요'));
        html += head(dt, fmt(a) + '부터 ' + fmt(b) + '까지') + nums([['날수', w + '일'], ['주로', Math.floor(w / 7) + '주 ' + (w % 7) + '일'], ['디데이', n === 0 ? 'D-DAY' : (n > 0 ? 'D-' + n : 'D+' + w)]]); sum = dt;
      }
      if (plus) { var p = addDays(a, plus - one); html += (b ? '<h3 class="out-h3">' : '<div class="out-hd"><h2>') + (one ? plus + '일째 되는 날' : plus + '일 뒤') + (b ? '</h3>' : '</h2></div>') + kv([[fmt(a) + '부터', fmt(p)]]); sum = sum || plus + '일 · ' + iso(p); }
      if (one) { html += '<h3 class="out-h3">기념일</h3>' + kv([['100일', fmt(addDays(a, 99))], ['200일', fmt(addDays(a, 199))], ['300일', fmt(addDays(a, 299))], ['1년(첫돌)', fmt(addMonths(a, 12))], ['1000일', fmt(addDays(a, 999))]]); sum = sum || '100일 ' + iso(addDays(a, 99)); }
      return { html: html + note('계약이나 신청 기한은 첫날을 빼고 세는 경우가 많아요. 중요한 날짜는 담당 기관에 다시 확인하세요.'), sum: sum };
    });
  }
  function payTool(form) {
    simple(form, 'hourly-pay', '알바 월급', function (v) {
      var w = num(v.wage), h = num(v.hours), min = v.year === '2026' ? 10320 : 10700;
      if (!w || !h) return { err: '시급과 일주일 근무시간을 넣어 주세요.' };
      if (h > 52) return { err: '일주일 근무시간은 52시간까지 넣을 수 있어요.' };
      var rest = h >= 15 ? Math.min(h, 40) / 40 * 8 : 0, mh = Math.round((h + rest) * 365 / 7 / 12), low = w < min;
      return { html: head('한 달에 약 ' + won(mh * w), '세금과 보험료를 빼기 전 금액이에요.') + nums([['한 달', won(mh * w)], ['한 주', won((h + rest) * w)], ['주휴수당(한 주)', won(rest * w)]]) +
        kv([['일주일 근무시간', dec(h) + '시간'], ['주휴 시간', dec(rest) + '시간'], ['한 달로 바꾼 시간', mh + '시간']]) +
        (low ? '<div class="out-box warn"><b>' + v.year + '년 최저임금보다 적어요.</b><p>최저시급은 ' + won(min) + '이에요. 1년 이상 계약의 수습 3개월 같은 예외가 아니라면 고용노동부 1350에 상담해 보세요.</p></div>' : '') +
        (h > 40 ? '<div class="out-box"><b>40시간을 넘는 시간은 더 받을 수 있어요.</b><p>직원이 5명 이상인 곳은 연장근로에 절반을 더 줘야 해요. 이 계산에는 들어 있지 않아요.</p></div>' : '') +
        note((rest ? '주휴수당은 그 주에 정해진 날을 모두 나왔을 때 받아요. ' : '일주일 15시간보다 적으면 주휴수당이 생기지 않아요. ') + '조건은 <a href="/benefits/weekly-holiday-pay">주휴수당 글</a>에 정리했어요.'), sum: '시급 ' + won(w) + ' · 주 ' + dec(h) + '시간 · 월 ' + won(mh * w) };
    });
  }
  function carTool(form) {
    simple(form, 'car-tax', '자동차세', function (v) {
      var Y = 2027, ev = v.kind === 'ev', cc = num(v.cc), r = parseDay(v.reg), half = [], ages = [];
      if (!ev && !cc) return { err: '배기량을 넣어 주세요. 자동차등록증에서 볼 수 있어요.' };
      if (!ev && !r) return { err: '처음 등록한 날을 넣어 주세요. 자동차등록증의 최초등록일이에요.' };
      if (r && r.getUTCFullYear() >= Y) return { err: '2027년 이전에 등록한 차만 한 해 치를 계산할 수 있어요.' };
      [0, 1].forEach(function (i) {
        var base = ev ? 50000 : cc * (cc <= 1000 ? 80 : cc <= 1600 ? 140 : 200) / 2, cut = 0;
        if (!ev) { var a = Y - r.getUTCFullYear() + (r.getUTCMonth() < 6 || i === 1 ? 1 : 0); ages.push(a); cut = a >= 3 ? Math.min(a, 12) * 5 - 10 : 0; }
        half.push(base * (1 - cut / 100) * 1.3);
      });
      var yr = Math.floor((half[0] + half[1]) / 10) * 10, off = function (d) { return Math.floor(yr * 0.05 * d / 365 / 10) * 10; };
      return { html: head('2027년 자동차세 약 ' + won(yr), '지방교육세를 더한 금액이에요.') + nums([['1월에 내면', won(yr - off(334))], ['줄어드는 돈', won(off(334))]]) + kv([['나눠 내면 6월', won(half[0])], ['나눠 내면 12월', won(half[1])]]) +
        '<h3 class="out-h3">연납하는 달마다 줄어드는 돈</h3>' + kv([['1월', won(off(334))], ['3월', won(off(275))], ['6월', won(off(184))], ['9월', won(off(92))]]) +
        (ev ? '' : kv([['차령(상반기·하반기)', ages[0] + '년 · ' + ages[1] + '년']])) + note('비영업용 승용차 기준 어림값이에요. 2027년 1월 연납은 1월 16일부터 2월 1일까지예요. <a href="/benefits/car-tax-prepay">신청 순서 보기</a>'), sum: won(yr) + ' · 1월 연납 ' + won(yr - off(334)) };
    });
  }
  function loanTool(form) {
    simple(form, 'loan', '대출 이자', function (v) {
      var P = num(v.amount) * 10000, r = num(v.rate) / 1200, n = Math.round(num(v.months));
      if (!P || !n) return { err: '빌리는 돈과 기간을 넣어 주세요.' };
      if (n > 600) return { err: '기간은 600개월(50년)까지 넣을 수 있어요.' };
      var pm = r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n, i1 = pm * n - P, i2 = P * r * (n + 1) / 2, i3 = P * r * n;
      return { html: head('매달 약 ' + won(pm), '원리금균등으로 ' + n + '개월 동안 갚을 때예요.') + nums([['매달 내는 돈', won(pm)], ['총이자', won(i1)], ['모두 갚는 돈', won(P + i1)]]) +
        '<div class="tbl"><table><thead><tr><th scope="col">갚는 방식</th><th scope="col">첫 달</th><th scope="col">마지막 달</th><th scope="col">총이자</th></tr></thead><tbody><tr><th scope="row">원리금균등</th><td data-h="첫 달">' + won(pm) + '</td><td data-h="마지막 달">' + won(pm) + '</td><td data-h="총이자">' + won(i1) + '</td></tr><tr><th scope="row">원금균등</th><td data-h="첫 달">' + won(P / n + P * r) + '</td><td data-h="마지막 달">' + won(P / n * (1 + r)) + '</td><td data-h="총이자">' + won(i2) + '</td></tr><tr><th scope="row">만기일시</th><td data-h="첫 달">' + won(P * r) + '</td><td data-h="마지막 달">' + won(P + P * r) + '</td><td data-h="총이자">' + won(i3) + '</td></tr></tbody></table></div>' +
        note('금리가 끝까지 같다고 보고 어림한 값이에요. 실제 금액과 수수료는 은행 상품설명서에서 확인하세요.'), sum: '월 ' + won(pm) + ' · 총이자 ' + won(i1) };
    });
  }
  function pctTool(form) {
    var L = { price: ['정가 (원)', '할인율 (%)'], rate: ['정가 (원)', '할인된 가격 (원)'], change: ['예전 금액', '지금 금액'], part: ['전체', '그 가운데 일부'] };
    var lab = function (n) { return form[n].closest('label'); };
    function sync() { var m = form.mode.value; ['a', 'b'].forEach(function (n, i) { lab(n).firstChild.nodeValue = L[m][i]; }); lab('c').hidden = m !== 'price'; form.b.placeholder = m === 'price' ? '예: 20' : '예: 31200'; }
    form.mode.addEventListener('change', sync);
    simple(form, 'percent', '할인율', function (v) {
      var a = num(v.a), b = num(v.b), c = v.mode === 'price' ? num(v.c) : 0; sync();
      if (!a || v.b === '') return { err: '두 칸을 모두 넣어 주세요.' };
      if (v.mode === 'price') { var x = a * (1 - b / 100) * (1 - c / 100); if (b > 100 || c > 100) return { err: '할인율은 100%까지 넣을 수 있어요.' }; return { html: head(won(x), (c ? b + '% 할인에 ' + c + '% 쿠폰을 더한 값이에요.' : b + '% 할인한 값이에요.')) + nums([['내는 돈', won(x)], ['아끼는 돈', won(a - x)], ['실제 할인율', pct1((1 - x / a) * 100)]]) + note('배송비가 붙으면 더해서 비교하세요. 용량이 다르면 <a href="/tools/unit-price">단위가격 계산기</a>가 더 정확해요.'), sum: won(a) + ' → ' + won(x) }; }
      if (v.mode === 'rate') { if (b > a) return { err: '할인된 가격이 정가보다 커요. 두 칸을 바꿔 넣었는지 확인해 주세요.' }; return { html: head(pct1((1 - b / a) * 100) + ' 할인이에요') + nums([['할인율', pct1((1 - b / a) * 100)], ['아끼는 돈', won(a - b)], ['내는 돈', won(b)]]), sum: pct1((1 - b / a) * 100) + ' 할인' }; }
      if (v.mode === 'change') { var d = (b / a - 1) * 100; return { html: head(d === 0 ? '그대로예요' : pct1(Math.abs(d)) + (d > 0 ? ' 올랐어요' : ' 내렸어요')) + nums([['바뀐 비율', (d > 0 ? '+' : '') + pct1(d)], ['차이', (b - a).toLocaleString('ko-KR')], ['지금', b.toLocaleString('ko-KR')]]), sum: (d > 0 ? '+' : '') + pct1(d) }; }
      return { html: head('전체의 ' + pct1(b / a * 100) + '예요') + nums([['비율', pct1(b / a * 100)], ['일부', b.toLocaleString('ko-KR')], ['나머지', (a - b).toLocaleString('ko-KR')]]), sum: pct1(b / a * 100) };
    });
    sync();
  }
  function kitchenTool(form) {
    var K = data('kitchen') || {}, U = { T: 15, t: 5, cup: 200, us: 240, ml: 1 };
    simple(form, 'kitchen-measure', '요리 계량', function (v) {
      var q = num(v.qty) * (num(v.mul) || 1), it = K[v.item];
      if (!q || !it) return { err: '재료와 양을 넣어 주세요.' };
      var ml = v.unit === 'g' ? q / it[1] : q * U[v.unit], g = ml * it[1];
      return { html: head(it[0] + ' 약 ' + dec(g, g < 10 ? 1 : 0) + 'g', num(v.mul) ? num(v.mul) + '배로 계산했어요.' : '') + nums([['무게', dec(g, g < 10 ? 1 : 0) + 'g'], ['부피', dec(ml, ml < 10 ? 1 : 0) + 'ml'], ['큰술', dec(ml / 15) + '큰술']]) + kv([['작은술', dec(ml / 5) + '작은술'], ['컵 (200ml)', dec(ml / 200, 2) + '컵'], ['종이컵 (약 190ml)', dec(ml / 190, 2) + '컵']]) + note('가루는 수북이 떠서 윗면을 깎은 값이에요. 제품마다 조금 달라 베이킹은 저울로 재세요. <a href="/life/cooking-measure-table">재료별 환산표 보기</a>'), sum: it[0] + ' ' + dec(g, 0) + 'g · ' + dec(ml / 15) + '큰술' };
    });
  }
  function areaTool(form) {
    var P = 3.305785;
    simple(form, 'area', '평수', function (v) {
      var m = num(v.m2), p = num(v.py), w = num(v.w), h = num(v.h), rows = [];
      if (m) rows.push([dec(m, 2) + '㎡', '약 ' + dec(m / P, 2) + '평']);
      if (p) rows.push([dec(p, 2) + '평', '약 ' + dec(p * P, 2) + '㎡']);
      if (w && h) rows.push(['가로 ' + dec(w) + 'cm × 세로 ' + dec(h) + 'cm', dec(w * h / 10000, 2) + '㎡ · 약 ' + dec(w * h / 10000 / P, 2) + '평']);
      if (!rows.length) return { err: '㎡나 평, 또는 가로와 세로를 넣어 주세요.' };
      return { html: head(rows[0][1], rows[0][0]) + kv(rows) + note('가구를 놓을 자리는 넓이보다 문이 열리는 폭과 콘센트 자리를 먼저 재세요. <a href="/forms/sofa-delivery-measure">큰 가구 치수 재기</a>'), sum: rows[0][0] + ' = ' + rows[0][1] };
    });
  }

  var form = $('form[data-tool]');
  if (form) {
    var key = form.getAttribute('data-tool');
    ({ 'benefit-finder': finder, 'median-income': median, 'baby-dates': babyDates, 'fixed-costs': fixedCosts, 'unit-price': unitPrice, 'payday-budget': paydayBudget,
      age: ageTool, 'pregnancy-weeks': pregTool, dday: ddayTool, 'hourly-pay': payTool, 'car-tax': carTool, loan: loanTool, percent: pctTool, 'kitchen-measure': kitchenTool, area: areaTool })[key](form);
  }
  var my = document.getElementById('my');
  if (my) myList(my);
})();
