// 픽키몰: 픽키맘 글에서 다룬 살림 문제에 맞춰 고른 물건 (쿠팡 파트너스 링크)
// 원칙
// - 링크는 누를 때만 쿠팡으로 가요. 자동 이동, 덮개·따라다니는 배너는 쓰지 않아요.
// - 대가성 문구를 픽키몰 맨 위와 링크 상자마다 보여 줘요. 링크가 있는 생활꿀팁 글은 글머리에도 밝혀요.
// - 가격은 자주 바뀌어서 적지 않아요. 예시 상품은 써 본 제품이라고 쓰지 않아요.
// - 지원금·서식 글과 계산기에는 넣지 않아요.
import { esc, json, fail, readBody, isBot, kstDay, nowIso, oneLine, clip } from './util.js';
import { page, siteUrl } from './layout.js';
import { crumbLd, publisher } from './seo.js';
import { bumpVersion } from './schema.js';
import { SHELVES, MALL_PICKED } from './mall-seed.js';
import { rebuyProducts, postPath } from './data.js';

export const SHELF = Object.fromEntries(SHELVES.map((s) => [s.key, s]));
export const SHELF_KEYS = SHELVES.map((s) => s.key);
export const COUPANG_SENTENCE = '이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.';
const KIND_PATH = { benefit: '/benefits', life: '/life', form: '/forms' };
const SIT_LABEL = { birth: '임신·출산·육아', school: '입학·학교생활', home: '이사·주거·집 관리', money: '생활비·살림', care: '건강·부모님 돌봄', trip: '여행·나들이' };

// 계절에 따라 먼저 보여 줄 진열대 (월 → 진열대)
const SEASON_FIRST = {
  1: ['winter', 'school'], 2: ['school', 'winter'], 3: ['school', 'outing'], 4: ['outing', 'clean'], 5: ['outing', 'laundry'],
  6: ['laundry', 'kitchen'], 7: ['kitchen', 'outing'], 8: ['outing', 'kitchen'], 9: ['laundry', 'storage'], 10: ['storage', 'winter'],
  11: ['winter', 'laundry'], 12: ['winter', 'storage'],
};
export function shelfOrder(day = kstDay()) {
  const first = [...(SEASON_FIRST[Number(day.slice(5, 7))] || []), 'viral', 'idea', 'nook', 'car', 'trend', 'daily', 'food', 'bath'].filter((k) => SHELF[k]);
  return [...first, ...SHELF_KEYS.filter((k) => !first.includes(k))];
}

// 픽키몰 첫 화면의 진열대 묶음 (빠진 진열대는 맨 끝 묶음에 붙어요)
const GROUPS = [
  ['요즘 눈에 띄는 물건', ['viral', 'idea', 'nook', 'car', 'trend']],
  ['집안 살림', ['winter', 'storage', 'kitchen', 'laundry', 'clean', 'digital']],
  ['자주 다시 사는 것', ['daily', 'food', 'bath', 'beauty', 'pet']],
  ['아이와 가족', ['birth', 'kids', 'school', 'stationery', 'diy', 'outing', 'parents']],
];
function shelfGroups() {
  const used = new Set(GROUPS.flatMap((g) => g[1]));
  const rest = SHELF_KEYS.filter((k) => !used.has(k));
  return GROUPS.map(([label, keys], i) => [label, [...keys, ...(i === GROUPS.length - 1 ? rest : [])].filter((k) => SHELF[k])]);
}

// ───────── 데이터 ─────────
function decorate(r) {
  r.checks = String(r.checks || '').split('\n').map((s) => s.trim()).filter(Boolean);
  r.guideCodes = String(r.guides || '').split(/[\s,]+/).filter(Boolean);
  return r;
}

export async function loadMall(env, { all = false } = {}) {
  const { results } = await env.DB.prepare(`SELECT * FROM mall_items ${all ? '' : 'WHERE hidden = 0'} ORDER BY sort, code`).all();
  return results.map(decorate);
}

