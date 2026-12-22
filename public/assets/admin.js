/* 픽키맘 관리 화면
   휴대폰 브라우저에서 글을 쓰고, 제품 카드와 깐깐 체크를 채우고, 점검표를 확인한 뒤 공개해요.
   서버 API: /api/admin/... (server/admin.js) */
(function () {
  'use strict';

  // ───────── 도구 ─────────
  var lastHash = '';
  var app = document.getElementById('app');
  var toastEl = document.getElementById('toast');
  var L = null; // 서버에서 받은 이름표
  var L_translate = false; // 번역 기능이 연결돼 있는지
  var TOKEN_KEY = 'pm-admin-token';
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 무시 */ } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) { /* 무시 */ } },
  };
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function toast(msg, kind) {
    toastEl.textContent = msg;
    toastEl.className = 'show ' + (kind || '');
    clearTimeout(toast.t);
    if (kind !== 'stay') toast.t = setTimeout(function () { toastEl.className = ''; }, kind === 'err' ? 5200 : 2600);
  }
  function today() {
    var d = new Date(Date.now() + 9 * 3600e3);
    return d.toISOString().slice(0, 10);
  }
  function fmtDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d)) return '';
    return d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '.';
  }
  function fmtDateTime(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    var h = d.getHours();
    return fmtDate(iso) + ' ' + (h < 12 ? '오전 ' : '오후 ') + ((h % 12) || 12) + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  function fmtDay(day) {
    var m = String(day || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? m[1] + '. ' + Number(m[2]) + '. ' + Number(m[3]) + '.' : '';
  }
  function monthsSince(day) {
    var m = String(day || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return -1;
    var t = today().split('-').map(Number);
    var n = (t[0] - Number(m[1])) * 12 + (t[1] - Number(m[2]));
    if (t[2] < Number(m[3])) n -= 1;
    return n;
  }
  function suggestStage(day) {
    var n = monthsSince(day);
    if (n < 0) return '';
    return n >= 6 ? 'six' : n >= 1 ? 'month' : 'first';
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  // ───────── 서버와 주고받기 ─────────
  function token() { return store.get(TOKEN_KEY) || ''; }
  function api(method, path, body, opts) {
    opts = opts || {};
    var headers = { 'x-admin-token': token() };
    var payload;
    if (body instanceof Blob) { payload = body; headers['content-type'] = body.type; }
    else if (body !== undefined) { payload = JSON.stringify(body); headers['content-type'] = 'application/json'; }
    if (opts.headers) Object.keys(opts.headers).forEach(function (k) { headers[k] = opts.headers[k]; });
    return fetch('/api/admin/' + path, { method: method, headers: headers, body: payload }).then(function (res) {
      if (res.status === 401 && path !== 'login') { logout(true); throw new Error('다시 로그인해 주세요.'); }
      if (opts.raw) return res;
      var ct = res.headers.get('content-type') || '';
      return (ct.indexOf('json') >= 0 ? res.json() : res.text().then(function (t) { return { ok: res.ok, text: t }; })).then(function (data) {
        if (!res.ok || data.ok === false) {
          var err = new Error((data && data.message) || '문제가 생겼어요. 잠시 뒤에 다시 해 주세요.');
          err.data = data;
          throw err;
        }
        return data;
      });
    });
  }
  function logout(expired) {
    store.del(TOKEN_KEY);
    L = null;
    if (expired) toast('로그인이 끝났어요. 다시 로그인해 주세요.', 'err');
    location.hash = '#/login';
    route();
  }

  // ───────── 사진 올리기 (휴대폰에서 줄이고 위치 정보 지우기) ─────────
  function loadBitmap(file) {
    if (window.createImageBitmap) {
      return createImageBitmap(file, { imageOrientation: 'from-image' }).catch(function () { return createImageBitmap(file); }).catch(function () { return loadImg(file); });
    }
    return loadImg(file);
  }
  function loadImg(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error('사진을 열지 못했어요. 다른 사진을 골라 주세요.')); };
      img.src = url;
    });
  }
  function shrink(file) {
    return loadBitmap(file).then(function (bmp) {
      var max = 1600;
      var w = bmp.width, h = bmp.height;
      var k = Math.min(1, max / Math.max(w, h));
      var cw = Math.round(w * k), ch = Math.round(h * k);
      var canvas = document.createElement('canvas');
      canvas.width = cw; canvas.height = ch;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(bmp, 0, 0, cw, ch);
      return new Promise(function (resolve, reject) {
        canvas.toBlob(function (blob) {
          if (!blob) reject(new Error('사진을 줄이지 못했어요.'));
          else resolve({ blob: blob, w: cw, h: ch });
        }, 'image/jpeg', 0.84);
      });
    });
  }
  function pickPhoto() {
    return new Promise(function (resolve) {
      var input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = function () { resolve(input.files && input.files[0]); };
      input.click();
    });
  }
  function uploadPhoto() {
    return pickPhoto().then(function (file) {
      if (!file) return null;
      toast('사진을 줄여서 올리는 중이에요…');
      return shrink(file).then(function (r) {
        return api('POST', 'images', r.blob, { headers: { 'x-img-w': String(r.w), 'x-img-h': String(r.h) } });
      }).then(function (res) { toast('사진을 올렸어요.'); return res.id; });
    }).catch(function (e) { toast(e.message, 'err'); return null; });
  }

  // ───────── 번역 (영어·중국어·일본어) ─────────
  var LANG_NAMES = { en: '영어', zh: '중국어', ja: '일본어' };
  var translating = false;
  function translateAll(kind, id, opts) {
    opts = opts || {};
    if (translating) return;
    translating = true;
    var langs = ['en', 'zh', 'ja'];
    var i = 0;
    var failed = [];
    function finish() {
      translating = false;
      toast(failed.length ? failed.join(', ') + ' 번역은 하지 못했어요. 더 보기 → 번역에서 다시 해 주세요.' : '영어·중국어·일본어 번역을 마쳤어요.', failed.length ? 'err' : '');
      if (opts.done) opts.done();
    }
    function next() {
      if (i >= langs.length) return finish();
      var l = langs[i++];
      toast(LANG_NAMES[l] + ' 번역 중… (' + i + '/3) 화면을 닫지 말아 주세요.', 'stay');
      api('POST', 'translate', { kind: kind, id: id, lang: l, force: !!opts.force }).then(next, function () { failed.push(LANG_NAMES[l]); next(); });
    }
    next();
  }

  // ───────── 틀 ─────────
  var TABS = [
    ['#/', '글', 'posts'],
    ['#/guides', '정보', 'guides'],
    ['#/due', '다시 쓰기', 'due'],
    ['#/lists', '준비물', 'lists'],
    ['#/more', '더 보기', 'more'],
  ];
  function shell(active, title, inner, opts) {
    opts = opts || {};
    var tabs = TABS.map(function (t) {
      return '<a href="' + t[0] + '"' + (t[2] === active ? ' aria-current="page"' : '') + '>' + t[1] + (t[2] === 'due' && shell.due ? '<i class="dot">' + shell.due + '</i>' : '') + (t[2] === 'guides' && shell.gdue ? '<i class="dot">' + shell.gdue + '</i>' : '') + (t[2] === 'more' && shell.inq ? '<i class="dot">' + shell.inq + '</i>' : '') + '</a>';
    }).join('');
    app.innerHTML =
      '<header class="top"><div class="top-in">' +
      (opts.back ? '<a class="back" href="' + opts.back + '" aria-label="뒤로">‹</a>' : '<a class="brand" href="#/">픽키맘<span class="chk"></span><small>관리</small></a>') +
      '<h1>' + esc(title) + '</h1>' +
      '<a class="site" href="/" target="_blank" rel="noopener">홈페이지 ↗</a>' +
      '</div></header>' +
      '<main id="view" class="view' + (opts.wide ? ' wide' : '') + '">' + inner + '</main>' +
      (opts.noTabs ? '' : '<nav class="tabs">' + tabs + '</nav>');
    window.scrollTo(0, opts.keepScroll || 0);
    return document.getElementById('view');
  }
  shell.due = 0;
  shell.gdue = 0;
  shell.inq = 0;

  function seg(name, options, value, extra) {
    return '<div class="seg" role="radiogroup">' + options.map(function (o) {
      return '<button type="button" role="radio" aria-checked="' + (o[0] === value) + '" class="' + (o[0] === value ? 'on' : '') + '" data-act="set" ' + name + ' data-v="' + esc(o[0]) + '"' + (extra || '') + '>' + esc(o[1]) + '</button>';
    }).join('') + '</div>';
  }
  function entries(obj) { return Object.keys(obj).map(function (k) { return [k, obj[k]]; }); }
  var VB = { buy: 'b-buy', maybe: 'b-maybe', no: 'b-no' };
  function vBadge(v) { return v && L.VERDICTS[v] ? '<span class="b ' + VB[v] + '">' + L.VERDICTS[v] + '</span>' : ''; }

  // ───────── 로그인 ─────────
  function viewLogin() {
    app.innerHTML =
      '<div class="login"><div class="login-box">' +
      '<div class="login-logo">픽키맘<span class="chk"></span></div>' +
      '<p class="muted">글을 쓰는 사람만 들어올 수 있어요.</p>' +
      '<form id="lf"><label class="fl">비밀번호<input type="password" name="pw" autocomplete="current-password" required></label>' +
      '<label class="ck"><input type="checkbox" name="remember" checked> 이 기기에서 30일 동안 로그인 유지</label>' +
      '<button class="btn btn-c btn-full" type="submit">들어가기</button></form>' +
      '<p class="muted small">비밀번호는 Cloudflare에 넣어 둔 ADMIN_PASSWORD예요.</p>' +
      '</div></div>';
    document.getElementById('lf').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      var btn = f.querySelector('button');
      btn.disabled = true;
      api('POST', 'login', { pw: f.pw.value, remember: f.remember.checked }).then(function (r) {
        store.set(TOKEN_KEY, r.token);
        location.hash = '#/';
        route();
      }).catch(function (err) { toast(err.message, 'err'); btn.disabled = false; });
    });
  }

  // ───────── 글 목록 ─────────
  var postFilter = 'all';
  function viewPosts() {
    var v = shell('posts', '글', '<p class="muted pad">불러오는 중…</p>');
    Promise.all([api('GET', 'posts'), api('GET', 'due').catch(function () { return { due: [] }; })]).then(function (res) {
      var data = res[0];
      shell.due = (res[1].due || []).length;
      var now = data.now;
      var stateOf = function (p) {
        if (p.status === 'scheduled' && p.publish_at > now) return ['scheduled', '예약 ' + fmtDateTime(p.publish_at)];
        if (p.status === 'published' || p.status === 'scheduled') return ['published', '공개 ' + fmtDate(p.publish_at)];
        return ['draft', '초안'];
      };
      var counts = { all: data.posts.length, draft: 0, scheduled: 0, published: 0 };
      data.posts.forEach(function (p) { counts[stateOf(p)[0]]++; });
      var list = data.posts.filter(function (p) { return postFilter === 'all' || stateOf(p)[0] === postFilter; });
      var html =
        '<div class="new-btns"><a class="btn btn-c" href="#/edit/new/review">＋ 리뷰 쓰기</a><a class="btn btn-line" href="#/edit/new/diary">＋ 일기 쓰기</a></div>' +
        (shell.due ? '<a class="banner" href="#/due">다시 쓸 때가 된 후기가 <b>' + shell.due + '개</b> 있어요 →</a>' : '') +
        '<div class="filter">' + [['all', '전체'], ['draft', '초안'], ['scheduled', '예약'], ['published', '공개']].map(function (f) {
          return '<button type="button" data-act="pf" data-v="' + f[0] + '" class="' + (postFilter === f[0] ? 'on' : '') + '">' + f[1] + ' ' + counts[f[0]] + '</button>';
        }).join('') + '</div>' +
        (list.length ? '<ul class="plist">' + list.map(function (p) {
          var st = stateOf(p);
          return '<li><a href="#/edit/' + p.id + '">' +
            '<span class="pthumb">' + (p.cover_id ? '<img src="/img/' + esc(p.cover_id) + '" alt="">' : '') + '</span>' +
            '<span class="ptx"><b>' + esc(p.title || '(제목 없음)') + '</b>' +
            '<span class="pmeta"><span class="b b-type">' + (p.type === 'diary' ? '일기' : '리뷰') + '</span>' +
            '<span class="b st-' + st[0] + '">' + esc(st[1]) + '</span>' + (p.type === 'review' ? vBadge(p.verdict) : '') +
            (p.n_links ? '<span class="b b-disc">링크 ' + p.n_links + '</span>' : '') + '</span></span></a></li>';
        }).join('') + '</ul>' : '<div class="empty">' + (data.posts.length ? '이 상태의 글이 없어요.' : '아직 글이 없어요. 위의 단추로 첫 글을 써 보세요.<br><span class="small">화면이 어떻게 보이는지 먼저 보려면 더 보기 → 예시 글 넣기를 눌러 보세요.</span>') + '</div>');
      v = shell('posts', '글', html);
      v.addEventListener('click', function (e) {
        var b = e.target.closest('[data-act="pf"]');
        if (b) { postFilter = b.getAttribute('data-v'); viewPosts(); }
      });
    }).catch(function (e) { v.innerHTML = '<p class="err pad">' + esc(e.message) + '</p>'; });
  }

  // ───────── 글쓰기 ─────────
  var E = null; // 지금 쓰는 글
  var CHECKLIST = [
    ['사진', [
      ['p1', '송장, 우편물, 창밖, 현관이 찍히지 않았다'],
      ['p2', '반사되는 물건에 얼굴이나 집 안이 비치지 않았다'],
      ['p3', '아이와 가족의 얼굴, 이름이 없다'],
      ['p4', '모두 직접 찍은 사진이다'],
    ]],
    ['글', [
      ['w1', '써 본 내용만 썼다'],
      ['w2', '아쉬운 점이 들어 있다', 'review'],
      ['w3', '병, 체중, 면역 같은 효능 표현이 없다'],
      ['w4', "'검증', '테스트', '인증' 같은 말이 없다"],
      ['w5', '동네, 병원, 날짜 같은 단서가 없다'],
    ]],
    ['표시와 링크', [
      ['d1', '대가 관계(내 돈으로 샀다 / 제공받았다)를 골랐다', 'review'],
      ['d2', "구매 링크는 '다시 산다'이고 한 달 넘게 써 본 물건에만 있다", 'link'],
      ['d3', '링크를 눌러 열리는지 확인했다', 'link'],
    ]],
  ];
  var WATCH_WORDS = ['검증', '테스트', '인증', '최고', '인생템', '무조건', '역대급', '강추', '면역', '치료', '예방', '다이어트', '체중', '완벽'];

  function newProduct(cat) {
    return {
      id: 0, name: '', bought_at: today(), price_band: '', shop: '', photo_id: '', verdict: 'maybe', stage: 'first',
      one_line: '', in_use: 'yes', link_url: '', followups: [],
      checks: (L.CHECK_DEFAULTS[cat] || []).map(function (l) { return { label: l, mark: '', note: '' }; }),
    };
  }
  function newPost(type) {
    return {
      id: 0, type: type, title: '', slug: '', summary: '', body: '', downside: '', category: 'kitchen', item: '', period: '',
      acquired: 'own', sponsor: '', cover_id: '', keywords: '', tldr: '', faq: '', status: 'draft', publish_at: '', products: type === 'review' ? [newProduct('kitchen')] : [],
    };
  }
  var linkOk = function (x) { return x.verdict === 'buy' && x.stage !== 'first'; };
  var hasLinks = function () { return E.post.type === 'review' && E.post.products.some(function (x) { return x.link_url; }); };

  function viewEditor(id, type) {
    var start = function (post) {
      E = { post: post, dirty: false, check: {}, mode: 'publish', scheduleAt: '', fu: null };
      renderEditor();
    };
    if (id === 'new') { start(newPost(type === 'diary' ? 'diary' : 'review')); return; }
    shell('posts', '글 고치기', '<p class="muted pad">불러오는 중…</p>', { back: '#/', noTabs: true });
    api('GET', 'posts/' + id).then(function (r) { start(r.post); }).catch(function (e) { toast(e.message, 'err'); location.hash = '#/'; });
  }

  function problems(publishing) {
    var p = E.post;
    var out = [];
    if (!p.title.trim()) out.push('제목을 적어 주세요.');
    if (/coupang\.com|coupa\.ng/i.test(p.body + p.downside)) out.push('구매 링크는 본문이 아니라 제품 카드의 구매 링크 칸에 넣어 주세요.');
    p.products.forEach(function (x) {
      var n = x.name || '제품';
      if (x.link_url && !/^https:\/\//i.test(x.link_url)) out.push("'" + n + "'의 구매 링크는 https로 시작해야 해요.");
      if (x.link_url && !linkOk(x)) out.push("'" + n + "'은 '다시 산다'이면서 한 달 넘게 써 본 물건일 때만 링크를 달 수 있어요.");
    });
    if (p.products.filter(function (x) { return x.link_url; }).length > 2) out.push('구매 링크는 글 하나에 둘까지만 달 수 있어요.');
    if (publishing) {
      if (p.type === 'review') {
        if (!p.products.length) out.push('제품 카드를 하나 이상 채워 주세요.');
        if (p.products.some(function (x) { return !x.name.trim(); })) out.push('제품 카드에 이름을 적어 주세요.');
        if (!p.downside.trim()) out.push('아쉬운 점을 한 가지 이상 적어 주세요.');
      } else if (!p.body.trim()) out.push('본문을 적어 주세요.');
      if (!checklistDone()) out.push('올리기 전 점검표를 모두 체크해 주세요.');
      if (E.mode === 'schedule' && !E.scheduleAt) out.push('예약할 날짜와 시간을 골라 주세요.');
    }
    return out;
  }
  function checklistItems() {
    var p = E.post;
    var out = [];
    CHECKLIST.forEach(function (g) {
      var items = g[1].filter(function (it) {
        if (it[2] === 'review') return p.type === 'review';
        if (it[2] === 'link') return hasLinks();
        return true;
      });
      if (items.length) out.push([g[0], items]);
    });
    return out;
  }
  function checklistDone() {
    return checklistItems().every(function (g) { return g[1].every(function (it) { return E.check[it[0]]; }); });
  }

  function statusLine() {
    var p = E.post;
    if (!p.id) return '<span class="b st-draft">새 글</span>';
    var now = new Date().toISOString();
    if (p.status === 'scheduled' && p.publish_at > now) return '<span class="b st-scheduled">예약됨 · ' + esc(fmtDateTime(p.publish_at)) + ' 공개</span>';
    if (p.status === 'published' || p.status === 'scheduled') return '<span class="b st-published">공개 중 · ' + esc(fmtDate(p.publish_at)) + '</span> <a class="small" href="' + publicPath(p) + '" target="_blank" rel="noopener">공개 화면 보기 ↗</a>';
    return '<span class="b st-draft">초안</span>';
  }
  function publicPath(p) { return '/' + (p.type === 'diary' ? 'diary' : 'review') + '/' + p.id + (p.slug ? '-' + p.slug : ''); }

  function photoBox(id, act, label, pi) {
    var attr = pi != null ? ' data-pi="' + pi + '"' : '';
    return '<div class="photo">' +
      (id ? '<img src="/img/' + esc(id) + '" alt=""><div class="photo-btns"><button type="button" class="btn btn-sm btn-line" data-act="' + act + '"' + attr + '>바꾸기</button><button type="button" class="btn btn-sm btn-ghost" data-act="' + act + '-del"' + attr + '>빼기</button></div>'
        : '<button type="button" class="photo-add" data-act="' + act + '"' + attr + '><span>＋</span>' + esc(label) + '</button>') +
      '</div>';
  }

  function productHtml(x, i) {
    var p = E.post;
    var sug = suggestStage(x.bought_at);
    var stageHint = sug && sug !== x.stage
      ? '<p class="hint">산 날로 보면 <b>' + L.STAGES[sug] + '</b>예요. <button type="button" class="linkbtn" data-act="set" data-pf="stage" data-pi="' + i + '" data-v="' + sug + '">이걸로 바꾸기</button></p>' : '';
    var canLink = linkOk(x);
    var fus = (x.followups || []);
    return '<section class="card pcard" id="pc' + i + '">' +
      '<div class="card-hd"><b>' + (p.products.length > 1 ? '제품 ' + (i + 1) : '제품 카드') + '</b>' +
      (p.products.length > 1 ? '<span class="row-btns"><button type="button" class="icon" data-act="pup" data-pi="' + i + '" aria-label="위로">↑</button><button type="button" class="icon" data-act="pdown" data-pi="' + i + '" aria-label="아래로">↓</button><button type="button" class="icon danger" data-act="pdel" data-pi="' + i + '" aria-label="이 제품 빼기">✕</button></span>' : '') + '</div>' +
      '<label class="fl">이름<input data-pf="name" data-pi="' + i + '" value="' + esc(x.name) + '" placeholder="예: 2단 식기건조대" maxlength="80"></label>' +
      '<div class="two"><label class="fl">산 날<input type="date" data-pf="bought_at" data-pi="' + i + '" value="' + esc(x.bought_at) + '" max="' + today() + '"></label>' +
      '<label class="fl">값<select data-pf="price_band" data-pi="' + i + '"><option value="">고르기</option>' + L.PRICE_BANDS.map(function (b) { return '<option' + (b === x.price_band ? ' selected' : '') + '>' + esc(b) + '</option>'; }).join('') + '</select></label></div>' +
      '<label class="fl">산 곳<input data-pf="shop" data-pi="' + i + '" value="' + esc(x.shop) + '" placeholder="예: 온라인, 마트, 선물" list="shops" maxlength="30"></label>' +
      '<div class="fl">제품 사진 <span class="muted small">(없으면 대표 사진을 써요)</span>' + photoBox(x.photo_id, 'pphoto', '제품 사진 고르기', i) + '</div>' +
      '<div class="fl">판정' + seg('data-pf="verdict" data-pi="' + i + '"', entries(L.VERDICTS), x.verdict) + '</div>' +
      '<div class="fl">써 본 기간' + seg('data-pf="stage" data-pi="' + i + '"', entries(L.STAGES), x.stage) + stageHint + '</div>' +
      (x.stage === 'first' && x.verdict === 'buy' ? '<p class="warn">첫인상 글에는 \'다시 산다\'를 달지 않기로 했어요. 한 달 넘게 써 본 뒤에 판정해 주세요.</p>' : '') +
      '<div class="fl">지금도 쓰나요' + seg('data-pf="in_use" data-pi="' + i + '"', entries(L.IN_USE), x.in_use) + '</div>' +
      '<label class="fl">한 줄 평<input data-pf="one_line" data-pi="' + i + '" value="' + esc(x.one_line) + '" placeholder="예: 좁은 싱크대 옆에서 물때 걱정을 덜어 준 건조대" maxlength="120"></label>' +
      '<div class="fl">깐깐 체크 <span class="muted small">○ 좋음 · △ 보통 · ✕ 아쉬움 · 고르지 않은 항목은 공개 화면에 안 보여요</span>' +
      '<div class="checks">' + x.checks.map(function (c, j) {
        return '<div class="crow"><input class="clabel" data-cf="label" data-pi="' + i + '" data-ci="' + j + '" value="' + esc(c.label) + '" maxlength="20" aria-label="항목">' +
          '<div class="marks">' + entries(L.MARKS).map(function (m) {
            return '<button type="button" class="mk' + (c.mark === m[0] ? ' on mk-' + m[0] : '') + '" data-act="mark" data-pi="' + i + '" data-ci="' + j + '" data-v="' + m[0] + '" aria-label="' + m[0] + '">' + m[1] + '</button>';
          }).join('') + '</div>' +
          '<button type="button" class="icon minus" data-act="cdel" data-pi="' + i + '" data-ci="' + j + '" aria-label="이 항목 빼기" title="이 항목 빼기">−</button>' +
          '<input class="cnote" data-cf="note" data-pi="' + i + '" data-ci="' + j + '" value="' + esc(c.note) + '" placeholder="한 줄 이유" maxlength="100" aria-label="한 줄 이유"></div>';
      }).join('') + '</div>' +
      '<div class="row-btns left"><button type="button" class="btn btn-sm btn-line" data-act="cadd" data-pi="' + i + '">＋ 항목 추가</button><button type="button" class="btn btn-sm btn-ghost" data-act="cdefault" data-pi="' + i + '">기본 항목으로 다시 채우기</button></div></div>' +
      '<label class="fl">구매 링크 <span class="muted small">(쿠팡 파트너스 링크)</span><input type="url" inputmode="url" data-pf="link_url" data-pi="' + i + '" value="' + esc(x.link_url) + '" placeholder="' + (canLink ? 'https://link.coupang.com/a/...' : "'다시 산다' + 한 달 넘게 써 본 뒤에 달 수 있어요") + '"' + (canLink || x.link_url ? '' : ' disabled') + '></label>' +
      (x.link_url && !canLink ? '<p class="warn">지금 판정과 기간으로는 이 링크가 공개되지 않아요. 지우거나 판정을 다시 확인해 주세요.</p>' : '') +
      (x.id ? '<div class="fl">다시 쓰는 후기' + (fus.length ? '<ul class="fus">' + fus.map(function (f) {
        return '<li><span class="b b-stage">' + esc(L.POINTS[f.point] || '덧붙임') + '</span> <span class="muted small">' + esc(fmtDay(f.day)) + '</span>' + (f.skipped ? ' <span class="muted small">건너뜀</span>' : '') + (f.verdict ? ' ' + vBadge(f.verdict) : '') +
          '<p>' + esc(f.content).slice(0, 140) + '</p><button type="button" class="linkbtn danger" data-act="fudel" data-id="' + f.id + '">지우기</button></li>';
      }).join('') + '</ul>' : '<p class="muted small">아직 없어요.</p>') +
        (E.fu && E.fu.product_id === x.id ? fuForm(E.fu) : '<button type="button" class="btn btn-sm btn-line" data-act="fuopen" data-pi="' + i + '">＋ 지금 덧붙이기</button>') + '</div>'
        : '') +
      '</section>';
  }

  function fuForm(f) {
    return '<div class="fuform">' +
      '<div class="fl">언제 쓴 후기인가요' + seg('data-ff="point"', entries(L.POINTS), f.point) + '</div>' +
      '<label class="fl">날짜<input type="date" data-ff="day" value="' + esc(f.day) + '" max="' + today() + '"></label>' +
      '<label class="fl">덧붙일 내용<textarea data-ff="content" rows="4" placeholder="예: 한 달째 매일 써요. 물받이 홈에 물때가 조금 생겨요.">' + esc(f.content) + '</textarea></label>' +
      '<div class="fl">지금도 쓰나요' + seg('data-ff="in_use"', entries(L.IN_USE), f.in_use) + '</div>' +
      '<div class="fl">판정이 바뀌었나요' + seg('data-ff="verdict"', [['', '그대로']].concat(entries(L.VERDICTS)), f.verdict) + '</div>' +
      '<div class="row-btns left"><button type="button" class="btn btn-c btn-sm" data-act="fusave">덧붙이기</button>' +
      (f.point !== 'other' ? '<button type="button" class="btn btn-sm btn-line" data-act="fuskip">이번엔 건너뛰기</button>' : '') +
      '<button type="button" class="btn btn-sm btn-ghost" data-act="fuclose">닫기</button></div></div>';
  }

  function renderEditor(keep) {
    var p = E.post;
    var isReview = p.type === 'review';
    var watch = WATCH_WORDS.filter(function (w) { return (p.title + p.body + p.downside + p.products.map(function (x) { return x.one_line + x.checks.map(function (c) { return c.note; }).join(' '); }).join(' ')).indexOf(w) >= 0; });
    var probs = problems(true);
    var items = checklistItems();
    var html =
      '<div class="ed-status">' + statusLine() + '</div>' +
      (!p.id ? '<div class="fl">무엇을 쓰나요' + seg('data-f="type"', [['review', '픽키 리뷰'], ['diary', '살림 일기']], p.type) + '</div>' : '') +
      '<label class="fl">제목<input data-f="title" value="' + esc(p.title) + '" placeholder="' + (isReview ? '예: 식기건조대 셋을 써 보고 하나만 남긴 이유' : '예: 임신하고 나서 바뀐 주방 동선') + '" maxlength="120"></label>' +
      (isReview ?
        '<div class="fl">분야' + seg('data-f="category"', entries(L.CATS), p.category) + '</div>' +
        '<div class="two"><label class="fl">품목<input data-f="item" value="' + esc(p.item) + '" list="items" placeholder="고르거나 적기" maxlength="30"></label>' +
        '<label class="fl">시기 표시<select data-f="period"><option value="">없음</option>' + L.PERIODS.map(function (x) { return '<option' + (x === p.period ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select></label></div>' +
        '<div class="fl">대가 관계' + seg('data-f="acquired"', [['own', '내 돈으로 샀다'], ['gift', '제공받았다 (협찬)'], ['paid', '원고료를 받았다 (광고)']], p.acquired) +
        '<p class="hint">' + (p.acquired === 'paid' ? "제목 바로 아래에 '광고 · 원고료'와 '업체에서 원고료를 받고 쓴 광고 글입니다.'가 붙어요." : p.acquired === 'gift' ? "제목 바로 아래에 '협찬 · 제품 제공'과 '업체에서 제품을 무료로 제공받아 써 보고 쓴 협찬 글입니다.'가 붙어요." : "글머리에 '내돈내산'이 붙어요.") + ' 구매 링크를 넣으면 \'수수료 링크\'와 쿠팡 문구도 자동으로 붙어요.</p>' +
        (p.acquired !== 'own' ? '<label class="fl">제공한 업체·브랜드 이름<input data-f="sponsor" value="' + esc(p.sponsor || '') + '" maxlength="60" placeholder="예: ○○리빙"><span class="hint">표시 문구 앞에 \'제공: ○○리빙\'으로 함께 보여요. 대가를 받은 글에는 이 표시를 꼭 붙여야 해요(공정위 추천·보증 심사지침).</span></label>' : '') + '</div>'
        : '') +
      '<div class="fl">대표 사진' + photoBox(p.cover_id, 'cover', '사진 고르기') + '</div>' +
      (isReview ? p.products.map(productHtml).join('') + '<button type="button" class="btn btn-line btn-full" data-act="padd">＋ 제품 추가 (여러 개를 비교한 글)</button>' : '') +
      '<div class="fl">본문' +
      '<div class="tools"><button type="button" data-act="md" data-v="h2">소제목</button><button type="button" data-act="md" data-v="b">굵게</button><button type="button" data-act="md" data-v="ul">목록</button><button type="button" data-act="md" data-v="img">사진 넣기</button><button type="button" data-act="md" data-v="a">링크</button></div>' +
      '<textarea id="body" data-f="body" rows="12" placeholder="' + (isReview ? '왜 샀나, 어떻게 골랐나, 써 보니, 맞는 집과 안 맞는 집…' : '그날의 살림 이야기를 적어 주세요.') + '">' + esc(p.body) + '</textarea>' +
      '<details class="help"><summary>쓰는 법</summary><p>## 소제목 · **굵게** · 줄 앞에 - 를 쓰면 목록 · 빈 줄로 문단 나누기. 구매 링크는 본문에 넣지 말고 제품 카드에 넣어 주세요.</p></details></div>' +
      (isReview ? '<label class="fl">아쉬운 점 <span class="req">꼭</span><textarea data-f="downside" rows="4" placeholder="- 생각보다 폭이 넓어요.">' + esc(p.downside) + '</textarea></label>' : '') +
      '<label class="fl">검색 키워드 <span class="muted small">쉼표로 나눠 3~6개</span><input data-f="keywords" value="' + esc(p.keywords || '') + '" placeholder="예: 식기건조대, 2단 식기건조대, 좁은 싱크대" maxlength="300"></label>' +
      '<div id="seo-tips">' + seoTips() + '</div>' +
      '<details class="more"><summary>검색에 더 잘 걸리게 (적지 않아도 돼요)</summary>' +
      '<label class="fl">핵심 요약<textarea data-f="tldr" rows="3" placeholder="비워 두면 판정, 한 줄 평, 깐깐 체크로 자동으로 만들어요. 직접 적으려면 한 줄에 하나씩.">' + esc(p.tldr || '') + '</textarea></label>' +
      '<label class="fl">자주 묻는 질문<textarea data-f="faq" rows="4" placeholder="Q: 식기세척기에 넣어도 되나요?&#10;A: 받침만 넣어 봤고 변형은 없었어요.">' + esc(p.faq || '') + '</textarea></label>' +
      '<p class="hint">다시 살 건지, 얼마나 써 봤는지, 아쉬운 점, 대가 관계에 대한 질문과 답은 자동으로 들어가요. 여기에는 더 적고 싶은 것만 Q: / A: 로 적어 주세요.</p>' +
      '<label class="fl">검색 설명<input data-f="summary" value="' + esc(p.summary) + '" placeholder="비워 두면 핵심 요약을 써요" maxlength="200"></label>' +
      '<label class="fl">주소 영문<input data-f="slug" value="' + esc(p.slug) + '" placeholder="예: dish-rack" maxlength="50" autocapitalize="off"></label>' +
      '<p class="hint">주소는 /' + (isReview ? 'review' : 'diary') + '/번호-영문 으로 만들어져요. 공개한 뒤에는 바꾸지 않는 게 좋아요.</p></details>' +
      (watch.length ? '<p class="warn">이런 말이 들어 있어요: <b>' + watch.map(esc).join(', ') + '</b>. 시험한 것처럼 들리거나 효능을 말하는 표현이 아닌지 한 번 더 봐 주세요.</p>' : '') +
      '<section class="card cl"><div class="card-hd"><b>올리기 전 점검표</b><span class="muted small">모두 체크해야 공개할 수 있어요</span></div>' +
      items.map(function (g) {
        return '<div class="clg"><h3>' + esc(g[0]) + '</h3>' + g[1].map(function (it) {
          return '<label class="ck"><input type="checkbox" data-chk="' + it[0] + '"' + (E.check[it[0]] ? ' checked' : '') + '> ' + esc(it[1]) + '</label>';
        }).join('') + '</div>';
      }).join('') + '</section>' +
      '<section class="card pub"><div class="fl">공개 방법' + seg('data-f="mode"', [['publish', '바로 공개'], ['schedule', '예약']], E.mode) + '</div>' +
      (E.mode === 'schedule' ? '<label class="fl">공개할 날짜와 시간<input type="datetime-local" data-f="scheduleAt" value="' + esc(E.scheduleAt) + '"></label><p class="hint">예약한 시간이 지나면 10분 안에 홈페이지에 보여요.</p>' : '') +
      (probs.length ? '<ul class="probs">' + probs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p class="ok">공개할 준비가 됐어요.</p>') +
      '</section>' +
      (p.id && p.status !== 'draft' ? '<section class="card"><div class="card-hd"><b>다른 언어</b><span class="muted small">영어 · 중국어 · 일본어</span></div>' +
        '<p class="small">공개하면 자동으로 번역돼요. 글을 고치거나 후기를 덧붙이면 바뀐 부분만 다시 번역해요.</p>' +
        '<div class="row-btns left"><button type="button" class="btn btn-sm btn-line" data-act="tr">바뀐 부분 번역</button><button type="button" class="btn btn-sm btn-ghost" data-act="tr-force">전부 다시 번역</button>' +
        ['en', 'zh', 'ja'].map(function (l) { return '<a class="btn btn-sm btn-ghost" href="/' + l + publicPath(p) + '" target="_blank" rel="noopener">' + LANG_NAMES[l] + ' ↗</a>'; }).join('') + '</div></section>' : '') +
      (p.id ? '<div class="danger-zone"><button type="button" class="linkbtn danger" data-act="delete">이 글 지우기</button></div>' : '') +
      '<datalist id="items">' + (L.ITEMS[p.category] || []).map(function (x) { return '<option value="' + esc(x) + '">'; }).join('') + '</datalist>' +
      '<datalist id="shops"><option value="온라인"><option value="쿠팡"><option value="마트"><option value="백화점"><option value="선물"></datalist>' +
      '<div class="bar"><button type="button" class="btn btn-line" data-act="preview">미리보기</button><button type="button" class="btn btn-line" data-act="save">초안 저장</button>' +
      '<button type="button" class="btn btn-c" data-act="publish"' + (probs.length ? ' aria-disabled="true"' : '') + '>' + (E.mode === 'schedule' ? '예약하기' : (p.status === 'published' ? '고친 내용 공개' : '공개하기')) + '</button></div>';
    var v = shell('posts', p.id ? '글 고치기' : (isReview ? '리뷰 쓰기' : '일기 쓰기'), html, { back: '#/', noTabs: true, keepScroll: keep ? window.scrollY : 0 });
    v.querySelectorAll('textarea').forEach(grow);
    bindEditor(v);
  }
  function seoTips() {
    var p = E.post;
    var tips = [];
    var n = String(p.keywords || '').split(/[,，]/).filter(function (x) { return x.trim(); }).length;
    if (n < 3) tips.push('검색 키워드를 3개 이상 적어 주세요. 사람들이 검색창에 칠 만한 낱말이 좋아요.');
    if (p.title.trim().length < 12) tips.push('제목에 품목 이름과 써 본 기간이나 비교 대상을 넣으면 검색에 잘 걸려요.');
    if (p.title.length > 45) tips.push('제목이 길어요. 검색 결과에서는 40자 안팎까지만 보여요.');
    if (p.type === 'review' && p.products.length && p.products[0].name && p.title.indexOf(p.products[0].name.split(' ').pop()) < 0 && p.item && p.title.indexOf(p.item) < 0) tips.push('제목에 물건 이름이나 품목이 들어가면 좋아요.');
    if (!p.cover_id && !(p.products[0] && p.products[0].photo_id)) tips.push('사진이 있으면 검색 결과와 공유 화면에 함께 보여요.');
    if (/!\[사진 설명\]/.test(p.body)) tips.push("본문 사진의 '사진 설명'을 어떤 사진인지로 바꿔 주세요.");
    return tips.length ? '<ul class="tips">' + tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '<p class="ok small">검색에 필요한 것을 잘 채웠어요.</p>';
  }
  function grow(t) { t.style.height = 'auto'; t.style.height = Math.min(Math.max(t.scrollHeight + 2, 90), 1400) + 'px'; }

  function refreshChecks() {
    // 입력 중에는 전체를 다시 그리지 않고 아래쪽 안내만 바꿔요.
    var probs = problems(true);
    var pub = document.querySelector('.pub');
    if (!pub) return;
    var old = pub.querySelector('.probs, .ok');
    var html = probs.length ? '<ul class="probs">' + probs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p class="ok">공개할 준비가 됐어요.</p>';
    if (old) old.outerHTML = html;
    var tipsEl = document.getElementById('seo-tips');
    if (tipsEl) tipsEl.innerHTML = seoTips();
    var btn = document.querySelector('.bar [data-act="publish"]');
    if (btn) { if (probs.length) btn.setAttribute('aria-disabled', 'true'); else btn.removeAttribute('aria-disabled'); }
  }

  function bindEditor(v) {
    v.addEventListener('input', function (e) {
      var t = e.target;
      var p = E.post;
      if (t.tagName === 'TEXTAREA') grow(t);
      if (t.hasAttribute('data-f')) {
        var f = t.getAttribute('data-f');
        if (f === 'scheduleAt') E.scheduleAt = t.value; else p[f] = t.value;
        E.dirty = true;
      } else if (t.hasAttribute('data-pf')) {
        var x = p.products[Number(t.getAttribute('data-pi'))];
        x[t.getAttribute('data-pf')] = t.value;
        E.dirty = true;
        if (t.getAttribute('data-pf') === 'bought_at') { renderEditor(true); return; }
      } else if (t.hasAttribute('data-cf')) {
        var c = p.products[Number(t.getAttribute('data-pi'))].checks[Number(t.getAttribute('data-ci'))];
        c[t.getAttribute('data-cf')] = t.value;
        E.dirty = true;
      } else if (t.hasAttribute('data-ff')) {
        E.fu[t.getAttribute('data-ff')] = t.value;
        return;
      } else if (t.hasAttribute('data-chk')) {
        E.check[t.getAttribute('data-chk')] = t.checked;
      }
      refreshChecks();
    });
    v.addEventListener('change', function (e) {
      var t = e.target;
      if (t.tagName === 'SELECT' || t.type === 'date' || t.type === 'checkbox') {
        // input 이벤트가 없는 브라우저 대비
        if (t.hasAttribute('data-f')) E.post[t.getAttribute('data-f')] = t.value;
        if (t.hasAttribute('data-pf')) E.post.products[Number(t.getAttribute('data-pi'))][t.getAttribute('data-pf')] = t.value;
        if (t.hasAttribute('data-chk')) E.check[t.getAttribute('data-chk')] = t.checked;
        E.dirty = true;
        refreshChecks();
      }
    });
    v.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b) return;
      var act = b.getAttribute('data-act');
      var p = E.post;
      var pi = b.hasAttribute('data-pi') ? Number(b.getAttribute('data-pi')) : -1;
      var ci = b.hasAttribute('data-ci') ? Number(b.getAttribute('data-ci')) : -1;
      var x = pi >= 0 ? p.products[pi] : null;
      var val = b.getAttribute('data-v');
      if (act === 'set') {
        if (b.hasAttribute('data-f')) {
          var f = b.getAttribute('data-f');
          if (f === 'mode') E.mode = val;
          else if (f === 'type') {
            p.type = val;
            if (val === 'review' && !p.products.length) p.products.push(newProduct(p.category));
          } else if (f === 'category') {
            var before = p.category;
            p.category = val;
            if (before !== val) {
              p.products.forEach(function (pr) {
                if (pr.checks.every(function (c) { return !c.note; })) pr.checks = newProduct(val).checks;
              });
              if (p.item && (L.ITEMS[before] || []).indexOf(p.item) >= 0) p.item = '';
            }
          } else p[f] = val;
        } else if (b.hasAttribute('data-pf')) {
          x[b.getAttribute('data-pf')] = val;
        } else if (b.hasAttribute('data-ff')) {
          E.fu[b.getAttribute('data-ff')] = val;
        }
        E.dirty = true;
        renderEditor(true);
        return;
      }
      if (act === 'mark') { x.checks[ci].mark = x.checks[ci].mark === val ? '' : val; E.dirty = true; renderEditor(true); return; }
      if (act === 'cdel') { x.checks.splice(ci, 1); E.dirty = true; renderEditor(true); return; }
      if (act === 'cadd') { x.checks.push({ label: '', mark: '', note: '' }); E.dirty = true; renderEditor(true); return; }
      if (act === 'cdefault') {
        if (x.checks.some(function (c) { return c.note; }) && !confirm('적어 둔 한 줄 이유가 지워져요. 기본 항목으로 다시 채울까요?')) return;
        x.checks = newProduct(p.category).checks; E.dirty = true; renderEditor(true); return;
      }
      if (act === 'padd') { p.products.push(newProduct(p.category)); E.dirty = true; renderEditor(true); return; }
      if (act === 'pdel') {
        if (!confirm("'" + (x.name || '이 제품') + "' 카드를 뺄까요?" + (x.id ? ' 이 제품의 다시 쓰는 후기도 함께 지워져요.' : ''))) return;
        p.products.splice(pi, 1); E.dirty = true; renderEditor(true); return;
      }
      if (act === 'pup' && pi > 0) { p.products.splice(pi - 1, 0, p.products.splice(pi, 1)[0]); renderEditor(true); return; }
      if (act === 'pdown' && pi < p.products.length - 1) { p.products.splice(pi + 1, 0, p.products.splice(pi, 1)[0]); renderEditor(true); return; }
      if (act === 'cover' || act === 'pphoto') {
        uploadPhoto().then(function (id) {
          if (!id) return;
          if (act === 'cover') p.cover_id = id; else x.photo_id = id;
          E.dirty = true; renderEditor(true);
        });
        return;
      }
      if (act === 'cover-del') { p.cover_id = ''; E.dirty = true; renderEditor(true); return; }
      if (act === 'pphoto-del') { x.photo_id = ''; E.dirty = true; renderEditor(true); return; }
      if (act === 'md') { markdown(val); return; }
      if (act === 'preview') { preview(); return; }
      if (act === 'save') { save('draft'); return; }
      if (act === 'publish') {
        var probs = problems(true);
        if (probs.length) { toast(probs[0], 'err'); var pub = document.querySelector('.pub'); if (pub) pub.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
        save(E.mode === 'schedule' ? 'schedule' : 'publish');
        return;
      }
      if (act === 'delete') {
        if (!confirm('이 글을 지울까요? 지운 글은 되살릴 수 없어요.')) return;
        api('DELETE', 'posts/' + p.id).then(function () { E.dirty = false; toast('글을 지웠어요.'); location.hash = '#/'; }).catch(function (er) { toast(er.message, 'err'); });
        return;
      }
      if (act === 'tr' || act === 'tr-force') {
        if (E.dirty) { toast('먼저 고친 내용을 저장해 주세요.', 'err'); return; }
        translateAll('post', p.id, { force: act === 'tr-force' });
        return;
      }
      if (act === 'fuopen') {
        var done = (x.followups || []).map(function (f) { return f.point; });
        var point = x.stage === 'first' && done.indexOf('month') < 0 ? 'month' : (done.indexOf('six') < 0 && monthsSince(x.bought_at) >= 6 ? 'six' : 'other');
        E.fu = { product_id: x.id, point: point, day: today(), content: '', in_use: x.in_use || 'yes', verdict: '' };
        renderEditor(true); return;
      }
      if (act === 'fuclose') { E.fu = null; renderEditor(true); return; }
      if (act === 'fusave' || act === 'fuskip') {
        var body = clone(E.fu);
        if (act === 'fuskip') body.skipped = true;
        if (E.dirty && !confirm('고친 내용을 먼저 저장하지 않으면 사라질 수 있어요. 그래도 덧붙일까요?')) return;
        api('POST', 'followups', body).then(function () {
          toast(act === 'fuskip' ? '이번 후기는 건너뛰었어요.' : '후기를 덧붙였어요.');
          E.fu = null; E.dirty = false;
          viewEditor(String(p.id));
          if (act === 'fusave' && L_translate) setTimeout(function () { translateAll('post', p.id); }, 900);
        }).catch(function (er) { toast(er.message, 'err'); });
        return;
      }
      if (act === 'fudel') {
        if (!confirm('이 후기를 지울까요?')) return;
        api('DELETE', 'followups/' + b.getAttribute('data-id')).then(function () { toast('지웠어요.'); viewEditor(String(p.id)); }).catch(function (er) { toast(er.message, 'err'); });
      }
    });
  }

  function markdown(kind) {
    var t = document.getElementById('body');
    if (!t) return;
    var s = t.selectionStart, e = t.selectionEnd, v = t.value, sel = v.slice(s, e);
    var insert = function (text, selFrom, selTo) {
      t.value = v.slice(0, s) + text + v.slice(e);
      E.post.body = t.value; E.dirty = true;
      t.focus();
      t.setSelectionRange(s + selFrom, s + selTo);
      grow(t);
    };
    var lineStart = v.lastIndexOf('\n', s - 1) + 1;
    if (kind === 'h2') {
      t.value = v.slice(0, lineStart) + '## ' + v.slice(lineStart);
      E.post.body = t.value; E.dirty = true; t.focus(); t.setSelectionRange(s + 3, e + 3); grow(t); return;
    }
    if (kind === 'ul') {
      t.value = v.slice(0, lineStart) + '- ' + v.slice(lineStart);
      E.post.body = t.value; E.dirty = true; t.focus(); t.setSelectionRange(s + 2, e + 2); grow(t); return;
    }
    if (kind === 'b') { var w = sel || '굵게 쓸 말'; insert('**' + w + '**', 2, 2 + w.length); return; }
    if (kind === 'a') {
      var url = prompt('링크 주소를 넣어 주세요 (https://...)\n구매 링크는 여기에 넣지 말고 제품 카드에 넣어 주세요.');
      if (!url) return;
      if (/coupang\.com|coupa\.ng/i.test(url)) { toast('구매 링크는 제품 카드의 구매 링크 칸에 넣어 주세요.', 'err'); return; }
      var label = sel || '링크';
      insert('[' + label + '](' + url.trim() + ')', 1, 1 + label.length);
      return;
    }
    if (kind === 'img') {
      uploadPhoto().then(function (id) {
        if (!id) return;
        v = t.value;
        var before = s > 0 && v[s - 1] !== '\n' ? '\n\n' : '';
        var text = before + '![사진 설명](/img/' + id + ')\n';
        t.value = v.slice(0, s) + text + v.slice(e);
        E.post.body = t.value; E.dirty = true;
        t.focus();
        var from = s + before.length + 2;
        t.setSelectionRange(from, from + 5);
        grow(t);
        toast("'사진 설명' 자리에 어떤 사진인지 적어 주세요.");
      });
    }
  }

  function payload(action) {
    var p = clone(E.post);
    p.action = action;
    p.checklist = checklistDone();
    if (action === 'schedule') p.publish_at = new Date(E.scheduleAt).toISOString();
    return p;
  }
  function save(action) {
    var bar = document.querySelector('.bar');
    if (bar) bar.classList.add('busy');
    api('POST', 'posts', payload(action)).then(function (r) {
      var wasNew = !E.post.id;
      E.post.id = r.id; E.post.status = r.status; E.post.publish_at = r.publish_at;
      E.dirty = false;
      toast(action === 'draft' ? '초안으로 저장했어요.' : action === 'schedule' ? '예약했어요. ' + fmtDateTime(r.publish_at) + '에 공개돼요.' : '공개했어요.');
      if (action !== 'draft') E.check = {};
      if (action !== 'draft' && r.translate) setTimeout(function () { translateAll('post', r.id); }, 900);
      if (wasNew) { history.replaceState(null, '', '#/edit/' + r.id); lastHash = location.hash; }
      // 새로 생긴 제품 번호를 받으려고 다시 불러와요.
      return api('GET', 'posts/' + r.id).then(function (d) {
        var keepMode = E.mode, keepAt = E.scheduleAt;
        E = { post: d.post, dirty: false, check: E.check, mode: keepMode, scheduleAt: keepAt, fu: null };
        renderEditor(true);
      });
    }).catch(function (e) {
      toast(e.message, 'err');
      if (bar) bar.classList.remove('busy');
    });
  }
  function preview() {
    api('POST', 'preview', payload('draft')).then(function (r) {
      var wrap = document.createElement('div');
      wrap.className = 'modal';
      wrap.innerHTML = '<div class="modal-in"><div class="modal-hd"><b>미리보기</b><button type="button" class="btn btn-sm btn-line" data-close>닫기</button></div><iframe title="미리보기"></iframe></div>';
      document.body.appendChild(wrap);
      document.body.classList.add('noscroll');
      wrap.querySelector('iframe').srcdoc = r.text;
      wrap.addEventListener('click', function (e) {
        if (e.target === wrap || e.target.hasAttribute('data-close')) { wrap.remove(); document.body.classList.remove('noscroll'); }
      });
    }).catch(function (e) { toast(e.message, 'err'); });
  }

  // ───────── 다시 쓸 후기 ─────────
  var dueForm = null;
  function viewDue() {
    var v = shell('due', '다시 쓰는 후기', '<p class="muted pad">불러오는 중…</p>');
    api('GET', 'due').then(function (d) {
      shell.due = d.due.length;
      var row = function (it, isDue) {
        var open = dueForm && dueForm.product_id === it.product_id;
        return '<li class="card due">' +
          '<div class="due-top"><span class="pthumb">' + (it.photo_id ? '<img src="/img/' + esc(it.photo_id) + '" alt="">' : '') + '</span>' +
          '<div><b>' + esc(it.name) + '</b><div class="muted small">' + esc(it.post_title) + '</div>' +
          '<div class="pmeta"><span class="b ' + (isDue ? 'st-scheduled' : 'b-stage') + '">' + esc(L.POINTS[it.point]) + ' · ' + esc(fmtDay(it.due)) + (isDue ? '부터' : '쯤') + '</span>' + vBadge(it.verdict) + '</div></div></div>' +
          (open ? fuFormDue() : '<div class="row-btns left"><button type="button" class="btn btn-sm btn-c" data-act="open" data-post="' + it.post_id + '" data-id="' + it.product_id + '" data-point="' + it.point + '" data-use="' + esc(it.in_use) + '">덧붙이기</button>' +
            (isDue ? '<button type="button" class="btn btn-sm btn-ghost" data-act="skip" data-id="' + it.product_id + '" data-point="' + it.point + '">이번엔 건너뛰기</button>' : '') +
            '<a class="btn btn-sm btn-ghost" href="#/edit/' + it.post_id + '">글 열기</a></div>') +
          '</li>';
      };
      var html = '<p class="lead">산 날을 기준으로 한 달, 여섯 달이 된 물건이에요. 세 줄이면 충분하고, 건너뛰어도 돼요.</p>' +
        (d.due.length ? '<h2 class="h2">지금 쓸 때가 됐어요</h2><ul class="cards">' + d.due.map(function (it) { return row(it, true); }).join('') + '</ul>' : '<div class="empty">지금 다시 쓸 후기가 없어요.</div>') +
        (d.soon.length ? '<h2 class="h2">한 달 안에 돌아와요</h2><ul class="cards">' + d.soon.map(function (it) { return row(it, false); }).join('') + '</ul>' : '');
      v = shell('due', '다시 쓰는 후기', html);
      v.querySelectorAll('textarea').forEach(grow);
      v.addEventListener('input', function (e) {
        var t = e.target;
        if (t.hasAttribute('data-ff')) { dueForm[t.getAttribute('data-ff')] = t.value; if (t.tagName === 'TEXTAREA') grow(t); }
      });
      v.addEventListener('click', function (e) {
        var b = e.target.closest('[data-act]');
        if (!b) return;
        var act = b.getAttribute('data-act');
        if (act === 'open') { dueForm = { post_id: Number(b.getAttribute('data-post')), product_id: Number(b.getAttribute('data-id')), point: b.getAttribute('data-point'), day: today(), content: '', in_use: b.getAttribute('data-use') || 'yes', verdict: '' }; viewDue(); return; }
        if (act === 'set' && b.hasAttribute('data-ff')) { dueForm[b.getAttribute('data-ff')] = b.getAttribute('data-v'); var y = window.scrollY; viewDue(); setTimeout(function () { window.scrollTo(0, y); }, 60); return; }
        if (act === 'fuclose') { dueForm = null; viewDue(); return; }
        if (act === 'skip' || act === 'fuskip' || act === 'fusave') {
          var body = act === 'skip' ? { product_id: Number(b.getAttribute('data-id')), point: b.getAttribute('data-point'), skipped: true } : clone(dueForm);
          if (act === 'fuskip') body.skipped = true;
          api('POST', 'followups', body).then(function () {
            toast(body.skipped ? '이번 후기는 건너뛰었어요.' : '후기를 덧붙였어요.');
            var doneFor = dueForm && !body.skipped ? dueForm.post_id : 0;
            dueForm = null; viewDue();
            if (doneFor && L_translate) setTimeout(function () { translateAll('post', doneFor); }, 900);
          }).catch(function (er) { toast(er.message, 'err'); });
        }
      });
    }).catch(function (e) { v.innerHTML = '<p class="err pad">' + esc(e.message) + '</p>'; });
  }
  function fuFormDue() { return fuForm(dueForm); }

  // ───────── 준비물 목록 ─────────
  function viewLists() {
    var v = shell('lists', '준비물 목록', '<p class="muted pad">불러오는 중…</p>');
    api('GET', 'lists').then(function (d) {
      var html = '<div class="new-btns"><a class="btn btn-c" href="#/list/new">＋ 새 목록</a></div>' +
        (d.lists.length ? '<ul class="plist">' + d.lists.map(function (l) {
          return '<li><a href="#/list/' + l.id + '"><span class="ptx"><b>' + esc(l.title) + '</b><span class="pmeta"><span class="b ' + (l.status === 'published' ? 'st-published' : 'st-draft') + '">' + (l.status === 'published' ? '공개' : '초안') + '</span><span class="muted small">' + l.n + '가지 · /list/' + esc(l.slug || l.id) + '</span></span></span></a></li>';
        }).join('') + '</ul>' : '<div class="empty">아직 목록이 없어요.</div>');
      shell('lists', '준비물 목록', html);
    }).catch(function (e) { v.innerHTML = '<p class="err pad">' + esc(e.message) + '</p>'; });
  }

  var LE = null;
  function viewListEdit(id) {
    shell('lists', '목록', '<p class="muted pad">불러오는 중…</p>', { back: '#/lists', noTabs: true });
    var load = id === 'new'
      ? Promise.resolve({ list: { id: 0, title: '', slug: '', intro: '', status: 'draft', items: [{ grp: '', name: '', state: 'choosing', note: '', post_id: 0 }] } })
      : api('GET', 'lists/' + id);
    Promise.all([load, api('GET', 'posts')]).then(function (r) {
      LE = { list: r[0].list, posts: r[1].posts.filter(function (p) { return p.status !== 'draft'; }), dirty: false };
      renderListEdit();
    }).catch(function (e) { toast(e.message, 'err'); location.hash = '#/lists'; });
  }
  function renderListEdit(keep) {
    var l = LE.list;
    var groups = [];
    l.items.forEach(function (it) { if (it.grp && groups.indexOf(it.grp) < 0) groups.push(it.grp); });
    var html =
      '<label class="fl">목록 이름<input data-lf="title" value="' + esc(l.title) + '" placeholder="예: 출산 준비물: 산 것, 미룬 것, 안 산 것" maxlength="80"></label>' +
      '<label class="fl">주소 영문<input data-lf="slug" value="' + esc(l.slug) + '" placeholder="예: birth" maxlength="50" autocapitalize="off"></label>' +
      '<label class="fl">소개<textarea data-lf="intro" rows="3" placeholder="이 목록을 어떻게 만들었는지 짧게">' + esc(l.intro) + '</textarea></label>' +
      '<div class="fl">공개' + seg('data-lf="status"', [['draft', '초안'], ['published', '공개']], l.status) + '</div>' +
      '<h2 class="h2">항목 ' + l.items.length + '가지</h2>' +
      '<ul class="cards">' + l.items.map(function (it, i) {
        return '<li class="card item">' +
          '<div class="two"><label class="fl">묶음<input data-if="grp" data-ii="' + i + '" value="' + esc(it.grp) + '" list="grps" placeholder="예: 수유" maxlength="30"></label>' +
          '<label class="fl">이름<input data-if="name" data-ii="' + i + '" value="' + esc(it.name) + '" placeholder="예: 젖병" maxlength="80"></label></div>' +
          '<div class="fl">상태' + seg('data-if="state" data-ii="' + i + '"', entries(L.LIST_STATES), it.state) + '</div>' +
          '<label class="fl">메모<input data-if="note" data-ii="' + i + '" value="' + esc(it.note) + '" placeholder="예: 솔을 빼서 삶을 수 있는 것으로" maxlength="200"></label>' +
          '<label class="fl">이어 줄 글<select data-if="post_id" data-ii="' + i + '"><option value="0">없음</option>' + LE.posts.map(function (p) { return '<option value="' + p.id + '"' + (Number(it.post_id) === p.id ? ' selected' : '') + '>' + esc(p.title) + '</option>'; }).join('') + '</select></label>' +
          '<div class="row-btns"><button type="button" class="icon" data-act="iup" data-ii="' + i + '" aria-label="위로">↑</button><button type="button" class="icon" data-act="idown" data-ii="' + i + '" aria-label="아래로">↓</button><button type="button" class="icon danger" data-act="idel" data-ii="' + i + '" aria-label="빼기">✕</button></div>' +
          '</li>';
      }).join('') + '</ul>' +
      '<button type="button" class="btn btn-line btn-full" data-act="iadd">＋ 항목 추가</button>' +
      '<datalist id="grps">' + groups.map(function (g) { return '<option value="' + esc(g) + '">'; }).join('') + '</datalist>' +
      (l.id ? '<div class="danger-zone"><button type="button" class="linkbtn danger" data-act="ldel">이 목록 지우기</button></div>' : '') +
      '<div class="bar"><a class="btn btn-line" href="' + (l.id && l.status === 'published' ? '/list/' + esc(l.slug || l.id) : '#') + '" target="_blank" rel="noopener"' + (l.id && l.status === 'published' ? '' : ' aria-disabled="true"') + '>공개 화면</a><button type="button" class="btn btn-c" data-act="lsave">저장</button></div>';
    var v = shell('lists', l.id ? '목록 고치기' : '새 목록', html, { back: '#/lists', noTabs: true, keepScroll: keep ? window.scrollY : 0 });
    v.querySelectorAll('textarea').forEach(grow);
    v.addEventListener('input', function (e) {
      var t = e.target;
      if (t.tagName === 'TEXTAREA') grow(t);
      if (t.hasAttribute('data-lf')) l[t.getAttribute('data-lf')] = t.value;
      if (t.hasAttribute('data-if')) l.items[Number(t.getAttribute('data-ii'))][t.getAttribute('data-if')] = t.value;
      LE.dirty = true;
    });
    v.addEventListener('change', function (e) {
      var t = e.target;
      if (t.hasAttribute('data-if')) l.items[Number(t.getAttribute('data-ii'))][t.getAttribute('data-if')] = t.value;
      LE.dirty = true;
    });
    v.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b) return;
      var act = b.getAttribute('data-act');
      var i = Number(b.getAttribute('data-ii'));
      if (act === 'set') {
        if (b.hasAttribute('data-lf')) l[b.getAttribute('data-lf')] = b.getAttribute('data-v');
        if (b.hasAttribute('data-if')) l.items[i][b.getAttribute('data-if')] = b.getAttribute('data-v');
        LE.dirty = true; renderListEdit(true); return;
      }
      if (act === 'iadd') { var last = l.items[l.items.length - 1]; l.items.push({ grp: last ? last.grp : '', name: '', state: 'choosing', note: '', post_id: 0 }); LE.dirty = true; renderListEdit(true); return; }
      if (act === 'idel') { l.items.splice(i, 1); LE.dirty = true; renderListEdit(true); return; }
      if (act === 'iup' && i > 0) { l.items.splice(i - 1, 0, l.items.splice(i, 1)[0]); LE.dirty = true; renderListEdit(true); return; }
      if (act === 'idown' && i < l.items.length - 1) { l.items.splice(i + 1, 0, l.items.splice(i, 1)[0]); LE.dirty = true; renderListEdit(true); return; }
      if (act === 'lsave') {
        api('POST', 'lists', l).then(function (r) {
          LE.dirty = false; toast('목록을 저장했어요.');
          if (l.status === 'published' && L_translate) setTimeout(function () { translateAll('list', r.id); }, 900);
          if (!l.id) { l.id = r.id; history.replaceState(null, '', '#/list/' + r.id); lastHash = location.hash; }
          renderListEdit(true);
        }).catch(function (er) { toast(er.message, 'err'); });
        return;
      }
      if (act === 'ldel') {
        if (!confirm('이 목록을 지울까요?')) return;
        api('DELETE', 'lists/' + l.id).then(function () { LE.dirty = false; toast('목록을 지웠어요.'); location.hash = '#/lists'; }).catch(function (er) { toast(er.message, 'err'); });
      }
    });
  }

  // ───────── 더 보기: 링크 점검, 숫자, 설정 ─────────
  function viewMore() {
    var hideKpi = store.get('pm-hide-kpi') === '1';
    var html = '<ul class="menu">' +
      (hideKpi ? '' : '<li><a href="#/kpi"><b>KPI</b><span>방문자, 페이지뷰, 유입 경로, 검색어, 구매 링크 클릭, 콘텐츠 현황</span></a></li>') +
      '<li><a href="#/inquiries"><b>협찬·제휴 문의함' + (shell.inq ? ' <i class="cnt">' + shell.inq + '</i>' : '') + '</b><span>브랜드·기관이 남긴 협찬, 리뷰, 제휴 문의</span></a></li>' +
      '<li><a href="#/mall"><b>픽키몰</b><span>쿠팡 파트너스 물건과 링크, 최근 30일 클릭 수</span></a></li>' +
      '<li><a href="#/reports"><b>제보함</b><span>독자가 알려 준 틀린 곳과 바뀐 내용</span></a></li>' +
      '<li><a href="#/seo"><b>검색 등록</b><span>도메인 연결 상태, 네이버·구글·빙·다음 소유 확인 값, 사이트맵 주소</span></a></li>' +
      '<li><a href="#/links"><b>링크 점검</b><span>구매 링크가 열리는지 한 달에 한 번 확인해요</span></a></li>' +
      '<li><a href="#/translations"><b>번역</b><span>영어·중국어·일본어 번역 상태</span></a></li>' +
      '<li><a href="#/settings"><b>설정과 도움말</b><span>연결 상태, 예시 글, 백업, 이 기기 설정, 쓰는 법</span></a></li>' +
      '</ul>' +
      '<button type="button" class="btn btn-line btn-full" data-act="logout">로그아웃</button>';
    var v = shell('more', '더 보기', html);
    v.addEventListener('click', function (e) { if (e.target.closest('[data-act="logout"]')) logout(); });
  }

  function viewLinks() {
    var v = shell('more', '링크 점검', '<p class="muted pad">불러오는 중…</p>', { back: '#/more' });
    api('GET', 'links').then(function (d) {
      var stale = function (day) {
        if (!day) return true;
        return (new Date(d.today) - new Date(day)) / 86400e3 > 30;
      };
      var html = '<p class="lead">링크를 열어 상품 페이지가 제대로 나오는지 보고, 결과를 눌러 주세요. 안 열린다고 표시한 링크는 홈페이지에서 숨겨져요.</p>' +
        (d.links.length ? '<ul class="cards">' + d.links.map(function (x) {
          var eligible = x.verdict === 'buy' && x.stage !== 'first';
          return '<li class="card link' + (x.link_broken ? ' broken' : '') + '">' +
            '<b>' + esc(x.name) + '</b><div class="muted small">' + esc(x.post_title) + '</div>' +
            '<div class="pmeta">' + (x.link_broken ? '<span class="b b-no">안 열림 · 숨김</span>' : stale(x.link_checked) ? '<span class="b st-scheduled">' + (x.link_checked ? '30일 넘게 확인 안 함' : '아직 확인 안 함') + '</span>' : '<span class="b st-published">' + esc(fmtDay(x.link_checked)) + ' 확인</span>') +
            (!eligible ? '<span class="b b-maybe">판정 때문에 공개 안 됨</span>' : '') + '</div>' +
            '<div class="row-btns left"><a class="btn btn-sm btn-line" href="' + esc(x.link_url) + '" target="_blank" rel="noopener noreferrer">열어 보기 ↗</a>' +
            '<button type="button" class="btn btn-sm btn-c" data-act="ok" data-id="' + x.id + '">열려요</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-act="broken" data-id="' + x.id + '">안 열려요</button>' +
            '<a class="btn btn-sm btn-ghost" href="#/edit/' + x.post_id + '">글 열기</a></div></li>';
        }).join('') + '</ul>' : '<div class="empty">아직 구매 링크가 없어요.</div>');
      v = shell('more', '링크 점검', html, { back: '#/more' });
      v.addEventListener('click', function (e) {
        var b = e.target.closest('[data-act="ok"], [data-act="broken"]');
        if (!b) return;
        api('POST', 'links/' + b.getAttribute('data-id'), { state: b.getAttribute('data-act') }).then(function () { toast('표시했어요.'); viewLinks(); }).catch(function (er) { toast(er.message, 'err'); });
      });
    }).catch(function (e) { v.innerHTML = '<p class="err pad">' + esc(e.message) + '</p>'; });
  }

  // ───────── KPI ─────────
  var SRC_NAMES = {
    'search:naver': '네이버 검색', 'search:google': '구글 검색', 'search:daum': '다음 검색', 'search:bing': '빙 검색', 'search:yahoo': '야후', 'search:baidu': '바이두', 'search:duckduckgo': '덕덕고',
    'ai:chatgpt': '챗GPT', 'ai:perplexity': '퍼플렉시티', 'ai:claude': 'Claude', 'ai:gemini': '제미나이', 'ai:copilot': '코파일럿', 'ai:wrtn': '뤼튼', 'ai:other': '그 밖의 AI',
    'sns:instagram': '인스타그램', 'sns:threads': '스레드', 'sns:kakao': '카카오', 'sns:facebook': '페이스북', 'sns:x': 'X(트위터)', 'sns:youtube': '유튜브', 'sns:naverblog': '네이버 블로그', 'sns:navercafe': '네이버 카페', 'sns:china': '샤오홍슈·웨이보',
    direct: '직접 방문·알 수 없음',
  };
  function srcName(k) { return SRC_NAMES[k] || k.replace(/^other:/, ''); }
  function num(n) { return Number(n || 0).toLocaleString('ko-KR'); }
  function pct(a, b) { return b ? Math.round((a / b) * 1000) / 10 + '%' : '–'; }
  function delta(now, prev) {
    if (!prev) return now ? '<i class="up">새로 생김</i>' : '<i>–</i>';
    var d = Math.round(((now - prev) / prev) * 100);
    return '<i class="' + (d > 0 ? 'up' : d < 0 ? 'down' : '') + '">' + (d > 0 ? '▲ ' : d < 0 ? '▼ ' : '') + Math.abs(d) + '%</i>';
  }
  function bars(rows, nameOf) {
    if (!rows.length) return '<p class="muted small">아직 숫자가 없어요.</p>';
    var max = Math.max.apply(null, rows.map(function (r) { return r.n; })) || 1;
    return '<ul class="bars">' + rows.map(function (r) {
      return '<li><span class="bl">' + esc(nameOf ? nameOf(r.k) : r.k) + '</span><span class="bt"><span style="width:' + Math.max(2, Math.round((r.n / max) * 100)) + '%"></span></span><b>' + num(r.n) + '</b></li>';
    }).join('') + '</ul>';
  }
  function chart(series) {
    var W = 640, H = 170, pad = 6, base = H - 22;
    var max = Math.max(1, Math.max.apply(null, series.map(function (s) { return s.pv; })));
    var step = (W - pad * 2) / series.length;
    var bw = Math.max(1.5, Math.min(18, step * 0.62));
    var rects = '', pts = [];
    series.forEach(function (s, i) {
      var x = pad + step * i + (step - bw) / 2;
      var h = Math.round((s.pv / max) * (base - 10));
      rects += '<rect x="' + x.toFixed(1) + '" y="' + (base - h) + '" width="' + bw.toFixed(1) + '" height="' + h + '" rx="2"><title>' + s.day + ' · 페이지뷰 ' + s.pv + ' · 방문자 ' + s.uv + '</title></rect>';
      pts.push((pad + step * i + step / 2).toFixed(1) + ',' + (base - Math.round((s.uv / max) * (base - 10))));
    });
    var first = series[0].day.slice(5).replace('-', '.'), last = series[series.length - 1].day.slice(5).replace('-', '.');
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="날짜별 페이지뷰와 방문자"><g class="c-bar">' + rects + '</g><polyline class="c-line" points="' + pts.join(' ') + '"/>' +
      '<text x="' + pad + '" y="' + (H - 5) + '">' + first + '</text><text x="' + (W - pad) + '" y="' + (H - 5) + '" text-anchor="end">' + last + '</text><text x="' + pad + '" y="12">최대 ' + num(max) + '</text></svg>' +
      '<p class="legend2"><span class="lg-bar"></span>페이지뷰 <span class="lg-line"></span>방문자</p>';
  }
  function viewKpi(days) {
    days = days || 30;
    var v = shell('more', 'KPI', '<p class="muted pad">불러오는 중…</p>', { back: '#/more', wide: true });
    api('GET', 'kpi?days=' + days).then(function (d) {
      var n = d.now, p = d.prev, c = d.content;
      var card = function (label, value, dl, hint) { return '<div class="kcard"><span>' + label + '</span><b>' + value + '</b>' + (dl || '') + (hint ? '<small>' + hint + '</small>' : '') + '</div>'; };
      var groups = [['search', '검색'], ['ai', 'AI 답변'], ['sns', 'SNS'], ['direct', '직접'], ['other', '그 밖']].map(function (g) { return { k: g[1], n: d.refGroups[g[0]] || 0 }; }).filter(function (g) { return g.n; });
      var langName = { ko: '한국어', en: '영어', zh: '중국어', ja: '일본어' };
      var devName = { mobile: '휴대폰', tablet: '태블릿', desktop: '컴퓨터' };
      var objRows = function (o) { return Object.keys(o || {}).map(function (k) { return { k: k, n: o[k] }; }).sort(function (a, b) { return b.n - a.n; }); };
      var vd = c.verdicts || {};
      var gb = (d.guides && d.guides.byKind) || {};
      var html =
        '<div class="filter">' + [[7, '7일'], [30, '30일'], [90, '90일'], [365, '1년']].map(function (x) {
          return '<button type="button" data-days="' + x[0] + '" class="' + (x[0] === d.days ? 'on' : '') + '">' + x[1] + '</button>';
        }).join('') + '<span class="muted small kperiod">' + d.from.slice(5).replace('-', '.') + ' ~ ' + d.to.slice(5).replace('-', '.') + ' · 앞 기간과 비교</span></div>' +
        '<div class="kgrid">' +
        card('방문자', num(n.uv), delta(n.uv, p.uv), '날마다 다른 방문자를 더한 수') +
        card('페이지뷰', num(n.pv), delta(n.pv, p.pv), '방문자당 ' + (n.uv ? (Math.round((n.pv / n.uv) * 10) / 10) : '–') + '쪽') +
        card('글 완독률', pct(n.postRead, n.postPv), '', '끝까지 읽은 ' + num(n.postRead) + '번 / 글 조회 ' + num(n.postPv) + '번') +
        card('정보 글 조회', num(n.guidePv), '', '지원금·생활꿀팁·서식') +
        card('공식 창구 이동', num(n.out), delta(n.out, p.out), '정보 글 조회 대비 ' + pct(n.out, n.guidePv)) +
        card('서식 내려받기', num(n.dl), delta(n.dl, p.dl), '') +
        card('계산기 사용', num(n.tool || 0), delta(n.tool || 0, p.tool || 0), '혜택 찾기·계산기 결과를 본 횟수') +
        card('공유·저장', num((n.share || 0) + (n.save || 0)), '', '공유 ' + num(n.share || 0) + ' · 저장 ' + num(n.save || 0) + ' · 달력 ' + num(n.ics || 0)) +
        card('구매 링크 클릭', num(n.clicks), delta(n.clicks, p.clicks), '리뷰 조회 대비 ' + pct(n.clicks, n.reviewPv)) +
        card('사이트 안 검색', num(n.search), delta(n.search, p.search), '') +
        card('준비물 체크 사용', num(n.list), delta(n.list, p.list), '인쇄 ' + num(n.print) + '번') +
        '</div>' +
        '<section class="card"><div class="card-hd"><b>날짜별 추이</b></div>' + chart(d.series) + '</section>' +
        '<div class="kcols">' +
        '<section class="card"><div class="card-hd"><b>어디서 들어왔나</b><span class="muted small">밖에서 들어온 ' + num(n.visit) + '번</span></div>' + bars(groups) +
        '<h3 class="h3">자세히</h3>' + bars(d.refs, srcName) + '</section>' +
        '<section class="card"><div class="card-hd"><b>검색어</b></div><h3 class="h3">검색엔진에서 넘어온 낱말</h3>' + bars(d.keywords) +
        '<p class="hint">검색엔진이 알려 줄 때만 잡혀요. 구글은 대부분 알려 주지 않아서, 전체 검색어는 네이버 서치어드바이저와 구글 서치 콘솔에서 봐 주세요.</p>' +
        '<h3 class="h3">사이트 안에서 찾은 낱말</h3>' + bars(d.searches) + '</section>' +
        '</div>' +
        '<section class="card"><div class="card-hd"><b>많이 본 정보 글</b><span class="muted small">공개 ' + num(gb.benefit) + '·' + num(gb.life) + '·' + num(gb.form) + '편 (지원금·꿀팁·서식)</span></div>' +
        (d.topGuides && d.topGuides.length ? '<table class="tbl"><thead><tr><th>글</th><th>조회</th><th>공식 창구</th><th>내려받기</th><th>함께 볼 글</th></tr></thead><tbody>' + d.topGuides.map(function (x) {
          return '<tr><td>' + (x.id ? '<a href="#/guide/' + x.id + '">' + esc(x.title) + '</a>' : esc(x.title)) + '</td><td>' + num(x.pv) + '</td><td>' + num(x.out) + '</td><td>' + num(x.dl) + '</td><td>' + num(x.rel || 0) + '</td></tr>';
        }).join('') + '</tbody></table>' : '<p class="muted small">아직 숫자가 없어요.</p>') +
        (function () {
          var R = (d.guides && d.guides.rates) || {};
          var row = function (name, r, key, what) { r = r || { pv: 0 }; return '<tr><td>' + name + '</td><td>' + what + '</td><td>' + num(r.pv) + '</td><td>' + num(r[key] || 0) + '</td><td><b>' + pct(r[key] || 0, r.pv) + '</b></td></tr>'; };
          return '<h3 class="h3">글 종류별로 보는 숫자</h3><table class="tbl"><thead><tr><th>종류</th><th>보는 것</th><th>조회</th><th>횟수</th><th>비율</th></tr></thead><tbody>' +
            row('지원금', R.benefits, 'out', '공식 창구 이동') + row('생활꿀팁', R.life, 'rel', '함께 볼 글 이동') + row('서식', R.forms, 'dl', '내려받기') + '</tbody></table>';
        })() +
        '<div class="kcols"><div><h3 class="h3">많이 누른 공식 링크</h3>' + bars(d.outLinks || [], function (k) { return k.replace(/^https?:\/\//, '').slice(0, 48); }) + '</div>' +
        '<div><h3 class="h3">많이 받은 파일</h3>' + bars(d.downloads || [], function (k) { return k.replace(/^\/files\//, ''); }) + '</div></div>' +
        ((d.guides && (d.guides.due || d.guides.reports)) ? '<p class="hint"><a href="#/guides">다시 확인할 글 ' + num(d.guides.due) + '편 · 새 제보 ' + num(d.guides.reports) + '건 →</a></p>' : '') +
        '</section>' +
        '<section class="card"><div class="card-hd"><b>많이 본 리뷰·일기</b></div>' +
        (d.topPosts.length ? '<table class="tbl"><thead><tr><th>글</th><th>조회</th><th>완독</th><th>링크 클릭</th></tr></thead><tbody>' + d.topPosts.map(function (x) {
          return '<tr><td><a href="#/edit/' + x.id + '">' + esc(x.title) + '</a></td><td>' + num(x.pv) + '</td><td>' + pct(x.read, x.pv) + '</td><td>' + (x.type === 'review' ? num(x.clicks) : '–') + '</td></tr>';
        }).join('') + '</tbody></table>' : '<p class="muted small">아직 숫자가 없어요.</p>') +
        (d.otherPages.length ? '<h3 class="h3">그 밖의 화면</h3>' + bars(d.otherPages) : '') + '</section>' +
        '<div class="kcols">' +
        '<section class="card"><div class="card-hd"><b>언어별 조회</b></div>' + bars(objRows(d.langs), function (k) { return langName[k] || k; }) +
        '<h3 class="h3">기기</h3>' + bars(objRows(d.devices), function (k) { return devName[k] || k; }) + '</section>' +
        '<section class="card"><div class="card-hd"><b>검색 로봇·AI 로봇 방문</b></div>' + bars(d.bots) +
        '<p class="hint">검색엔진과 AI 답변 엔진이 글을 읽으러 온 횟수예요. 새 글을 올린 뒤 늘어나면 잘 읽히고 있는 거예요.</p></section>' +
        '</div>' +
        '<section class="card"><div class="card-hd"><b>구매 링크</b></div>' + bars((d.products || []).map(function (x) { return { k: x.name, n: x.n }; })) +
        '<p class="hint">주문과 수익은 쿠팡 파트너스 리포트에서 확인해요. 여기서는 링크를 누른 횟수만 세요.</p></section>' +
        '<section class="card"><div class="card-hd"><b>콘텐츠 현황</b></div><ul class="kv">' +
        '<li><span>공개한 글</span><b>' + num(c.published) + '편 <small>(리뷰 ' + num(c.reviews) + ' · 일기 ' + num(c.diaries) + ' · 목록 ' + num(c.lists) + ')</small></b></li>' +
        '<li><span>이 기간에 새로 공개</span><b>' + num(c.newPosts) + '편</b></li>' +
        '<li><span>이 기간에 다시 쓴 후기</span><b>' + num(c.followups) + '개</b></li>' +
        '<li><span>판정</span><b>다시 산다 ' + num(vd.buy) + ' · 고민 중 ' + num(vd.maybe) + ' · 안 산다 ' + num(vd.no) + '</b></li>' +
        '<li><span>번역된 글</span><b>영어 ' + num(c.translated.en) + ' · 중국어 ' + num(c.translated.zh) + ' · 일본어 ' + num(c.translated.ja) + ' <small>/ ' + num(c.published) + '편</small></b></li>' +
        '<li><span>구매 링크</span><b>' + num(c.links.total) + '개 <small>(안 열림 ' + num(c.links.broken) + ' · 30일 넘게 확인 안 함 ' + num(c.links.stale) + ')</small></b></li>' +
        '</ul></section>' +
        '<p class="muted small">쿠키 없이 날짜별 합계만 세요. 자바스크립트를 끈 방문과 광고 차단기를 쓰는 방문은 빠질 수 있어요. 관리하는 기기의 방문을 빼려면 설정에서 \'이 기기는 세지 않기\'를 켜 주세요.</p>';
      v = shell('more', 'KPI', html, { back: '#/more', wide: true });
      v.addEventListener('click', function (e) {
        var b = e.target.closest('[data-days]');
        if (b) viewKpi(Number(b.getAttribute('data-days')));
      });
    }).catch(function (e) { v.innerHTML = '<p class="err pad">' + esc(e.message) + '</p>'; });
  }

  // ───────── 번역 상태 ─────────
  function viewTranslations() {
    var v = shell('more', '번역', '<p class="muted pad">불러오는 중…</p>', { back: '#/more' });
    api('GET', 'translations').then(function (d) {
      var mark = { ok: ['st-published', '완료'], stale: ['st-scheduled', '고친 뒤 번역 안 함'], none: ['st-draft', '없음'] };
      var row = function (kind, x) {
        return '<li class="card"><b>' + esc(x.title) + '</b><div class="pmeta">' + ['en', 'zh', 'ja'].map(function (l) {
          return '<span class="b ' + mark[x.langs[l]][0] + '">' + LANG_NAMES[l] + ' ' + mark[x.langs[l]][1] + '</span>';
        }).join('') + '</div><div class="row-btns left"><button type="button" class="btn btn-sm btn-line" data-act="one" data-kind="' + kind + '" data-id="' + x.id + '">번역하기</button></div></li>';
      };
      var todo = [];
      d.posts.forEach(function (x) { if (['en', 'zh', 'ja'].some(function (l) { return x.langs[l] !== 'ok'; })) todo.push(['post', x.id]); });
      d.lists.forEach(function (x) { if (['en', 'zh', 'ja'].some(function (l) { return x.langs[l] !== 'ok'; })) todo.push(['list', x.id]); });
      var html = '<p class="lead">공개한 글과 준비물 목록은 영어·중국어·일본어로 자동 번역돼요. 번역된 글은 /en, /zh, /ja 주소에서 볼 수 있고, 글머리에 기계 번역이라고 표시돼요.</p>' +
        (d.ready ? '' : '<p class="warn">번역 기능(Workers AI)이 연결돼 있지 않아요. Cloudflare → pickymom → Settings → Bindings 에 Workers AI(변수 이름 AI)가 있는지 확인해 주세요.</p>') +
        (todo.length && d.ready ? '<button type="button" class="btn btn-c btn-full" data-act="all">빠진 번역 모두 만들기 (' + todo.length + '건)</button>' : '') +
        (d.posts.length ? '<h2 class="h2">글</h2><ul class="cards">' + d.posts.map(function (x) { return row('post', x); }).join('') + '</ul>' : '<div class="empty">아직 공개한 글이 없어요.</div>') +
        (d.lists.length ? '<h2 class="h2">준비물 목록</h2><ul class="cards">' + d.lists.map(function (x) { return row('list', x); }).join('') + '</ul>' : '');
      v = shell('more', '번역', html, { back: '#/more' });
      v.addEventListener('click', function (e) {
        var b = e.target.closest('[data-act]');
        if (!b) return;
        if (b.getAttribute('data-act') === 'one') translateAll(b.getAttribute('data-kind'), Number(b.getAttribute('data-id')), { done: viewTranslations });
        if (b.getAttribute('data-act') === 'all') {
          var i = 0;
          var run = function () {
            if (i >= todo.length) { viewTranslations(); return; }
            var t = todo[i++];
            translateAll(t[0], t[1], { done: run });
          };
          run();
        }
      });
    }).catch(function (e) { v.innerHTML = '<p class="err pad">' + esc(e.message) + '</p>'; });
  }

  function viewSettings() {
    var v = shell('more', '설정과 도움말', '<p class="muted pad">불러오는 중…</p>', { back: '#/more' });
    api('GET', 'status').then(function (s) {
      var noself = store.get('pm-noself') === '1';
      var hideKpi = store.get('pm-hide-kpi') === '1';
      var html =
        '<section class="card"><div class="card-hd"><b>연결 상태</b></div>' +
        '<ul class="kv"><li><span>데이터베이스(D1)</span><b class="okc">연결됨</b></li>' +
        '<li><span>사진 저장</span><b>' + (s.images === 'r2' ? 'R2 버킷' : 'D1 (R2 연결 안 함)') + '</b></li>' +
        '<li><span>자동 번역(Workers AI)</span><b' + (s.translate ? ' class="okc">연결됨' : '>연결 안 됨') + '</b></li>' +
        '<li><span>네이버 알림(IndexNow)</span><b>' + (s.indexnow ? (s.indexnow.status >= 200 && s.indexnow.status < 300 ? '마지막 알림 성공' : '마지막 알림 실패' + pingBy(s.indexnow)) : '아직 보낸 적 없음') + '</b></li>' +
        '<li><span>글</span><b>' + s.counts.posts + '편</b></li><li><span>제품 카드</span><b>' + s.counts.products + '개</b></li><li><span>사진</span><b>' + s.counts.images + '장</b></li></ul></section>' +
        '<section class="card"><div class="card-hd"><b>이 기기</b></div>' +
        '<label class="ck"><input type="checkbox" data-pref="pm-noself"' + (noself ? ' checked' : '') + '> 이 기기의 방문과 링크 클릭은 세지 않기</label>' +
        '<label class="ck"><input type="checkbox" data-pref="pm-hide-kpi"' + (hideKpi ? ' checked' : '') + "> 이 기기에서는 '더 보기'의 KPI 메뉴 숨기기</label>" +
        '<p class="hint">글 쓰는 사람이 숫자에 신경 쓰지 않게 하려면, 글 쓰는 휴대폰에서 KPI 메뉴를 숨겨 두세요.</p></section>' +
        '<section class="card"><div class="card-hd"><b>예시 글</b></div><p class="small">화면이 어떻게 보이는지 확인할 수 있게 초안 상태의 예시 글(리뷰 2편, 일기 1편, 출산 준비물 목록)을 넣어요. 공개되지 않고, 필요 없으면 지우면 돼요.</p><button type="button" class="btn btn-sm btn-line" data-act="samples">예시 글 넣기</button></section>' +
        '<section class="card"><div class="card-hd"><b>백업</b></div><p class="small">한 달에 한 번 내려받아 보관해 주세요. 글, 제품 카드, 후기, 목록이 들어 있어요. 사진 원본은 휴대폰 사진첩에 있어요.</p><button type="button" class="btn btn-sm btn-line" data-act="backup">백업 내려받기</button></section>' +
        '<section class="card help-card"><div class="card-hd"><b>쓰는 법</b></div>' +
        '<ul><li><b>판정</b>: 다시 산다 · 고민 중 · 안 산다. 구매 링크는 \'다시 산다\'이면서 한 달 넘게 써 본 물건에만 달 수 있어요.</li>' +
        '<li><b>써 본 기간</b>: 산 지 한 달이 안 됐으면 첫인상. 산 날을 넣으면 알맞은 기간을 알려 줘요.</li>' +
        '<li><b>깐깐 체크</b>: ○ 좋음, △ 보통, ✕ 아쉬움과 한 줄 이유. 시험한 것처럼 쓰지 않아요.</li>' +
        '<li><b>다시 쓰는 후기</b>: 산 날에서 한 달, 여섯 달이 되면 \'다시 쓰기\' 탭에 나타나요. 세 줄이면 충분해요.</li>' +
        '<li><b>본문</b>: ## 소제목, **굵게**, 줄 앞에 - 를 쓰면 목록. 빈 줄로 문단을 나눠요.</li>' +
        '<li><b>사진</b>: 올리면 휴대폰에서 크기를 줄이고 촬영 위치 정보를 지운 뒤 저장돼요.</li></ul></section>';
      v = shell('more', '설정과 도움말', html, { back: '#/more' });
      v.addEventListener('change', function (e) {
        var t = e.target;
        if (t.hasAttribute('data-pref')) {
          if (t.checked) store.set(t.getAttribute('data-pref'), '1'); else store.del(t.getAttribute('data-pref'));
          toast('바꿨어요.');
        }
      });
      v.addEventListener('click', function (e) {
        var b = e.target.closest('[data-act]');
        if (!b) return;
        if (b.getAttribute('data-act') === 'samples') {
          if (!confirm('초안 상태의 예시 글을 넣을까요?')) return;
          api('POST', 'samples').then(function () { toast('예시 글을 넣었어요. 글 탭에서 확인해 보세요.'); }).catch(function (er) { toast(er.message, 'err'); });
        }
        if (b.getAttribute('data-act') === 'backup') {
          api('GET', 'backup', undefined, { raw: true }).then(function (res) {
            if (!res.ok) throw new Error('백업을 만들지 못했어요.');
            return res.blob();
          }).then(function (blob) {
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'pickymom-backup-' + today() + '.json';
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
          }).catch(function (er) { toast(er.message, 'err'); });
        }
      });
    }).catch(function (e) { v.innerHTML = '<p class="err pad">' + esc(e.message) + '</p>'; });
  }

  // ───────── 정보 글 (지원금·생활꿀팁·서식) ─────────
  var GK = { benefit: '지원금·지원사업', life: '생활꿀팁', form: '양식·서식' };
  var GS = { birth: '임신·출산·육아', school: '입학·학교생활', home: '이사·주거·집 관리', money: '생활비·살림', care: '건강·부모님 돌봄', work: '일·휴직·재취업', trip: '여행·나들이' };
  var FT = { all: '누구나', preg: '임신', baby: '0~2세', kid: '3~6세', elem: '초등', teen: '중고등', univ: '대학생', rent: '월세·전세', move: '이사', dual: '맞벌이·직장', jobless: '구직·쉬는 중', multi: '다자녀', single: '한부모', parents: '부모님 65+', disab: '장애', multicul: '다문화', lowinc: '저소득·소득 감소', youth: '청년' };
  var GPATH = { benefit: '/benefits/', life: '/life/', form: '/forms/' };
  var guideFilter = 'all';
  function gDue(g, t) { return (g.next_check && g.next_check <= t) || (g.deadline && g.deadline < t); }
  function viewGuides() {
    var v = shell('guides', '정보 글', '<p class="muted pad">불러오는 중…</p>');
    api('GET', 'guides').then(function (d) {
      var t = d.today;
      var due = d.guides.filter(function (g) { return g.status === 'published' && gDue(g, t); });
      shell.gdue = due.length + (d.reports || 0);
      var counts = { all: d.guides.length, benefit: 0, life: 0, form: 0, due: due.length, hidden: 0 };
      d.guides.forEach(function (g) { counts[g.kind]++; if (g.status === 'hidden') counts.hidden++; });
      var list = d.guides.filter(function (g) {
        if (guideFilter === 'all') return true;
        if (guideFilter === 'due') return g.status === 'published' && gDue(g, t);
        if (guideFilter === 'hidden') return g.status === 'hidden';
        return g.kind === guideFilter;
      });
      var html =
        '<div class="new-btns"><a class="btn btn-c" href="#/guide/new">＋ 정보 글 쓰기</a><a class="btn btn-line" href="#/reports">제보함' + (d.reports ? ' <b class="cnt">' + d.reports + '</b>' : '') + '</a></div>' +
        (due.length ? '<a class="banner" href="#" data-act="gf" data-v="due">다시 확인할 때가 된 글이 <b>' + due.length + '편</b> 있어요 →</a>' : '') +
        '<div class="filter">' + [['all', '전체'], ['benefit', '지원금'], ['life', '생활꿀팁'], ['form', '서식'], ['due', '다시 확인'], ['hidden', '숨김']].map(function (f) {
          return '<button type="button" data-act="gf" data-v="' + f[0] + '" class="' + (guideFilter === f[0] ? 'on' : '') + '">' + f[1] + ' ' + counts[f[0]] + '</button>';
        }).join('') + '</div>' +
        (list.length ? '<ul class="plist">' + list.map(function (g) {
          var flags = [];
          if (g.status === 'hidden') flags.push('<span class="b st-draft">숨김</span>');
          if (g.deadline && g.deadline < t) flags.push('<span class="b b-warn">마감 지남</span>');
          else if (g.next_check && g.next_check <= t) flags.push('<span class="b b-warn">확인일 지남</span>');
          return '<li><a href="#/guide/' + g.id + '">' +
            '<span class="pthumb">' + (g.photo ? '<img src="/photos/' + esc(g.photo) + '-s.webp" alt="" loading="lazy">' : '') + '</span>' +
            '<span class="ptx"><b>' + esc(g.title) + '</b>' +
            '<span class="pmeta"><span class="b gk-' + g.kind + '">' + esc(GK[g.kind]) + '</span>' + flags.join('') +
            '<span class="muted small">' + esc(fmtDay(g.checked_at)) + ' 확인' + (g.files && g.files.length ? ' · 파일 ' + g.files.length : '') + '</span></span></span></a></li>';
        }).join('') + '</ul>' : '<div class="empty">이 조건의 글이 없어요.</div>');
      v = shell('guides', '정보 글', html);
      v.addEventListener('click', function (e) {
        var b = e.target.closest('[data-act="gf"]');
        if (b) { e.preventDefault(); guideFilter = b.getAttribute('data-v'); viewGuides(); }
      });
    }).catch(function (e) { v.innerHTML = '<p class="err pad">' + esc(e.message) + '</p>'; });
  }

  var GE = null;
  var PHOTOS = null;
  function linesOf(arr, f) { return (arr || []).map(f).join('\n'); }
  function parseLines(text, keys) {
    return String(text || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
      var parts = l.split('|').map(function (x) { return x.trim(); });
      var o = {}; keys.forEach(function (k, i) { o[k] = parts[i] || ''; }); return o;
    });
  }
  function viewGuideEdit(id) {
    shell('guides', '정보 글', '<p class="muted pad">불러오는 중…</p>', { back: '#/guides', noTabs: true });
    var load = id === 'new'
      ? api('GET', 'guides').then(function (d) { return { guide: { id: 0, tags: '', income: 0, region: '', topic: '', kind: 'benefit', slug: '', title: '', lead: '', scope: '', body: '## 이 순서대로 확인합니다\n\n1. \n\n2. \n\n## 한눈에 보는 체크표\n\n| 항목 | 확인할 것 |\n|---|---|\n|  |  |\n\n## 자주 묻는 질문\n\n### 질문\n\n답', description: '', photo: '', situations: '', keywords: '', deadline: '', checked_at: today(), next_check: '', cta: null, links: [], related: [], files: [], status: 'published' }, all: d.guides }; })
      : api('GET', 'guides/' + id);
    Promise.all([load, PHOTOS ? Promise.resolve({ photos: PHOTOS }) : api('GET', 'photos')]).then(function (r) {
      PHOTOS = r[1].photos;
      var g = r[0].guide;
      g.sits = g.sits || String(g.situations || '').split(/\s+/).filter(Boolean);
      g.tagList = g.tagList || String(g.tags || '').split(/\s+/).filter(Boolean);
      GE = { g: g, all: r[0].all || [], dirty: false, pick: false,
        linksText: linesOf(g.links, function (l) { return l.label + ' | ' + l.url; }),
        filesText: linesOf(g.files, function (f) { return [f.label, f.href, f.name, f.type, f.desc || ''].join(' | ').replace(/ \| $/, ''); }),
        log: r[0].log || [] };
      renderGuideEdit();
    }).catch(function (e) { toast(e.message, 'err'); location.hash = '#/guides'; });
  }
  function renderGuideEdit(keep) {
    var g = GE.g;
    var cta = g.cta || { head: '지금 할 일', text: '', label: '', url: '' };
    var t = today();
    var photo = g.photo ? PHOTOS.filter(function (p) { return p.id === g.photo; })[0] : null;
    var html =
      (g.id && gDue(g, t) ? '<div class="card warn-card"><b>다시 확인할 때가 됐어요.</b><p class="small">공식 원문을 열어 금액·대상·기간이 그대로인지 보세요. 그대로면 아래 \'원문 그대로 맞음\'을 누르면 확인일만 오늘로 바뀌어요.</p><button type="button" class="btn btn-line btn-sm" data-act="gcheck">원문 그대로 맞음</button></div>' : '') +
      '<div class="fl">종류' + seg('data-gf="kind"', [['benefit', '지원금·지원사업'], ['life', '생활꿀팁'], ['form', '양식·서식']], g.kind) + '</div>' +
      '<label class="fl">제목<input data-gf="title" value="' + esc(g.title) + '" maxlength="120" placeholder="독자가 묻는 말로. 예: 부모급여, 누가 얼마를 받나요?"></label>' +
      '<label class="fl">주소 영문<input data-gf="slug" value="' + esc(g.slug) + '" maxlength="60" autocapitalize="off" placeholder="예: parent-pay"><span class="hint">' + esc(GPATH[g.kind]) + esc(g.slug || '주소') + '</span></label>' +
      '<label class="fl">첫 문단<textarea data-gf="lead" rows="3" maxlength="600" placeholder="누가, 지금 무엇을 하면 되는지 두세 문장으로">' + esc(g.lead) + '</textarea></label>' +
      '<label class="fl">범위 한 줄 (선택)<input data-gf="scope" value="' + esc(g.scope) + '" maxlength="120" placeholder="예: 전국 공통 / 2026년 기준"></label>' +
      '<div class="fl">상황<div class="ckrow">' + Object.keys(GS).map(function (k) { return '<label class="ck"><input type="checkbox" data-gsit="' + k + '"' + (g.sits.indexOf(k) >= 0 ? ' checked' : '') + '> ' + GS[k] + '</label>'; }).join('') + '</div></div>' +
      '<div class="fl">우리 집 혜택 찾기에 보일 대상<div class="ckrow">' + Object.keys(FT).map(function (k) { return '<label class="ck"><input type="checkbox" data-gtag="' + k + '"' + (g.tagList.indexOf(k) >= 0 ? ' checked' : '') + '> ' + FT[k] + '</label>'; }).join('') + '</div></div>' +
      '<div class="two"><label class="fl">소득 기준 (기준중위소득 %, 없으면 0)<input type="number" data-gf="income" value="' + esc(g.income || 0) + '" min="0" max="300"></label>' +
      '<label class="fl">지역<select data-gf="region">' + [['', '전국'], ['seoul', '서울'], ['gyeonggi', '경기'], ['seoul,gyeonggi', '서울·경기'], ['local', '지자체마다 다름']].map(function (o) { return '<option value="' + o[0] + '"' + ((g.region || '') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label></div>' +
      '<div class="fl">대표 사진<div class="gphoto">' + (photo ? '<img src="/photos/' + esc(photo.id) + '-s.webp" alt=""><span>' + esc(photo.id + ' · ' + photo.title) + '</span>' : '<span class="muted">사진 없음</span>') + '<button type="button" class="btn btn-line btn-sm" data-act="gpick">' + (GE.pick ? '닫기' : '사진 고르기') + '</button></div>' +
      (GE.pick ? '<div class="pgrid">' + PHOTOS.filter(function (p) { return !/^m/.test(p.id); }).map(function (p) { return '<button type="button" data-act="gphoto" data-v="' + p.id + '" class="' + (p.id === g.photo ? 'on' : '') + '" title="' + esc(p.title) + '"><img src="/photos/' + p.id + '-s.webp" alt="" loading="lazy"><span>' + p.id + '</span></button>'; }).join('') + '<button type="button" data-act="gphoto" data-v="" class="none">사진 빼기</button></div>' : '') + '</div>' +
      '<label class="fl">본문<textarea data-gf="body" rows="18" class="mono">' + esc(g.body) + '</textarea><span class="hint">## 소제목 · ### 작은 제목 · 1. 순서 · - 목록 · **굵게** · [이름](https://주소) · 표는 | 항목 | 확인할 것 | 다음 줄에 |---|---|</span></label>' +
      '<h2 class="h2">지금 할 일 (선택)</h2>' +
      '<label class="fl">문장<input data-gc="text" value="' + esc(cta.text) + '" maxlength="300" placeholder="예: 출생신고가 끝났다면 행복출산을 열고 신청할 항목을 표시해 보세요."></label>' +
      '<div class="two"><label class="fl">단추 이름<input data-gc="label" value="' + esc(cta.label) + '" maxlength="40" placeholder="예: 행복출산 신청 열기"></label><label class="fl">공식 주소<input data-gc="url" value="' + esc(cta.url) + '" maxlength="500" placeholder="https://"></label></div>' +
      '<label class="fl">공식 안내 링크<textarea data-gx="links" rows="3" placeholder="한 줄에 하나: 이름 | https://주소">' + esc(GE.linksText) + '</textarea><span class="hint">기관 누리집 주소만 넣어 주세요. 단축 주소는 쓰지 않아요.</span></label>' +
      '<label class="fl">내려받기 파일 (서식)<textarea data-gx="files" rows="2" placeholder="단추 이름 | /files/파일이름.xlsx | 받을 때 이름.xlsx | 엑셀 | 쓰임 한 줄">' + esc(GE.filesText) + '</textarea><span class="hint">한 줄에 파일 하나. 새 파일은 GitHub 저장소의 public/files 폴더에 올린 뒤 주소를 적어요. 형식: PDF, 엑셀, 워드, 한글. 마지막 칸에 \'출생일을 넣으면 60일째가 계산돼요\'처럼 쓰임을 적어 두면 단추 아래에 보여요.</span></label>' +
      '<label class="fl">함께 볼 글 (번호를 띄어 쓰기로)<input data-gf="related" value="' + esc((g.related || []).join(' ')) + '" placeholder="예: S03 F08 S05"></label>' +
      '<details class="more"><summary>글 번호 보기</summary><ul class="codes">' + GE.all.map(function (x) { return '<li><b>' + esc(x.code) + '</b> ' + esc(x.title) + '</li>'; }).join('') + '</ul></details>' +
      '<label class="fl">검색 설명<input data-gf="description" value="' + esc(g.description) + '" maxlength="200" placeholder="비워 두면 첫 문단을 써요"></label>' +
      '<label class="fl">검색 키워드 (쉼표)<input data-gf="keywords" value="' + esc(g.keywords) + '" maxlength="200" placeholder="예: 부모급여, 부모급여 신청 기간"></label>' +
      '<div class="two"><label class="fl">공식 자료 확인일<input type="date" data-gf="checked_at" value="' + esc(g.checked_at) + '"></label><label class="fl">다음 확인일<input type="date" data-gf="next_check" value="' + esc(g.next_check) + '"><span class="hint">비워 두면 지원금 한 달, 서식 석 달, 꿀팁 여섯 달 뒤</span></label></div>' +
      '<label class="fl">신청 마감일 (있으면)<input type="date" data-gf="deadline" value="' + esc(g.deadline) + '"><span class="hint">첫 화면 \'지금 챙길 것\'에 남은 날과 함께 보여요.</span></label>' +
      '<div class="fl">공개' + seg('data-gf="status"', [['published', '공개'], ['hidden', '숨김']], g.status) + '</div>' +
      (g.id ? '<h2 class="h2">바꾼 기록</h2>' + (GE.log.length ? '<ul class="glog">' + GE.log.map(function (l) {
        var diff = l.before ? Math.round((l.after - l.before) / l.before * 100) : null;
        return '<li><b>' + esc(fmtDay(l.day)) + '</b> ' + esc(l.what) + ' 바꿈<span class="muted small">조회 ' + l.before + ' → ' + l.after + (l.full ? '' : ' (집계 중)') + (l.full && diff !== null ? ' · ' + (diff >= 0 ? '+' : '') + diff + '%' : '') + '</span></li>';
      }).join('') + '</ul><p class="hint">바꾸기 전 7일과 바꾼 날부터 7일의 조회예요. 조회가 늘었는데 공식 창구 이동이나 내려받기가 그대로면 단추 이름과 위치부터 다시 봐요.</p>' : '<p class="hint">제목, 검색 설명, 신청 단추·파일 단추 이름을 바꾸면 날짜가 남고, 전후 7일 조회를 비교해 보여 줘요.</p>') : '') +
      (g.id ? '<div class="danger-zone"><button type="button" class="linkbtn danger" data-act="gdel">이 글 지우기</button></div>' : '') +
      '<div class="bar"><a class="btn btn-line" href="' + (g.id && g.status === 'published' ? GPATH[g.kind] + esc(g.slug) : '#') + '" target="_blank" rel="noopener"' + (g.id && g.status === 'published' ? '' : ' aria-disabled="true"') + '>공개 화면</a>' +
      (g.id ? '<button type="button" class="btn btn-line" data-act="gcheck">오늘 확인함</button>' : '<span></span>') +
      '<button type="button" class="btn btn-c" data-act="gsave">저장</button></div>';
    var v = shell('guides', g.id ? '정보 글 고치기' : '새 정보 글', html, { back: '#/guides', noTabs: true, keepScroll: keep ? window.scrollY : 0 });
    v.querySelectorAll('textarea').forEach(grow);
    v.addEventListener('input', function (e) {
      var tg = e.target;
      if (tg.tagName === 'TEXTAREA') grow(tg);
      if (tg.hasAttribute('data-gf')) g[tg.getAttribute('data-gf')] = tg.value;
      if (tg.hasAttribute('data-gc')) { g.cta = g.cta || { head: '지금 할 일', text: '', label: '', url: '' }; g.cta[tg.getAttribute('data-gc')] = tg.value; }
      if (tg.getAttribute('data-gx') === 'links') GE.linksText = tg.value;
      if (tg.getAttribute('data-gx') === 'files') GE.filesText = tg.value;
      if (tg.hasAttribute('data-gsit')) {
        var k = tg.getAttribute('data-gsit');
        g.sits = g.sits.filter(function (x) { return x !== k; });
        if (tg.checked) g.sits.push(k);
      }
      GE.dirty = true;
    });
    v.addEventListener('change', function (e) {
      var tg = e.target;
      if (tg.hasAttribute('data-gsit')) {
        var k = tg.getAttribute('data-gsit');
        g.sits = g.sits.filter(function (x) { return x !== k; });
        if (tg.checked) g.sits.push(k);
        GE.dirty = true;
      }
      if (tg.hasAttribute('data-gtag')) {
        var t2 = tg.getAttribute('data-gtag');
        g.tagList = g.tagList.filter(function (x) { return x !== t2; });
        if (tg.checked) g.tagList.push(t2);
        GE.dirty = true;
      }
      if (tg.tagName === 'SELECT' && tg.hasAttribute('data-gf')) { g[tg.getAttribute('data-gf')] = tg.value; GE.dirty = true; }
    });
    v.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b) return;
      var act = b.getAttribute('data-act');
      if (act === 'set' && b.hasAttribute('data-gf')) { g[b.getAttribute('data-gf')] = b.getAttribute('data-v'); GE.dirty = true; renderGuideEdit(true); return; }
      if (act === 'gpick') { GE.pick = !GE.pick; renderGuideEdit(true); return; }
      if (act === 'gphoto') { g.photo = b.getAttribute('data-v'); GE.pick = false; GE.dirty = true; renderGuideEdit(true); return; }
      if (act === 'gcheck') {
        if (GE.dirty) { toast('먼저 저장해 주세요.', 'err'); return; }
        api('POST', 'guides/' + g.id + '/checked').then(function (r) { g.checked_at = r.checked_at; g.next_check = ''; toast('확인일을 오늘로 바꿨어요.'); viewGuideEdit(String(g.id)); }).catch(function (er) { toast(er.message, 'err'); });
        return;
      }
      if (act === 'gsave') {
        var body = {
          id: g.id, kind: g.kind, slug: g.slug, title: g.title, lead: g.lead, scope: g.scope, body: g.body, description: g.description,
          photo: g.photo, situations: g.sits.join(' '), keywords: g.keywords, deadline: g.deadline, checked_at: g.checked_at, next_check: g.next_check,
          cta: g.cta, links: parseLines(GE.linksText, ['label', 'url']), files: parseLines(GE.filesText, ['label', 'href', 'name', 'type', 'desc']),
          related: Array.isArray(g.related) ? g.related.join(' ') : g.related, status: g.status,
          tags: g.tagList.join(' '), income: g.income, region: g.region, topic: g.topic,
        };
        var bar = document.querySelector('.bar'); bar.classList.add('busy');
        api('POST', 'guides', body).then(function (r) {
          GE.dirty = false; toast('저장했어요.');
          if (!g.id) { history.replaceState(null, '', '#/guide/' + r.id); lastHash = location.hash; }
          viewGuideEdit(String(r.id));
        }).catch(function (er) { bar.classList.remove('busy'); toast(er.message, 'err'); });
        return;
      }
      if (act === 'gdel') {
        if (!confirm('이 글을 지울까요? 되돌릴 수 없어요. 잠시 내리려면 \'숨김\'을 고르세요.')) return;
        api('DELETE', 'guides/' + g.id).then(function () { GE.dirty = false; toast('글을 지웠어요.'); location.hash = '#/guides'; }).catch(function (er) { toast(er.message, 'err'); });
      }
    });
  }

  function viewReports() {
    var v = shell('guides', '제보함', '<p class="muted pad">불러오는 중…</p>', { back: '#/guides' });
    api('GET', 'reports').then(function (d) {
      var html = '<p class="lead">독자가 \'틀린 곳 알려 주기\'로 보낸 내용이에요. 공식 원문으로 확인한 뒤 글을 고치고 \'처리함\'을 눌러 주세요.</p>' +
        (d.reports.length ? '<ul class="cards">' + d.reports.map(function (r) {
          return '<li class="card"><div class="pmeta"><span class="b ' + (r.status === 'new' ? 'b-warn' : 'st-published') + '">' + (r.status === 'new' ? '새 제보' : '처리함') + '</span><span class="muted small">' + esc(fmtDateTime(r.created_at)) + '</span></div>' +
            '<p><a href="' + esc(r.path) + '" target="_blank" rel="noopener"><b>' + esc(r.title || r.path) + '</b> ↗</a></p>' +
            '<p class="msg">' + esc(r.message) + '</p>' +
            (r.contact ? '<p class="small">답장: <a href="mailto:' + esc(r.contact) + '">' + esc(r.contact) + '</a></p>' : '') +
            '<div class="row-btns left">' + (r.status === 'new' ? '<button type="button" class="btn btn-sm btn-line" data-act="rdone" data-id="' + r.id + '">처리함</button>' : '<button type="button" class="btn btn-sm btn-ghost" data-act="rnew" data-id="' + r.id + '">다시 열기</button>') +
            '<button type="button" class="btn btn-sm btn-ghost" data-act="rdel" data-id="' + r.id + '">지우기</button></div></li>';
        }).join('') + '</ul>' : '<div class="empty">아직 받은 제보가 없어요.</div>') +
        '<p class="muted small">이메일은 처리한 지 석 달이 지나면 저절로 지워져요.</p>';
      v = shell('guides', '제보함', html, { back: '#/guides' });
      v.addEventListener('click', function (e) {
        var b = e.target.closest('[data-act]');
        if (!b) return;
        var id = b.getAttribute('data-id');
        var act = b.getAttribute('data-act');
        if (act === 'rdone' || act === 'rnew') api('POST', 'reports/' + id, { status: act === 'rdone' ? 'done' : 'new' }).then(viewReports).catch(function (er) { toast(er.message, 'err'); });
        if (act === 'rdel' && confirm('이 제보를 지울까요?')) api('DELETE', 'reports/' + id).then(viewReports).catch(function (er) { toast(er.message, 'err'); });
      });
    }).catch(function (e) { v.innerHTML = '<p class="err pad">' + esc(e.message) + '</p>'; });
  }

  // ───────── 협찬·리뷰·제휴 문의함 ─────────
  var inqFilter = 'open';
  function viewInquiries() {
    var v = shell('more', '협찬·제휴 문의함', '<p class="muted pad">불러오는 중…</p>', { back: '#/more' });
    api('GET', 'inquiries').then(function (d) {
      var ST = d.statuses, TY = d.types;
      shell.inq = d.inquiries.filter(function (x) { return x.status === 'new'; }).length;
      var open = function (x) { return x.status === 'new' || x.status === 'reply' || x.status === 'going'; };
      var list = d.inquiries.filter(function (x) { return inqFilter === 'all' ? true : inqFilter === 'open' ? open(x) : !open(x); });
      var rate = d.last30.pv ? Math.round(d.last30.inquiries / d.last30.pv * 1000) / 10 + '%' : '-';
      var html =
        '<p class="lead">문의 화면에서 들어온 제안이에요. 답장은 이메일로 보내고, 진행 상태를 바꿔 두면 한눈에 볼 수 있어요.</p>' +
        '<div class="kgrid k3"><div class="kcard"><span>최근 30일 문의 화면 조회</span><b>' + d.last30.pv + '</b></div><div class="kcard"><span>최근 30일 문의</span><b>' + d.last30.inquiries + '건</b></div><div class="kcard"><span>조회 대비 문의</span><b>' + rate + '</b></div></div>' +
        '<div class="filter">' + [['open', '진행 중인 문의'], ['closed', '마친 문의'], ['all', '전체']].map(function (f) { return '<button type="button" data-act="if" data-v="' + f[0] + '" class="' + (inqFilter === f[0] ? 'on' : '') + '">' + f[1] + '</button>'; }).join('') + '</div>' +
        (list.length ? '<ul class="cards">' + list.map(function (x) {
          var subject = '[픽키맘] 문의 주셔서 감사합니다 (' + x.no + ')';
          var bodyTxt = x.name + ' 님, 안녕하세요.\n픽키맘입니다. 남겨 주신 ' + (TY[x.type] || '') + ' 문의(' + x.no + ') 잘 받았습니다.\n\n\n\n감사합니다.\n픽키맘 드림';
          var mailto = 'mailto:' + encodeURIComponent(x.email) + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyTxt);
          var rows = [['분야', x.category], ['제품·서비스', x.product], ['제공 조건', x.offer], ['희망 일정', x.timing], ['들어온 곳', x.ref]].filter(function (r) { return r[1]; });
          return '<li class="card inq" data-id="' + x.id + '">' +
            '<div class="pmeta"><span class="b ' + (x.status === 'new' ? 'b-warn' : x.status === 'declined' || x.status === 'done' ? 'st-draft' : 'st-published') + '">' + esc(ST[x.status] || x.status) + '</span><span class="b gk-form">' + esc(TY[x.type] || x.type) + '</span><span class="muted small">' + esc(x.no) + ' · ' + esc(fmtDateTime(x.created_at)) + '</span></div>' +
            '<p class="inq-who"><b>' + esc(x.company) + '</b> · ' + esc(x.name) + '</p>' +
            (rows.length ? '<ul class="kv kv-s">' + rows.map(function (r) { return '<li><span>' + r[0] + '</span><b>' + esc(r[1]) + '</b></li>'; }).join('') + '</ul>' : '') +
            (x.url ? '<p class="small"><a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer nofollow">' + esc(x.url.replace(/^https?:\/\//, '').slice(0, 60)) + ' ↗</a></p>' : '') +
            '<p class="msg">' + esc(x.message) + '</p>' +
            '<p class="small">답장: <a href="' + mailto + '">' + esc(x.email) + '</a>' + (x.phone ? ' · <a href="tel:' + esc(x.phone.replace(/[^\d+]/g, '')) + '">' + esc(x.phone) + '</a>' : '') + '</p>' +
            '<label class="fl">내 메모 (나만 봐요)<textarea data-memo rows="2" maxlength="1000" placeholder="예: 12/20 답장, 1월 둘째 주 제품 도착 예정">' + esc(x.memo || '') + '</textarea></label>' +
            '<div class="seg seg-s">' + Object.keys(ST).map(function (k) { return '<button type="button" data-act="ist" data-v="' + k + '" class="' + (x.status === k ? 'on' : '') + '">' + esc(ST[k]) + '</button>'; }).join('') + '</div>' +
            '<div class="row-btns left"><a class="btn btn-sm" href="' + mailto + '">이메일로 답장</a><button type="button" class="btn btn-sm btn-line" data-act="imemo">메모 저장</button><button type="button" class="btn btn-sm btn-ghost" data-act="idel">지우기</button></div></li>';
        }).join('') + '</ul>' : '<div class="empty">' + (inqFilter === 'open' ? '진행 중인 문의가 없어요.' : '문의가 없어요.') + '</div>') +
        '<p class="muted small">접수하거나 마지막으로 처리한 지 1년이 지난 문의는 저절로 지워져요(개인정보 처리방침). 협찬·광고 글을 쓸 때는 편집 화면의 \'대가 관계\'에서 협찬이나 광고를 꼭 골라 주세요.</p>';
      v = shell('more', '협찬·제휴 문의함', html, { back: '#/more' });
      v.querySelectorAll('textarea').forEach(grow);
      v.addEventListener('click', function (e) {
        var b = e.target.closest('[data-act]');
        if (!b) return;
        var act = b.getAttribute('data-act');
        if (act === 'if') { inqFilter = b.getAttribute('data-v'); viewInquiries(); return; }
        var card = b.closest('.inq'); if (!card) return;
        var id = card.getAttribute('data-id');
        var memo = card.querySelector('[data-memo]').value;
        if (act === 'ist') api('POST', 'inquiries/' + id, { status: b.getAttribute('data-v'), memo: memo }).then(function () { toast('상태를 바꿨어요.'); viewInquiries(); }).catch(function (er) { toast(er.message, 'err'); });
        if (act === 'imemo') api('POST', 'inquiries/' + id, { memo: memo }).then(function () { toast('메모를 저장했어요.'); }).catch(function (er) { toast(er.message, 'err'); });
        if (act === 'idel' && confirm('이 문의를 지울까요? 되돌릴 수 없어요.')) api('DELETE', 'inquiries/' + id).then(viewInquiries).catch(function (er) { toast(er.message, 'err'); });
      });
    }).catch(function (e) { v.innerHTML = '<p class="err pad">' + esc(e.message) + '</p>'; });
  }

  // ───────── 픽키몰 (쿠팡 파트너스 물건) ─────────
  var MALL = null;
  // 검색엔진별 알림 결과: ' · 네이버 안 됨(429)'
  function pingBy(r) {
    var by = r && r.by; if (!by) return r ? '(' + r.status + ')' : '';
    return [['naver', '네이버']].map(function (x) { var n = by[x[0]]; return ' · ' + x[1] + (n >= 200 && n < 300 ? ' 받음' : ' 안 됨(' + (n || '응답 없음') + ')'); }).join('');
  }
  // 쿠팡 파트너스 실적 (API로 하루 한 번 가져온 값)
  function loadCp(post) {
    var box = document.getElementById('cpBox'); if (!box) return;
    var won = function (n) { return Math.round(n || 0).toLocaleString('ko-KR') + '원'; };
    api(post ? 'POST' : 'GET', 'coupang').then(function (d) {
      if (post) toast('새로 불러왔어요.');
      var h = '<section class="card"><div class="card-hd"><b>쿠팡 파트너스 실적 · 최근 30일</b></div>';
      if (!d.keys) h += '<p class="small">Cloudflare에 쿠팡 API 열쇠를 넣으면 클릭, 주문, 수익이 하루 한 번 저절로 들어와요.</p>';
      else {
        var t = { clicks: 0, orders: 0, commission: 0 };
        d.subs.forEach(function (x) { t.clicks += x.clicks; t.orders += x.orders; t.commission += x.commission; });
        h += '<div class="kgrid k3"><div class="kcard"><span>쿠팡 클릭</span><b>' + t.clicks + '</b></div><div class="kcard"><span>주문</span><b>' + t.orders + '건</b></div><div class="kcard"><span>수익(취소 전)</span><b>' + won(t.commission) + '</b></div></div>';
        if (d.subs.length) h += '<ul class="plist">' + d.subs.map(function (x) { return '<li><div class="item"><span class="ptx"><b>' + esc(x.sub || '채널 아이디 없음(기본)') + '</b><span class="pmeta">클릭 ' + x.clicks + ' · 주문 ' + x.orders + '건 · 취소 ' + x.cancels + '건 · 수익 ' + won(x.commission) + '</span></span></div></li>'; }).join('') + '</ul>';
        h += '<p class="small">' + (d.last ? (d.last.ok ? '마지막으로 가져온 때: ' : '못 가져왔어요(' + d.last.status + ' ' + esc(d.last.msg || '') + '): ') + esc(new Date(d.last.at).toLocaleString('ko-KR')) : '아직 가져온 적이 없어요. 잠시 뒤 들어와요') + '. 채널 아이디를 나누지 않으면 룰룰·면면 실적도 함께 들어 있어요. 확정 금액은 쿠팡 파트너스 정산 화면이 기준이에요.</p><button class="btn btn-sm btn-line" type="button" id="cpGo">지금 새로 부르기</button>';
      }
      box.innerHTML = h + '</section>';
      var b = document.getElementById('cpGo'); if (b) b.onclick = function () { b.disabled = true; loadCp(true); };
    }).catch(function (e) { toast(e.message, 'err'); var b = document.getElementById('cpGo'); if (b) b.disabled = false; });
  }
  function viewMall() {
    var v = shell('more', '픽키몰', '<p class="muted pad">불러오는 중…</p>', { back: '#/more' });
    api('GET', 'mall').then(function (d) {
      MALL = d;
      var by = {};
      d.items.forEach(function (x) { (by[x.shelf] = by[x.shelf] || []).push(x); });
      var html = '<section class="card"><div class="card-hd"><b>최근 30일</b></div>' +
        '<div class="kgrid k3"><div class="kcard"><span>링크 클릭</span><b>' + d.total + '</b></div><div class="kcard"><span>물건</span><b>' + d.items.filter(function (x) { return !x.hidden; }).length + '개</b></div><div class="kcard"><span>안 열림 표시</span><b>' + d.items.filter(function (x) { return x.state === 'broken'; }).length + '개</b></div></div>' +
        '<p class="small">클릭 수는 픽키맘 안에서 링크를 누른 횟수예요. 실제 구매와 수익은 쿠팡 파트너스 리포트에서 확인하세요. \'설정과 도움말\'에서 \'이 기기의 방문과 링크 클릭은 세지 않기\'를 켜 두면 관리자 클릭은 빠져요.</p>' +
        '<a class="btn btn-sm btn-line" href="/mall" target="_blank" rel="noopener">픽키몰 화면 열기 ↗</a> <a class="btn btn-sm btn-c" href="#/mall/new">물건 더하기</a></section>' +
        '<section class="card help-card"><div class="card-hd"><b>링크 바꾸는 법</b></div><ol>' +
        '<li>쿠팡 파트너스 → 링크 생성 → <b>상품 링크</b>에서 물건을 찾아 \'링크 생성\'을 눌러요.</li>' +
        '<li>나온 단축 주소(https://link.coupang.com/a/…)를 복사해 아래 물건의 \'상품 링크\'에 붙여 넣어요.</li>' +
        '<li>사진은 상품 링크 화면의 상품 사진 주소(coupangcdn.com)를 넣어요. 비워 두면 사진 없이 보여요.</li>' +
        '<li>판매가 끝난 상품은 \'안 열림\'으로 두면 상품 단추를 숨기고 \'다른 상품도 비교\'만 보여요.</li></ol></section>' +
        d.shelves.map(function (sh) {
          var xs = by[sh.key] || [];
          return '<section class="card"><div class="card-hd"><b>' + esc(sh.label) + '</b><span class="small">' + xs.length + '개</span></div><ul class="plist">' +
            xs.map(function (x) {
              var c = x.clicks || {};
              return '<li><a class="item" href="#/mall/' + esc(x.code) + '"><span class="ptx"><b>' + esc(x.name) + (x.hidden ? ' <i class="b b-type">숨김</i>' : '') + (x.state === 'broken' ? ' <i class="b b-warn">안 열림</i>' : '') + (!x.link ? ' <i class="b b-warn">상품 링크 없음</i>' : '') + '</b>' +
                '<span class="pmeta">' + esc(x.code) + ' · 클릭 ' + (c.total || 0) + ' (픽키몰 ' + (c.mall || 0) + ', 꿀팁 글 ' + (c.guide || 0) + ')' + (x.ptitle ? ' · ' + esc(x.ptitle) : '') + '</span></span></a></li>';
            }).join('') + '</ul></section>';
        }).join('');
      v = shell('more', '픽키몰', '<div id="cpBox"></div>' + html, { back: '#/more' });
      loadCp();
    }).catch(function (e) { v.innerHTML = '<p class="err pad">' + esc(e.message) + '</p>'; });
  }
  function viewMallEdit(code) {
    if (!MALL) { api('GET', 'mall').then(function (d) { MALL = d; viewMallEdit(code); }).catch(function (e) { toast(e.message, 'err'); location.hash = '#/mall'; }); return; }
    var isNew = code === 'new';
    var x = isNew ? { shelf: MALL.shelves[0].key, name: '', line: '', checks: '', guides: '', kw: '', link: '', slink: '', ptitle: '', pimg: '', sort: 0, hidden: false, state: '' } : MALL.items.filter(function (i) { return i.code === code; })[0];
    if (!x) { location.hash = '#/mall'; return; }
    var f = function (k, label, hint, ta) {
      return '<label class="fl">' + label + (ta ? '<textarea data-mf="' + k + '" rows="3">' + esc(x[k] || '') + '</textarea>' : '<input data-mf="' + k + '" value="' + esc(x[k] == null ? '' : x[k]) + '" autocapitalize="off" autocomplete="off" spellcheck="false">') + (hint ? '<span class="hint">' + hint + '</span>' : '') + '</label>';
    };
    var html = '<section class="card">' +
      '<label class="fl">진열대<select data-mf="shelf">' + MALL.shelves.map(function (sh) { return '<option value="' + sh.key + '"' + (sh.key === x.shelf ? ' selected' : '') + '>' + esc(sh.label) + '</option>'; }).join('') + '</select></label>' +
      f('name', '물건 이름', '예: 문풍지. 상품명이 아니라 물건 종류로 적어요.') +
      f('line', '한 줄 설명', '어떤 문제에 쓰는 물건인지. 효과를 장담하는 말은 쓰지 않아요.') +
      f('checks', '살 때 볼 것', '한 줄에 하나씩, 많아야 다섯 줄.', true) +
      f('guides', '관련 글 번호', '예: H02 H03. 적은 생활꿀팁 글 아래 상자에 이 물건이 나와요. 글마다 많아야 셋이고, 그 글을 맨 앞에 적은 물건이 먼저예요.') +
      f('link', '상품 링크', '쿠팡 파트너스 단축 주소 https://link.coupang.com/a/…') +
      f('ptitle', '예시 상품 이름', '쿠팡 상품명을 짧게.') +
      f('pimg', '상품 사진 주소', 'coupangcdn.com 주소. 비워도 돼요.') +
      f('slink', '다른 상품 비교 링크', '같은 검색어의 쿠팡 검색 결과를 \'간편 링크 만들기\'로 만든 주소.') +
      f('kw', '쿠팡 검색어 (메모)', '비교 링크를 다시 만들 때 쓰는 검색어.') +
      f('sort', '순서', '작은 숫자가 먼저 나와요.') +
      '<label class="ck"><input type="checkbox" data-mf="broken"' + (x.state === 'broken' ? ' checked' : '') + '> 상품 링크가 안 열려요 (상품 단추를 숨기고 비교 링크만 보여요)</label>' +
      '<label class="ck"><input type="checkbox" data-mf="hidden"' + (x.hidden ? ' checked' : '') + '> 픽키몰과 글에서 숨기기</label>' +
      '<div class="row-btns"><button type="button" class="btn btn-c" data-act="msave">저장</button>' + (x.link ? ' <a class="btn btn-line" href="' + esc(x.link) + '" target="_blank" rel="noopener">링크 열어 보기 ↗</a>' : '') + '</div>' +
      '<p class="small">링크를 열어 볼 때는 수익 집계에 섞이지 않도록 관리자 기기에서만 확인해요. 같은 상품을 여러 번 누르지 마세요.</p></section>';
    var v = shell('more', isNew ? '물건 더하기' : x.name, html, { back: '#/mall' });
    v.addEventListener('click', function (e) {
      if (!e.target.closest('[data-act="msave"]')) return;
      var body = { code: x.code, isNew: isNew };
      v.querySelectorAll('[data-mf]').forEach(function (i) {
        var k = i.getAttribute('data-mf');
        if (k === 'broken') body.state = i.checked ? 'broken' : '';
        else if (k === 'hidden') body.hidden = i.checked;
        else body[k] = i.value;
      });
      api('POST', 'mall', body).then(function () { toast('저장했어요. 픽키몰과 글에 바로 반영돼요.'); MALL = null; location.hash = '#/mall'; }).catch(function (er) { toast(er.message, 'err'); });
    });
  }

  // ───────── 검색 등록 (도메인, 소유 확인 값, 사이트맵) ─────────
  function viewSeo() {
    var v = shell('more', '검색 등록', '<p class="muted pad">불러오는 중…</p>', { back: '#/more' });
    api('GET', 'status').then(function (s) {
      var canon = (s.domain && s.domain.canon) || location.origin, live = s.domain && s.domain.live;
      var vf = s.verify || {};
      var copyRow = function (label, val) { return '<li><span>' + label + '</span><b><button type="button" class="linkbtn" data-copy="' + esc(val) + '">' + esc(val.replace(/^https?:\/\//, '')) + ' 복사</button></b></li>'; };
      var field = function (k, label, ph, hint) { return '<label class="fl">' + label + '<input data-vf="' + k + '" value="' + esc(vf[k] || '') + '" placeholder="' + ph + '" autocapitalize="off" autocomplete="off" spellcheck="false"><span class="hint">' + hint + '</span></label>'; };
      var html =
        '<section class="card' + (live ? '' : ' warn-card') + '"><div class="card-hd"><b>도메인</b></div>' +
        '<ul class="kv"><li><span>대표 주소</span><b>' + esc(canon.replace(/^https?:\/\//, '')) + '</b></li><li><span>연결 상태</span><b' + (live ? ' class="okc">연결됨' : '>아직 연결 전') + '</b></li></ul>' +
        (live ? '<p class="small">예전 주소(pages.dev)로 들어온 방문은 대표 주소로 자동으로 넘어가요.</p>' : '<p class="small">Cloudflare → Workers &amp; Pages → pickymom → <b>Custom domains → Set up a domain</b>에서 대표 주소를 연결해 주세요. 그 주소로 처음 접속되는 순간부터 대표 주소로 바뀌고, 검색엔진에도 한 번에 알려요.</p>') + '</section>' +
        '<section class="card"><div class="card-hd"><b>검색엔진에 낼 주소</b></div><ul class="kv">' + copyRow('사이트맵', canon + '/sitemap.xml') + copyRow('RSS', canon + '/feed.xml') + copyRow('AI 안내', canon + '/llms.txt') + '</ul>' +
        '<p class="small">네이버 알림(IndexNow, 빙은 GitHub에서 하루 한 번): ' + (s.indexnow ? (s.indexnow.status >= 200 && s.indexnow.status < 300 ? '마지막 알림 성공 · ' + s.indexnow.n + '개 주소' : '마지막 알림 실패' + pingBy(s.indexnow)) : '아직 보낸 적 없음') + '</p>' +
        '<button type="button" class="btn btn-sm btn-line" data-act="ping">모든 글을 검색엔진에 다시 알리기</button></section>' +
        '<section class="card"><div class="card-hd"><b>소유 확인 값</b></div>' +
        '<p class="small">각 검색엔진의 등록 화면에서 받은 값을 붙여 넣고 저장한 뒤, 그 화면으로 돌아가 \'확인\'을 누르세요. 메타 태그 전체를 붙여 넣어도 값만 골라 넣어요.</p>' +
        field('naver', '네이버 서치어드바이저', 'naver-site-verification 값', 'searchadvisor.naver.com → 웹마스터 도구 → 사이트 등록 → HTML 태그') +
        field('google', '구글 서치 콘솔', 'google-site-verification 값', 'search.google.com/search-console → URL 접두어 → HTML 태그. 도메인 속성으로 등록하면 Cloudflare에서 자동 확인돼서 이 칸은 비워도 돼요.') +
        field('bing', '빙 웹마스터 도구', 'msvalidate.01 값', 'bing.com/webmasters → 사이트 추가 → HTML 메타 태그. 지금은 site.config.json에 넣어 확인을 마쳤어요.') +
        field('daum', '다음 웹마스터도구 (카카오)', '#DaumWebMasterTool:… 한 줄', 'webmaster.daum.net → PIN 코드 발급 후 받은 한 줄을 붙여 넣으면 robots.txt에 들어가요.') +
        '<button type="button" class="btn btn-c" data-act="vsave">저장</button></section>' +
        '<section class="card help-card"><div class="card-hd"><b>등록 순서</b></div><ol>' +
        '<li>도메인이 \'연결됨\'으로 바뀐 것을 확인해요.</li>' +
        '<li>네이버 서치어드바이저에 사이트를 등록하고 소유 확인 뒤, <b>요청 → 사이트맵 제출</b>에 sitemap.xml, <b>RSS 제출</b>에 feed.xml을 넣어요.</li>' +
        '<li>구글 서치 콘솔에 등록하고 <b>Sitemaps</b>에 sitemap.xml을 넣어요.</li>' +
        '<li>빙 웹마스터 도구에서 구글 서치 콘솔 가져오기로 등록해요. 빙의 색인은 코파일럿 같은 AI 검색에도 쓰여요.</li>' +
        '<li>다음 웹마스터도구에 PIN을 넣어 인증하고 사이트맵을 제출해요.</li></ol></section>';
      v = shell('more', '검색 등록', html, { back: '#/more' });
      v.addEventListener('click', function (e) {
        var c = e.target.closest('[data-copy]');
        if (c) { var val = c.getAttribute('data-copy'); if (navigator.clipboard) navigator.clipboard.writeText(val).then(function () { toast('복사했어요.'); }); else prompt('복사하세요', val); return; }
        var b = e.target.closest('[data-act]');
        if (!b) return;
        if (b.getAttribute('data-act') === 'ping') api('POST', 'indexnow').then(function (d) { toast('보냈어요' + pingBy(d.result)); viewSeo(); }).catch(function (er) { toast(er.message, 'err'); });
        if (b.getAttribute('data-act') === 'vsave') {
          var body = {};
          v.querySelectorAll('[data-vf]').forEach(function (i) { body[i.getAttribute('data-vf')] = i.value; });
          api('POST', 'verify', body).then(function () { toast('저장했어요. 이제 검색엔진 화면에서 확인을 눌러 주세요.'); viewSeo(); }).catch(function (er) { toast(er.message, 'err'); });
        }
      });
    }).catch(function (e) { v.innerHTML = '<p class="err pad">' + esc(e.message) + '</p>'; });
  }

  // ───────── 길 찾기 ─────────
  function dirty() { return (E && E.dirty && /^#\/edit\//.test(lastHash)) || (LE && LE.dirty && /^#\/list\//.test(lastHash)) || (GE && GE.dirty && /^#\/guide\//.test(lastHash)); }
  function route() {
    var h = location.hash || '#/';
    if (dirty() && h !== lastHash && !confirm('저장하지 않은 내용이 있어요. 나갈까요?')) {
      history.replaceState(null, '', lastHash);
      return;
    }
    if (E && h !== lastHash && !/^#\/edit\//.test(h)) E = null;
    if (LE && h !== lastHash && !/^#\/list\//.test(h)) LE = null;
    if (GE && h !== lastHash && !/^#\/guide\//.test(h)) GE = null;
    lastHash = h;
    if (!token()) { viewLogin(); return; }
    if (!L) {
      app.innerHTML = '<p class="boot">불러오는 중…</p>';
      api('GET', 'status').then(function (s) { L = s.labels; L_translate = !!s.translate; shell.inq = s.newInquiries || 0; route(); }).catch(function (e) {
        app.innerHTML = '<div class="login"><div class="login-box"><p class="err">' + esc(e.message) + '</p><p class="muted small">Cloudflare 설정(D1 연결, ADMIN_PASSWORD)을 README대로 했는지 확인해 주세요.</p><button class="btn btn-line" onclick="location.reload()">다시 시도</button></div></div>';
      });
      return;
    }
    var m;
    if (h === '#/login') { location.hash = '#/'; return; }
    if ((m = h.match(/^#\/edit\/new\/(review|diary)$/))) return viewEditor('new', m[1]);
    if ((m = h.match(/^#\/edit\/(\d+)$/))) return viewEditor(m[1]);
    if (h === '#/guides') return viewGuides();
    if ((m = h.match(/^#\/guide\/(new|\d+)$/))) return viewGuideEdit(m[1]);
    if (h === '#/reports') return viewReports();
    if (h === '#/inquiries') return viewInquiries();
    if (h === '#/seo') return viewSeo();
    if (h === '#/mall') return viewMall();
    if ((m = h.match(/^#\/mall\/(new|[A-Z]\d{1,3})$/))) return viewMallEdit(m[1]);
    if (h === '#/due') return viewDue();
    if (h === '#/lists') return viewLists();
    if ((m = h.match(/^#\/list\/(new|\d+)$/))) return viewListEdit(m[1]);
    if (h === '#/more') return viewMore();
    if (h === '#/links') return viewLinks();
    if (h === '#/kpi' || h === '#/stats') return viewKpi();
    if (h === '#/translations') return viewTranslations();
    if (h === '#/settings') return viewSettings();
    return viewPosts();
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('beforeunload', function (e) {
    if (dirty()) { e.preventDefault(); e.returnValue = ''; }
  });
  route();
})();