async function guideMap(env, codes) {
  const list = [...new Set(codes)];
  if (!list.length) return {};
  const { results } = await env.DB.prepare(`SELECT code, kind, slug, title FROM guides WHERE status = 'published' AND code IN (${list.map(() => '?').join(',')})`).bind(...list).all();
  return Object.fromEntries(results.map((g) => [g.code, { ...g, path: `${KIND_PATH[g.kind] || '/benefits'}/${g.slug}` }]));
}

// 생활꿀팁 글에 붙일 물건 (그 글이 첫 번째 관련 글인 품목부터, 많아야 셋)
export async function mallForGuide(env, code) {
  if (!code) return [];
  const { results } = await env.DB.prepare(`SELECT * FROM mall_items WHERE hidden = 0 AND (link <> '' OR slink <> '') AND (' ' || guides || ' ') LIKE ? ORDER BY sort`).bind(`% ${code} %`).all();
  const xs = results.map(decorate);
  xs.sort((a, b) => (a.guideCodes[0] === code ? 0 : 1) - (b.guideCodes[0] === code ? 0 : 1) || a.sort - b.sort);
  return xs.slice(0, 3);
}

// ───────── 조각 ─────────
// 쿠팡 썸네일은 주소의 크기 부분만 바꿔 쓸 수 있어요.
const thumb = (url, size = 320) => String(url || '').replace(/\/\d+x\d+ex\//, `/${size}x${size}ex/`);
const ARROW = '<span class="arr" aria-hidden="true">→</span>';
const OUT = '<span aria-hidden="true">↗</span>';

function buyLinks(x, at, { small = false } = {}) {
  const attrs = (w) => `target="_blank" rel="sponsored nofollow noopener" data-m="${esc(x.code)}" data-w="${w}" data-at="${esc(at)}"`;
  const a = x.link && x.state !== 'broken' ? `<a class="btn btn-buy${small ? ' btn-sm' : ''}" href="${esc(x.link)}" ${attrs('p')}>쿠팡에서 이 상품 보기 ${OUT}</a>` : '';
  const b = x.slink ? `<a class="btn btn-line${small ? ' btn-sm' : ''}" href="${esc(x.slink)}" ${attrs('s')}>다른 상품도 비교 ${OUT}</a>` : '';
  return a || b ? `<div class="mi-btns">${a}${b}</div>` : '';
}

function itemCard(x, guides) {
  const rel = x.guideCodes.map((c) => guides[c]).filter(Boolean);
  return `<article class="mi" id="m-${esc(x.code)}">
    <div class="mi-ph">${x.pimg ? `<img src="${esc(thumb(x.pimg))}" alt="${esc(x.ptitle || x.name)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" width="320" height="320">` : '<div class="ph-empty" aria-hidden="true"></div>'}</div>
    <div class="mi-tx">
      <h3 class="mi-name">${esc(x.name)}</h3>
      <p class="mi-line">${esc(x.line)}</p>
      ${x.checks.length ? `<div class="mi-chk"><p class="mi-chk-h">살 때 볼 것</p><ul>${x.checks.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>` : ''}
      ${x.ptitle ? `<p class="mi-ex"><span>예시 상품</span>${esc(x.ptitle)}</p>` : ''}
      ${buyLinks(x, 'mall')}
      ${rel.length ? `<p class="mi-rel">관련 글 ${rel.map((g) => `<a href="${esc(g.path)}">${esc(g.title)}</a>`).join('')}</p>` : ''}
    </div>
  </article>`;
}

// 첫 화면의 작은 카드: 사진, 이름, 살 때 볼 것 하나, 상품 링크
function tile(x) {
  const to = `/mall/${esc(x.shelf)}#m-${esc(x.code)}`;
  const main = x.link && x.state !== 'broken' ? ['p', x.link, '쿠팡에서 보기'] : x.slink ? ['s', x.slink, '쿠팡에서 비교'] : null;
  return `<li class="mt">
    <a class="mt-ph" href="${to}" tabindex="-1" aria-hidden="true">${x.pimg ? `<img src="${esc(thumb(x.pimg))}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" width="320" height="320">` : ''}</a>
    <h3 class="mt-name"><a href="${to}">${esc(x.name)}</a></h3>
    <p class="mt-chk">${esc(x.checks[0] ? `살 때 볼 것: ${x.checks[0]}` : x.line)}</p>
    ${main ? `<a class="btn btn-buy btn-sm" href="${esc(main[1])}" target="_blank" rel="sponsored nofollow noopener" data-m="${esc(x.code)}" data-w="${main[0]}" data-at="mall">${main[2]} ${OUT}</a>` : ''}
  </li>`;
}

// 최근 30일 클릭 (첫 화면에서 먼저 보여 줄 물건을 고를 때)
async function clickMap(env) {
  const from = kstDay(new Date(Date.now() - 29 * 864e5));
  const { results } = await env.DB.prepare('SELECT code, SUM(n) AS n FROM mall_clicks WHERE day >= ? GROUP BY code').bind(from).all();
  return Object.fromEntries(results.map((r) => [r.code, r.n]));
}

function searchBox(q = '') {
  return `<form class="mall-q" action="/mall" method="get" role="search">
    <input type="search" name="q" value="${esc(q)}" maxlength="40" placeholder="예: 결로, 텀블러, 강아지" aria-label="픽키몰 물건 찾기" required>
    <button class="btn" type="submit">찾기</button>
  </form>`;
}
function findItems(all, q) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const score = (x) => {
    const name = x.name.toLowerCase();
    const rest = [x.line, x.kw, x.ptitle, x.checks.join(' '), SHELF[x.shelf] ? SHELF[x.shelf].label : ''].join(' ').toLowerCase();
    let n = 0;
    for (const w of words) { if (name.includes(w)) n += 3; else if (rest.includes(w)) n += 1; else return 0; }
    return n;
  };
  return all.map((x) => [score(x), x]).filter((r) => r[0]).sort((a, b) => b[0] - a[0] || a[1].sort - b[1].sort).map((r) => r[1]);
}

// 쿠팡 파트너스 대가성 문구: 게시물 맨 위(제목보다 먼저), 본문보다 큰 글씨와 눈에 띄는 색으로
export function adTop(extra = '') {
  return `<p class="ad-top" role="note"><strong>[광고]</strong> ${esc(COUPANG_SENTENCE)}${extra ? `<span class="ad-top-x">${esc(extra)}</span>` : ''}</p>`;
}
function disclosureTop() {
  return `<aside class="mall-ad" aria-label="광고 안내">
    <p class="mall-ad-n">링크를 거쳐 사도 내는 값은 같아요. 예시 상품은 픽키맘이 써 본 제품이 아니라, ${esc(MALL_PICKED.replace(/-/g, '.'))} 쿠팡에서 같은 물건인지 확인하고 후기와 구성을 살펴 고른 거예요. 새로 나온 아이디어 상품은 후기가 아직 적을 수 있으니 ‘다른 상품도 비교’로 함께 보세요. 직접 써 본 물건은 ‘픽키맘이 써 본 물건’과 리뷰에 따로 모아요.</p>
  </aside>`;
}

// 생활꿀팁 글: 글머리 표시와 글 아래 상자
export function guideMallTop() {
  return adTop('글 아래 ‘이 꿀팁에 쓰는 물건’에 쿠팡 파트너스 링크가 있어요.');
}
export function guideMallBox(items) {
  if (!items.length) return '';
  const shelf = SHELF[items[0].shelf];
  return `<aside class="mall-box" aria-label="이 꿀팁에 쓰는 물건 (광고)">
    <div class="mall-box-hd"><h2>이 꿀팁에 쓰는 물건</h2><span class="b b-ad">광고</span></div>
    <p class="mall-box-s">${esc(COUPANG_SENTENCE)}</p>
    <ul class="mall-box-list">${items.map((x) => `<li class="mbx">
      <div class="mbx-ph">${x.pimg ? `<img src="${esc(thumb(x.pimg, 320))}" alt="${esc(x.ptitle || x.name)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" width="96" height="96">` : ''}</div>
      <div class="mbx-tx"><b>${esc(x.name)}</b><span>${esc(x.checks[0] ? `살 때 볼 것: ${x.checks[0]}` : x.line)}</span>${buyLinks(x, 'guide', { small: true })}</div>
    </li>`).join('')}</ul>
    <p class="mall-box-more">예시 상품은 써 본 제품이 아니에요. 가격은 쿠팡에서 확인하세요. <a href="/mall${shelf ? `/${shelf.key}` : ''}">픽키몰에서 ${shelf ? esc(shelf.label) : '더'} 보기${ARROW}</a></p>
  </aside>`;
}

// 첫 화면 띠: 쿠팡 링크 없이 픽키몰로만 이어 줘요.
export function homeMallBand() {
  const keys = shelfOrder();
  return `<section class="sec mall-band">
    <div class="sec-hd"><h2>픽키몰</h2><a href="/mall">모두 보기${ARROW}</a></div>
    <p class="sec-sub">꿀팁에서 다룬 살림 문제에 맞춰, 살 때 확인할 점과 함께 물건을 골라 뒀어요. 쿠팡 파트너스 링크가 있는 코너예요.</p>
    <div class="mall-chips">${keys.map((k) => `<a class="mall-chip" href="/mall/${k}"><b>${esc(SHELF[k].label)}</b><span>${esc(SHELF[k].line)}</span></a>`).join('')}</div>
  </section>`;
}

// ───────── 화면 ─────────
export async function mallPage(request, env, shelfKey = '') {
  if (shelfKey && !SHELF[shelfKey]) return null;
  const base = siteUrl(request);
  const q = shelfKey ? '' : clip(String(new URL(request.url).searchParams.get('q') || '').replace(/\s+/g, ' ').trim(), 40);
  const all = await loadMall(env);
  const found = q ? findItems(all, q) : [];
  const cards = q ? found.slice(0, 60) : shelfKey ? all.filter((x) => x.shelf === shelfKey) : [];
  const guides = await guideMap(env, cards.flatMap((x) => x.guideCodes));
  const tried = shelfKey || q ? [] : (await rebuyProducts(env, 8, 'ko')).filter((x) => x.link_url && !x.link_broken);
  const count = all.length;
  let sections = '';
  if (q) {
    sections = `<section class="msec"><div class="msec-hd"><h2>‘${esc(q)}’ 찾은 물건 ${found.length}가지</h2><a href="/mall">픽키몰 첫 화면${ARROW}</a></div>
      ${cards.length ? `<div class="mgrid">${cards.map((x) => itemCard(x, guides)).join('')}</div>${found.length > cards.length ? '<p class="msec-in">많이 나와서 60가지만 보여 드려요. 낱말을 하나 더 넣어 보세요.</p>' : ''}` : '<p class="msec-in">맞는 물건을 찾지 못했어요. 더 짧은 낱말로 찾거나 아래 진열대에서 골라 보세요.</p>'}</section>`;
  } else if (shelfKey) {
    const K = SHELF[shelfKey];
    sections = `<section class="msec" id="s-${shelfKey}">
      <div class="msec-hd"><h2>물건 ${cards.length}가지</h2><a href="/situations/${esc(K.sit)}">${esc(SIT_LABEL[K.sit] || '')} 글 보기${ARROW}</a></div>
      <div class="mgrid">${cards.map((x) => itemCard(x, guides)).join('')}</div>
    </section>`;
  } else {
    // 계절 진열대 하나와 요즘 진열대 둘에서, 많이 누른 물건부터 네 가지씩
    const clicks = await clickMap(env);
    const rows = [...new Set([shelfOrder()[0], 'viral', 'idea'])].filter((k) => SHELF[k]);
    sections = rows.map((k) => {
      const xs = all.filter((x) => x.shelf === k);
      if (!xs.length) return '';
      const top = xs.filter((x) => x.pimg).sort((x, y) => (clicks[y.code] || 0) - (clicks[x.code] || 0) || x.sort - y.sort).slice(0, 4);
      return `<section class="msec" id="s-${k}">
        <div class="msec-hd"><h2>${esc(SHELF[k].label)}</h2><a href="/mall/${k}">${xs.length}가지 모두 보기${ARROW}</a></div>
        <ul class="mtiles">${top.map(tile).join('')}</ul>
      </section>`;
    }).join('');
  }
  // 진열대 고르기: 첫 화면과 검색 화면은 묶음별로, 진열대 화면은 한 줄로
  const shelfN = {};
  const shelfImg = {};
  for (const x of all) { shelfN[x.shelf] = (shelfN[x.shelf] || 0) + 1; if (x.pimg && !shelfImg[x.shelf]) shelfImg[x.shelf] = x.pimg; }
  const groupsHtml = shelfKey ? '' : `<section class="msec mall-shelves" id="shelves"><div class="msec-hd"><h2>진열대에서 고르기</h2></div>
    ${shelfGroups().map(([label, keys]) => `<h3 class="mg-h">${esc(label)}</h3><div class="mg">${keys.filter((k) => shelfN[k]).map((k) => `<a class="mg-a" href="/mall/${k}">${shelfImg[k] ? `<img src="${esc(thumb(shelfImg[k]))}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" width="56" height="56">` : ''}<span><b>${esc(SHELF[k].label)}</b><i>${shelfN[k]}가지</i></span></a>`).join('')}</div>`).join('')}
  </section>`;
  const triedHtml = tried.length ? `<section class="msec msec-tried" id="tried">
      <div class="msec-hd"><h2>픽키맘이 써 본 물건</h2><a href="/review?v=buy">리뷰 모두 보기${ARROW}</a></div>
      <p class="msec-in">직접 써 보고 ‘다시 산다’고 판정한 물건이에요. 리뷰에서 좋았던 점과 아쉬운 점을 같이 보세요.</p>
      <ul class="tried">${tried.map((x) => `<li><a href="${esc(postPath({ type: 'review', id: x.post_id, slug: x.post_slug }))}#p-${x.id}"><b>${esc(x.name)}</b><span>${esc(x.one_line || x.post_title || '')}</span></a></li>`).join('')}</ul>
    </section>` : '';
  const S = shelfKey ? SHELF[shelfKey] : null;
  const title = q ? `[광고] ‘${q}’ 찾기 — 픽키몰` : S ? `[광고] ${S.label} 물건 고르기 — 픽키몰` : '[광고] 픽키몰 — 살 때 볼 것과 함께 고른 살림 물건';
  const h1 = S ? `${S.label}` : '픽키몰';
  const lead = S ? `${S.line}. ${S.intro}` : `살림에 필요한 물건 ${count}가지를 골라, 살 때 확인할 점과 함께 진열대 ${Object.keys(shelfN).length}곳에 나눠 뒀어요. 찾는 물건을 검색하거나 진열대에서 골라 보세요.`;
  const path = S ? `/mall/${shelfKey}` : '/mall';
  const body = `<div class="wrap">
  ${adTop()}
  <nav class="crumbs" aria-label="위치"><a href="/">픽키맘</a><span aria-hidden="true">›</span>${S ? `<a href="/mall">픽키몰</a><span aria-hidden="true">›</span>` : ''}<span>${esc(h1)}</span></nav>
  <header class="mall-hd">
    <p class="mall-k">${S ? '픽키몰' : '살 때 볼 것과 함께 고른 살림 물건'}</p>
    <h1><span class="h1-ad">[광고]</span> ${esc(h1)}</h1>
    <p class="mall-lead">${esc(lead)}</p>
  </header>
  ${searchBox(q)}
  ${disclosureTop()}
  ${S ? `<nav class="mall-nav" aria-label="다른 진열대">${shelfGroups().flatMap((g) => g[1]).filter((k) => shelfN[k]).map((k) => `<a href="/mall/${k}"${k === shelfKey ? ' aria-current="page"' : ''}>${esc(SHELF[k].label)}</a>`).join('')}</nav>` : ''}
  ${sections}
  ${triedHtml}
  ${groupsHtml}
  ${S || q ? '' : `<section class="mall-how">
    <h2>이렇게 골랐어요</h2>
    <ol>
      <li><b>집에서 쓰는 것만</b><span>생활꿀팁에서 다룬 문제(외풍, 결로, 냉동실 정리, 낙상)에 손이 가는 물건, 자주 다시 사는 생필품과 먹거리, 가족이 같이 쓰는 욕실·반려동물 용품, 요즘 많이 찾는 살림 가전, SNS에서 화제인 아이디어 물건을 골랐어요. 캐릭터 상품, 의료기기, 분유, 건강기능식품은 넣지 않았어요.</span></li>
      <li><b>살 때 볼 것부터</b><span>상품보다 확인할 점을 먼저 적었어요. 우리 집 크기, 세탁 표시, 안전 인증처럼 사기 전에 볼 것들이에요.</span></li>
      <li><b>비교는 쿠팡에서</b><span>예시 상품 하나와, 같은 검색어로 다른 상품을 비교할 링크를 같이 둬요. 가격은 자주 바뀌어 적지 않아요.</span></li>
    </ol>
  </section>`}
  ${S ? `<p class="mall-back"><a class="btn btn-line" href="/mall">픽키몰 전체 보기</a></p>` : ''}
  <section class="sec mall-faq">
    <h2>자주 묻는 질문</h2>
    <details><summary>링크로 사면 값이 더 비싸지나요?</summary><p>아니요. 같은 값이에요. 링크를 거쳐 사면 픽키맘이 쿠팡에서 일정액의 수수료를 받아요.</p></details>
    <details><summary>픽키맘이 다 써 본 물건인가요?</summary><p>아니에요. 픽키몰의 예시 상품은 쿠팡에서 같은 물건인지 확인하고 후기와 구성을 살펴 고른 거예요. 직접 써 본 물건은 리뷰에 따로 쓰고, ‘픽키맘이 써 본 물건’에 모아요.</p></details>
    <details><summary>가격은 왜 안 적혀 있나요?</summary><p>쿠팡 가격과 할인은 자주 바뀌어요. 틀린 가격을 보여 주지 않으려고 적지 않아요. 누르면 쿠팡에서 지금 가격을 볼 수 있어요.</p></details>
    <details><summary>링크가 열리지 않거나 다른 상품이 나와요.</summary><p>판매가 끝났거나 상품이 바뀌었을 수 있어요. 아래 칸으로 알려 주시면 확인하고 바꿀게요. 그동안은 ‘다른 상품도 비교’ 링크를 써 주세요.</p></details>
  </section>
  <details class="report">
    <summary>안 열리는 링크나 고칠 곳 알려 주기</summary>
    <form class="report-f" data-path="${esc(path)}" data-title="${esc(h1)}">
      <label>어떤 물건인가요? 무엇이 다른가요?<textarea name="message" rows="3" maxlength="1000" required placeholder="예: 문풍지 링크를 누르면 판매 종료라고 나와요."></textarea></label>
      <label>답장을 받을 이메일 (선택)<input type="email" name="contact" maxlength="120" placeholder="적지 않아도 돼요"></label>
      <button class="btn" type="submit">보내기</button>
      <p class="report-msg" role="status"></p>
      <p class="report-pv">이메일은 답장에만 쓰고, 처리한 뒤 석 달이 지나면 지워요.</p>
    </form>
  </details>
  </div>`;
  const crumbs = [['픽키맘', '/'], ['픽키몰', '/mall'], ...(S ? [[S.label, path]] : [])];
  const graph = [
    {
      '@type': 'CollectionPage', '@id': `${base}${path}#page`, name: title, url: base + path, inLanguage: 'ko-KR', description: lead,
      publisher: { '@id': `${base}/#publisher` },
      mainEntity: S
        ? { '@type': 'ItemList', numberOfItems: cards.length, itemListElement: cards.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: `${base}/mall/${shelfKey}#m-${x.code}` })) }
        : { '@type': 'ItemList', numberOfItems: Object.keys(shelfN).length, itemListElement: shelfOrder().filter((k) => shelfN[k]).map((k, i) => ({ '@type': 'ListItem', position: i + 1, name: SHELF[k].label, url: `${base}/mall/${k}` })) },
    },
    crumbLd(base, crumbs), publisher(base),
  ];
  return page(request, {
    lang: 'ko', path, alternates: ['ko'], nav: '/mall', bodyClass: 'mall-pg',
    title, description: clip(lead, 150), body, noindex: !!q,
    keywords: ['픽키몰', '살림템', '살림 물건 고르기', ...(S ? [S.label] : SHELVES.map((s) => s.label)), ...cards.slice(0, 12).map((x) => x.name)].join(', '),
    jsonld: { '@context': 'https://schema.org', '@graph': graph },
  });
}

// ───────── 클릭 기록 (날짜·품목·자리별 합계만) ─────────
export async function mallClick(request, env, b) {
  const code = String((b && b.m) || '').slice(0, 8);
  const w = b && b.w === 's' ? 's' : 'p';
  const at = ['mall', 'guide', 'home'].includes(b && b.at) ? b.at : 'mall';
  if (!/^[A-Z][0-9]{1,3}$/.test(code) || isBot(request)) return;
  const ok = await env.DB.prepare('SELECT 1 AS ok FROM mall_items WHERE code = ?').bind(code).first();
  if (!ok) return;
  await env.DB.prepare('INSERT INTO mall_clicks (code, day, at, w, n) VALUES (?, ?, ?, ?, 1) ON CONFLICT (code, day, at, w) DO UPDATE SET n = n + 1').bind(code, kstDay(), at, w).run();
}

// ───────── 관리 ─────────
const LINK_RE = /^https:\/\/(link\.coupang\.com\/a\/[A-Za-z0-9]+|coupa\.ng\/[A-Za-z0-9]+)$/;
const IMG_RE = /^https:\/\/[a-z0-9.-]*coupangcdn\.com\/[^\s"'<>]+$/i;

export async function mallAdminList(env) {
  const items = await loadMall(env, { all: true });
  const from = kstDay(new Date(Date.now() - 29 * 864e5));
  const { results } = await env.DB.prepare('SELECT code, at, w, SUM(n) AS n FROM mall_clicks WHERE day >= ? GROUP BY code, at, w').bind(from).all();
  const clicks = {};
  for (const r of results) {
    const c = clicks[r.code] || (clicks[r.code] = { total: 0, mall: 0, guide: 0, p: 0, s: 0 });
    c.total += r.n; c[r.at] = (c[r.at] || 0) + r.n; c[r.w] += r.n;
  }
  const total = Object.values(clicks).reduce((s, c) => s + c.total, 0);
  return json({ ok: true, shelves: SHELVES.map(({ key, label }) => ({ key, label })), picked: MALL_PICKED, total, from, items: items.map((x) => ({
    code: x.code, shelf: x.shelf, name: x.name, line: x.line, checks: x.checks.join('\n'), guides: x.guideCodes.join(' '), kw: x.kw,
    link: x.link, slink: x.slink, ptitle: x.ptitle, pimg: x.pimg, sort: x.sort, hidden: !!x.hidden, state: x.state, updated_at: x.updated_at,
    clicks: clicks[x.code] || { total: 0, mall: 0, guide: 0, p: 0, s: 0 },
  })) });
}

export async function mallAdminSave(request, env) {
  const b = await readBody(request, 8000);
  if (!b) return fail('내용을 읽지 못했어요.');
  const isNew = !!b.isNew;
  let code = String(b.code || '').trim().toUpperCase();
  const shelf = SHELF[b.shelf] ? b.shelf : '';
  if (!shelf) return fail('진열대를 골라 주세요.');
  const name = oneLine(b.name, 40).trim();
  if (!name) return fail('물건 이름을 적어 주세요.');
  const link = String(b.link || '').trim();
  const slink = String(b.slink || '').trim();
  if (link && !LINK_RE.test(link)) return fail('상품 링크는 쿠팡 파트너스에서 만든 주소(https://link.coupang.com/a/…)만 넣을 수 있어요.');
  if (slink && !LINK_RE.test(slink)) return fail('비교 링크도 쿠팡 파트너스 주소(https://link.coupang.com/a/…)만 넣을 수 있어요.');
  const pimg = String(b.pimg || '').trim();
  if (pimg && !IMG_RE.test(pimg)) return fail('사진 주소는 쿠팡 이미지 주소(coupangcdn.com)만 넣을 수 있어요.');
  const checks = String(b.checks || '').split('\n').map((s) => oneLine(s, 80).trim()).filter(Boolean).slice(0, 5).join('\n');
  const guides = String(b.guides || '').toUpperCase().split(/[\s,]+/).filter((c) => /^[A-Z][0-9]{1,3}$/.test(c)).slice(0, 4).join(' ');
  const v = {
    shelf, name, line: oneLine(b.line, 140).trim(), checks, guides, kw: oneLine(b.kw, 40).trim(),
    link, slink, ptitle: oneLine(b.ptitle, 120).trim(), pimg, sort: Number(b.sort) || 0,
    hidden: b.hidden ? 1 : 0, state: b.state === 'broken' ? 'broken' : '',
  };
  const now = nowIso();
  if (isNew) {
    // 새 품목 번호: 진열대 첫 글자 + 숫자 (예: W9)
    const letter = { winter: 'W', birth: 'B', school: 'E', kitchen: 'K', laundry: 'L', clean: 'C', storage: 'S', outing: 'O', parents: 'P', trend: 'T', daily: 'D', kids: 'A', food: 'F', bath: 'Y', pet: 'G', digital: 'V', idea: 'I', viral: 'N', diy: 'M', stationery: 'U', beauty: 'R', nook: 'H', car: 'J' }[shelf] || 'X';
    const { results } = await env.DB.prepare('SELECT code FROM mall_items WHERE code LIKE ?').bind(`${letter}%`).all();
    const max = results.reduce((m, r) => Math.max(m, Number(r.code.slice(1)) || 0), 0);
    // 관리 화면에서 더한 물건은 101번부터 (묶음 품목 번호와 겹치지 않게)
    code = `${letter}${Math.max(max, 100) + 1}`;
    if (!v.sort) {
      const r = await env.DB.prepare('SELECT MAX(sort) AS s FROM mall_items WHERE shelf = ?').bind(shelf).first();
      v.sort = ((r && r.s) || 0) + 1;
    }
    await env.DB.prepare(`INSERT INTO mall_items (code, shelf, name, line, checks, guides, kw, link, slink, ptitle, pimg, sort, hidden, state, edited, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)`).bind(code, v.shelf, v.name, v.line, v.checks, v.guides, v.kw, v.link, v.slink, v.ptitle, v.pimg, v.sort, v.hidden, v.state, now).run();
  } else {
    const r = await env.DB.prepare(`UPDATE mall_items SET shelf = ?, name = ?, line = ?, checks = ?, guides = ?, kw = ?, link = ?, slink = ?, ptitle = ?, pimg = ?, sort = ?, hidden = ?, state = ?, edited = 1, updated_at = ? WHERE code = ?`)
      .bind(v.shelf, v.name, v.line, v.checks, v.guides, v.kw, v.link, v.slink, v.ptitle, v.pimg, v.sort, v.hidden, v.state, now, code).run();
    if (!r.meta || !r.meta.changes) return fail('없는 품목이에요.', 404);
  }
  await bumpVersion(env);
  return json({ ok: true, code });
}
