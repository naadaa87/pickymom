// 공개 화면 (한국어, 영어, 중국어, 일본어)
import { esc, addMonths, kstDay, nowIso } from './util.js';
import { renderMarkdown, plainText } from './md.js';
import { page, siteUrl, SITE, texts } from './layout.js';
import { loadPost, listPosts, rebuyProducts, publishedLists, loadList, postPath, listPath, allTags, postsByTag, searchPosts, splitTags, tagPath, PUB } from './data.js';
import { translatedLangs } from './translate.js';
import { tr, lp, fmtDateL, fmtDayL, fmtMonthL, LANG_META } from './i18n.js';
import { summaryLines, faqItems, siteLd, postLd, crumbLd, faqLd, itemListLd } from './seo.js';
import { MARKS } from './labels.js';
import { homeKo, searchGuides, guideCard } from './guides.js';
import { partnerBand } from './partner.js';

const PER_PAGE = 12;

// ───────── 작은 조각 ─────────
const badge = (cls, text) => (text ? `<span class="b ${cls}">${esc(text)}</span>` : '');
const vBadge = (T, v) => badge(`b-${v}`, T.verdicts[v]);
const sBadge = (T, s) => badge('b-stage', T.stages[s]);
const tBadge = (T, t) => badge('b-type', t === 'diary' ? T.typeDiary : T.typeReview);

function photo(id, alt, cls = '', eager = false) {
  if (!id) return `<div class="ph-empty ${cls}" aria-hidden="true"></div>`;
  return `<img class="${cls}" src="/img/${esc(id)}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

// 링크를 보여 줄 수 있는 제품: 다시 산다, 첫인상이 아님, 깨진 링크 아님
export const linkable = (x) => !!(x && x.link_url && x.verdict === 'buy' && x.stage !== 'first' && !x.link_broken);

// 글 주소: 번역이 없는 글은 한국어 화면으로 이어 줘요.
const postHref = (p, lang) => lp(p.translated === false ? 'ko' : lang, postPath(p));

function boughtLine(T, x, lang) {
  return [x.bought_at ? T.bought(fmtMonthL(x.bought_at, lang)) : '', x.price_band, x.shop].filter(Boolean).map(esc).join(' · ');
}

function pager(T, base, pageNo, more, extra = '') {
  if (pageNo <= 1 && !more) return '';
  const q = (n) => `${base}?${extra ? extra + '&' : ''}page=${n}`;
  return `<nav class="pager" aria-label="pagination">
    ${pageNo > 1 ? `<a class="btn btn-line" rel="prev" href="${esc(pageNo === 2 ? (extra ? `${base}?${extra}` : base) : q(pageNo - 1))}">${esc(T.prev)}</a>` : '<span></span>'}
    ${more ? `<a class="btn btn-line" rel="next" href="${esc(q(pageNo + 1))}">${esc(T.next)}</a>` : ''}
  </nav>`;
}

function postCard(T, p, lang) {
  const x = p.lead;
  const cover = p.cover_id || (x && x.photo_id) || '';
  const line = (x && x.one_line) || p.summary || plainText(p.body, 70);
  const ko = p.translated === false;
  return `<article class="card"${ko ? ' lang="ko"' : ''}>
    <a href="${esc(postHref(p, lang))}" class="card-a">
      <div class="card-ph">${photo(cover, p.title)}</div>
      <div class="card-tx">
        <div class="card-cat">${esc([T.cats[p.category] || '', ko ? '' : p.item].filter(Boolean).join(' · ') || (p.type === 'diary' ? T.typeDiary : ''))}</div>
        <h3 class="card-title">${esc(p.title)}</h3>
        ${line ? `<p class="card-line">${esc(line)}</p>` : ''}
        <div class="card-b">${x ? vBadge(T, x.verdict) + sBadge(T, x.stage) : tBadge(T, p.type)}${ko ? badge('b-ko', T.koreanOnly) : ''}</div>
      </div>
    </a>
  </article>`;
}

function postRow(T, p, lang) {
  const x = p.lead;
  const cover = p.cover_id || (x && x.photo_id) || '';
  const ko = p.translated === false;
  return `<li class="row"${ko ? ' lang="ko"' : ''}>
    <a href="${esc(postHref(p, lang))}">
      <div class="row-ph">${photo(cover, '')}</div>
      <div class="row-tx">
        <h3>${esc(p.title)}</h3>
        <div class="row-b">${tBadge(T, p.type)}${x ? vBadge(T, x.verdict) + sBadge(T, x.stage) : ''}${ko ? badge('b-ko', T.koreanOnly) : ''}<time datetime="${esc(p.publish_at)}">${fmtDateL(p.publish_at, lang)}</time></div>
      </div>
    </a>
  </li>`;
}

const emptyBox = (text) => `<div class="empty"><span class="empty-ic" aria-hidden="true">✓</span><p>${esc(text)}</p></div>`;

function searchForm(T, lang, q = '', cls = '') {
  return `<form class="search ${cls}" action="${lp(lang, '/search')}" method="get" role="search">
    <input type="search" name="q" value="${esc(q)}" placeholder="${esc(T.searchPlaceholder)}" aria-label="${esc(T.searchTitle)}" maxlength="60" required>
    <button class="btn" type="submit">${esc(T.searchBtn)}</button>
  </form>`;
}

const tagChips = (tags, lang, cls = '') => tags.map((t) => `<a class="chip chip-sm ${cls}" rel="tag" href="${esc(lp(lang, tagPath(t)))}">#${esc(t)}</a>`).join('');

// ───────── 첫 화면 ─────────
export async function homePage(request, env, lang) {
  const T = tr(lang);
  const [rebuy, latest, lists, tags] = await Promise.all([
    rebuyProducts(env, 4, lang),
    listPosts(env, { limit: 6, lang }),
    publishedLists(env, lang),
    allTags(env, lang),
  ]);
  const rebuyHtml = rebuy.length ? `<section class="sec">
      <div class="sec-hd"><h2>${esc(T.rebuy)}</h2><a href="${lp(lang, '/review')}?v=buy">${esc(T.seeAll)}</a></div>
      <div class="mini-grid">${rebuy.map((x) => `<a class="mini" href="${esc(lp(x.translated ? lang : 'ko', postPath({ type: 'review', id: x.post_id, slug: x.post_slug })))}#p-${x.id}">
          <div class="mini-ph">${photo(x.photo_id || x.post_cover, x.name)}</div>
          <div class="mini-name">${esc(x.name)}</div>
          ${x.one_line ? `<p class="mini-line">${esc(x.one_line)}</p>` : ''}
          <div class="mini-b">${vBadge(T, x.verdict)}${sBadge(T, x.stage)}</div>
        </a>`).join('')}</div>
    </section>` : '';
  const latestHtml = `<section class="sec">
      <div class="sec-hd"><h2>${esc(T.latest)}</h2>${latest.posts.length ? `<a href="${lp(lang, '/review')}">${esc(T.allReviews)}</a>` : ''}</div>
      ${latest.posts.length ? `<ul class="rows">${latest.posts.map((p) => postRow(T, p, lang)).join('')}</ul>` : emptyBox(T.emptyHome)}
    </section>`;
  const listHtml = lists.length ? `<section class="sec">
      <div class="sec-hd"><h2>${esc(T.lists)}</h2></div>
      <div class="bands">${lists.map((l) => `<a class="band" href="${esc(lp(l.translated ? lang : 'ko', listPath(l)))}"${l.translated ? '' : ' lang="ko"'}><b>${esc(l.title)}</b><span>${esc(T.listMeta(l.n))}</span></a>`).join('')}</div>
    </section>` : '';
  const tagHtml = tags.length ? `<section class="sec">
      <div class="sec-hd"><h2>${esc(T.keywords)}</h2></div>
      <div class="chips">${tagChips(tags.slice(0, 24).map((t) => t.tag), lang)}</div>
    </section>` : '';
  if (lang === 'ko') {
    const extra = [latest.posts.length ? `<section class="sec">
      <div class="sec-hd"><h2>픽키 리뷰와 살림 일기</h2><a href="/review">${esc(T.allReviews)}</a></div>
      <ul class="rows">${latest.posts.map((p) => postRow(T, p, lang)).join('')}</ul>
    </section>` : '', rebuyHtml, listHtml].join('');
    return homeKo(request, env, extra);
  }
  const body = `
  <section class="hero">
    <div class="wrap">
      <p class="hero-kicker">${esc(T.kicker)}</p>
      <h1 class="hero-title">${T.heroTitle}</h1>
      <p class="hero-sub">${esc(T.heroSub)}</p>
      ${searchForm(T, lang, '', 'search-hero')}
      <div class="chips">${Object.keys(T.cats).slice(0, 3).map((k) => `<a class="chip" href="${lp(lang, `/review/${k}`)}">${esc(T.cats[k])}</a>`).join('')}<a class="chip chip-line" href="${lp(lang, '/about')}">${esc(T.seeRules)}</a></div>
    </div>
  </section>
  <div class="wrap">
    ${rebuyHtml}
    ${latestHtml}
    ${listHtml}
    ${tagHtml}
    <section class="sec">
      <div class="sec-hd"><h2>${esc(T.rulesTitle)}</h2><a href="${lp(lang, '/about')}">${esc(T.more)}</a></div>
      <ol class="rules">${T.principles.map(([t]) => `<li>${esc(t)}</li>`).join('')}</ol>
    </section>
  </div>`;
  return page(request, { lang, path: '/', body, jsonld: siteLd(request, lang) });
}

// ───────── 리뷰 목록 ─────────
export async function reviewListPage(request, env, lang, category = '') {
  const T = tr(lang);
  const url = new URL(request.url);
  const v = ['buy', 'maybe', 'no'].includes(url.searchParams.get('v')) ? url.searchParams.get('v') : '';
  const sort = url.searchParams.get('sort') === 'fresh' ? 'fresh' : 'new';
  const pageNo = Math.max(1, Math.min(500, Number(url.searchParams.get('page')) || 1));
  const { posts, more } = await listPosts(env, { type: 'review', category, verdict: v, sort, limit: PER_PAGE, offset: (pageNo - 1) * PER_PAGE, lang });
  const path = category ? `/review/${category}` : '/review';
  const base = lp(lang, path);
  const qs = (o) => {
    const p = new URLSearchParams();
    const vv = 'v' in o ? o.v : v; const ss = 'sort' in o ? o.sort : sort;
    if (vv) p.set('v', vv);
    if (ss === 'fresh') p.set('sort', 'fresh');
    const s = p.toString();
    return s ? `?${s}` : '';
  };
  const { results: usedCats } = await env.DB.prepare(`SELECT DISTINCT p.category AS c FROM posts p WHERE p.type = 'review' AND ${PUB}`).bind(nowIso()).all();
  const hasCat = new Set(usedCats.map((r) => r.c));
  const catChips = [['', T.all], ...Object.entries(T.cats).filter(([k]) => hasCat.has(k) || k === category)].map(([k, name]) =>
    `<a class="chip${k === category ? ' on' : ''}" href="${lp(lang, k ? `/review/${k}` : '/review')}${qs({})}">${esc(name)}</a>`).join('');
  const vChips = [['', T.allVerdicts], ...Object.entries(T.verdicts)].map(([k, name]) =>
    `<a class="chip chip-sm${k === v ? ' on' : ''}" href="${base}${qs({ v: k })}" rel="nofollow">${esc(name)}</a>`).join('');
  const sortLinks = `<a class="${sort === 'new' ? 'on' : ''}" href="${base}${qs({ sort: 'new' })}" rel="nofollow">${esc(T.sortNew)}</a><a class="${sort === 'fresh' ? 'on' : ''}" href="${base}${qs({ sort: 'fresh' })}" rel="nofollow">${esc(T.sortFresh)}</a>`;
  const title = category ? T.reviewsOf(T.cats[category]) : T.reviewsTitle;
  const extra = qs({}).slice(1);
  const body = `<div class="wrap">
    <header class="pg-hd">
      <h1>${esc(title)}</h1>
      <p>${esc(T.reviewsSub)}</p>
    </header>
    <div class="filters">
      <div class="chips" role="navigation">${catChips}</div>
      <div class="chips" role="navigation">${vChips}</div>
      <div class="sort" role="navigation">${sortLinks}</div>
    </div>
    ${posts.length ? `<div class="grid">${posts.map((p) => postCard(T, p, lang)).join('')}</div>` : emptyBox(v || category ? T.emptyFilter : T.emptyReviews)}
    ${pager(T, base, pageNo, more, extra)}
    ${lang === 'ko' ? partnerBand('review') : ''}
  </div>`;
  const b = siteUrl(request);
  return page(request, {
    lang, title, path, query: pageNo > 1 ? `?page=${pageNo}` : '', body, nav: '/review',
    description: category ? T.reviewsDesc(T.cats[category]) : texts(lang).description,
    noindex: !!(v || sort === 'fresh' || !posts.length),
    jsonld: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', name: title, url: b + lp(lang, path), inLanguage: LANG_META[lang].html, isPartOf: { '@id': `${b}/#website` } },
      crumbLd(b, [[T.crumbHome, lp(lang, '/')], [T.reviewsTitle, lp(lang, '/review')], ...(category ? [[T.cats[category], '']] : [])]),
      itemListLd(b, posts, lang),
    ] },
  });
}

// ───────── 리뷰 한 편 ─────────
function disclosureBox(T, post, products) {
  if (post.type !== 'review') return '';
  const fee = products.some(linkable);
  const how = post.acquired === 'paid' ? 'paid' : post.acquired === 'gift' ? 'gift' : 'own';
  const sentence = how === 'paid' ? T.paidSentence : how === 'gift' ? T.giftSentence : T.ownSentence;
  // 협찬·광고 글은 제목 바로 아래 첫 부분에 눈에 띄게 밝혀요 (공정위 추천·보증 심사지침).
  return `<aside class="disc${how === 'own' ? '' : ' disc-ad'}"${how === 'own' ? '' : ' role="note"'}>
    <div class="disc-b">${badge(how === 'own' ? 'b-disc' : 'b-disc b-ad', T.disc[how])}${fee ? badge('b-disc', T.disc.fee) : ''}</div>
    <p>${how !== 'own' && post.sponsor ? `<b>${esc(T.sponsorBy(post.sponsor))}</b> ` : ''}${esc(sentence)}</p>
    ${fee ? `<p>${esc(T.coupangSentence)}</p>` : ''}
  </aside>`;
}

function summaryBox(T, post, lang) {
  const lines = summaryLines(post, lang);
  if (!lines.length) return '';
  return `<section class="sum" aria-labelledby="sum-h"><h2 id="sum-h">${esc(T.summaryTitle)}</h2><ul>${lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></section>`;
}

function pickCard(T, x, post, lang) {
  const cat = [T.cats[post.category] || '', post.item].filter(Boolean).join(' · ');
  // 표시(○△✕)를 고른 항목만 보여 줘요. 고르지 않은 항목은 아직 판단하지 않은 것으로 봐요.
  const checks = (x.checks || []).filter((c) => c.label && c.mark);
  const latestUse = (x.followups || []).filter((f) => f.in_use).slice(-1)[0];
  const inUse = latestUse ? latestUse.in_use : x.in_use;
  return `<section class="pk" id="p-${x.id || 0}">
    <div class="pk-top">
      <div class="pk-ph">${photo(x.photo_id || post.cover_id, x.name)}</div>
      <div class="pk-info">
        ${cat ? `<div class="pk-cat">${esc(cat)}</div>` : ''}
        <h2 class="pk-name">${esc(x.name)}</h2>
        ${boughtLine(T, x, lang) ? `<div class="pk-meta">${boughtLine(T, x, lang)}</div>` : ''}
        <div class="pk-b">${vBadge(T, x.verdict)}${sBadge(T, x.stage)}${inUse ? badge('b-use', T.inUse[inUse]) : ''}</div>
      </div>
    </div>
    ${x.one_line ? `<p class="pk-one"><b>${esc(T.oneLine)}</b> ${esc(x.one_line)}</p>` : ''}
    ${checks.length ? `<table class="pk-ck">
      <caption>${esc(T.checks)}</caption>
      <tbody>${checks.map((c) => `<tr><th scope="row">${esc(c.label)}</th><td class="mk mk-${esc(c.mark)}"><span aria-hidden="true">${MARKS[c.mark] || ''}</span><span class="sr">${esc(T.markWords[c.mark] || '')}</span></td><td>${esc(c.note)}</td></tr>`).join('')}</tbody>
    </table>` : ''}
  </section>`;
}

// 여러 물건을 비교한 글: 맨 위에 한눈에 보는 목록
function compareTable(T, products) {
  return `<section class="cmp">
    <div class="cmp-hd">${esc(T.triedN(products.length))}</div>
    <ul class="cmp-list">${products.map((x) => `<li><a href="#p-${x.id || 0}"><span class="cmp-ph">${photo(x.photo_id, '')}</span><span class="cmp-name">${esc(x.name)}${x.one_line ? `<small>${esc(x.one_line)}</small>` : ''}</span><span class="cmp-b">${vBadge(T, x.verdict)}</span></a></li>`).join('')}</ul>
  </section>`;
}

function followupSection(T, products, lang) {
  const multi = products.length > 1;
  const items = [];
  for (const x of products) for (const f of x.followups || []) if (!f.skipped && f.content) items.push({ x, f });
  items.sort((a, b) => (a.f.day < b.f.day ? -1 : 1));
  const next = products
    .filter((x) => x.bought_at && x.stage !== 'six' && x.verdict !== 'no')
    .map((x) => {
      const done = new Set((x.followups || []).map((f) => f.point));
      const point = !done.has('month') && x.stage === 'first' ? 'month' : (!done.has('six') ? 'six' : '');
      if (!point) return '';
      const due = addMonths(x.bought_at, point === 'month' ? 1 : 6);
      return due ? `<li>${multi ? `${esc(x.name)}: ` : ''}${esc(T.nextFollow(T.points[point], fmtMonthL(due, lang)))}</li>` : '';
    }).filter(Boolean);
  if (!items.length && !next.length) return '';
  return `<section class="fu">
    <h2>${esc(T.followups)}</h2>
    ${items.length ? `<ol class="fu-list">${items.map(({ x, f }) => `<li>
      <div class="fu-hd">${badge('b-stage', T.points[f.point] || T.points.other)}<time datetime="${esc(f.day)}">${fmtDayL(f.day, lang)}</time>${f.verdict ? vBadge(T, f.verdict) : ''}</div>
      ${multi ? `<div class="fu-name">${esc(x.name)}</div>` : ''}
      <div class="fu-tx">${renderMarkdown(f.content)}</div>
      ${f.in_use ? `<div class="fu-use">${esc(T.nowUse(T.inUse[f.in_use] || ''))}</div>` : ''}
    </li>`).join('')}</ol>` : ''}
    ${next.length ? `<ul class="fu-next">${next.join('')}</ul>` : ''}
  </section>`;
}

function buySection(T, products) {
  const xs = products.filter(linkable);
  if (!xs.length) return '';
  return `<section class="buy">
    <h2>${esc(T.buyTitle)}</h2>
    ${xs.map((x) => `<div class="buy-row">
      <div class="buy-name">${esc(x.name)}</div>
      <a class="btn btn-buy" href="${esc(x.link_url)}" target="_blank" rel="sponsored nofollow noopener" data-p="${x.id}">${esc(T.buyBtn)}</a>
    </div>`).join('')}
    <p class="buy-note">${esc(T.coupangSentence)}</p>
  </section>`;
}

function faqSection(T, faq) {
  if (!faq.length) return '';
  return `<section class="faq" aria-labelledby="faq-h"><h2 id="faq-h">${esc(T.faqTitle)}</h2>
    ${faq.map((x) => `<details><summary>${esc(x.q)}</summary><p>${esc(x.a)}</p></details>`).join('')}
  </section>`;
}

export function reviewArticle(post, related = [], { preview = false, lang = 'ko', faq = null } = {}) {
  const T = tr(lang);
  const products = post.products || [];
  const crumbs = post.type === 'review'
    ? `<a href="${lp(lang, '/review')}">${esc(T.nav.review)}</a>${post.category ? ` <span aria-hidden="true">›</span> <a href="${lp(lang, `/review/${esc(post.category)}`)}">${esc(T.cats[post.category] || '')}</a>` : ''}${post.item ? ` <span aria-hidden="true">›</span> <span>${esc(post.item)}</span>` : ''}`
    : `<a href="${lp(lang, '/diary')}">${esc(T.diaryTitle)}</a>`;
  const meta = [
    post.publish_at ? `<time datetime="${esc(post.publish_at)}">${fmtDateL(post.publish_at, lang)}</time>` : `<span>${esc(T.notPublished)}</span>`,
    post.refreshed_at && post.refreshed_at > post.publish_at && fmtDateL(post.refreshed_at, lang) !== fmtDateL(post.publish_at, lang) ? `<span>${esc(T.added(fmtDateL(post.refreshed_at, lang)))}</span>` : '',
    post.period ? `<span>${esc(post.period)}</span>` : '',
  ].filter(Boolean).join('<span aria-hidden="true"> · </span>');
  const coverInCard = post.type === 'review' && products.length === 1 && !products[0].photo_id;
  const tags = splitTags(post.keywords);
  const qa = faq || faqItems(post, lang);
  return `<article class="post" data-post="${post.id || 0}">
    ${preview ? `<div class="preview-bar">${esc(T.preview)}</div>` : ''}
    ${post.type === 'review' && products.some(linkable) ? `<p class="ad-top" role="note"><strong>${lang === 'ko' ? '[광고]' : '[AD]'}</strong> ${esc(T.coupangSentence)}</p>` : ''}
    <nav class="crumb" aria-label="breadcrumb">${crumbs}</nav>
    <h1 class="post-title">${esc(post.title)}</h1>
    <div class="post-meta">${meta}</div>
    ${lang !== 'ko' && T.mtNotice ? `<p class="mt-note">${esc(T.mtNotice)} <a href="${esc(postPath(post))}" hreflang="ko">${esc(T.mtOriginal)}</a></p>` : ''}
    ${disclosureBox(T, post, products)}
    ${summaryBox(T, post, lang)}
    ${post.cover_id && !coverInCard ? `<figure class="cover">${photo(post.cover_id, post.title, '', true)}</figure>` : ''}
    ${products.length > 1 ? compareTable(T, products) : products.map((x) => pickCard(T, x, post, lang)).join('')}
    <div class="prose">${renderMarkdown(post.body)}</div>
    ${products.length > 1 ? `<h2 class="pk-hd">${esc(T.perItem)}</h2>${products.map((x) => pickCard(T, x, post, lang)).join('')}` : ''}
    ${post.type === 'review' && post.downside ? `<aside class="downside"><h2>${esc(T.downside)}</h2><div>${renderMarkdown(post.downside)}</div></aside>` : ''}
    ${post.type === 'review' ? followupSection(T, products, lang) : ''}
    ${buySection(T, products)}
    ${faqSection(T, qa)}
    ${tags.length ? `<section class="tags"><h2 class="sr">${esc(T.tagsTitle)}</h2><div class="chips">${tagChips(tags, lang)}</div></section>` : ''}
    <div id="read-end" aria-hidden="true"></div>
    ${related.length ? `<section class="sec rel"><div class="sec-hd"><h2>${esc(post.type === 'review' ? T.related : T.relatedDiary)}</h2></div><ul class="rows">${related.map((p) => postRow(T, p, lang)).join('')}</ul></section>` : ''}
    ${lang === 'ko' && post.type === 'review' && !preview ? partnerBand('post') : ''}
  </article>`;
}

export async function postPage(request, env, lang, type, id, slugInUrl) {
  const T = tr(lang);
  const post = await loadPost(env, id, { lang });
  if (!post || post.type !== type) return null;
  const origin = new URL(request.url).origin;
  // 번역이 없는 글은 한국어 화면으로 보내요.
  if (lang !== 'ko' && !post.translated) return Response.redirect(origin + postPath(post), 302);
  const canonicalPath = postPath(post);
  if ((slugInUrl || '') !== (post.slug || '')) return Response.redirect(origin + lp(lang, canonicalPath), 301);
  const [{ posts: related }, alternates] = await Promise.all([
    listPosts(env, { type, category: type === 'review' ? post.category : '', limit: 3, exclude: post.id, lang }),
    translatedLangs(env, 'post', post.id),
  ]);
  const products = post.products || [];
  const firstPhoto = post.cover_id || (products.find((x) => x.photo_id) || {}).photo_id || '';
  const sum = summaryLines(post, lang);
  const description = (post.summary || sum.slice(0, 2).join(' ') || plainText(post.body, 150) || texts(lang).description).slice(0, 180);
  const faq = faqItems(post, lang);
  const tags = splitTags(post.keywords);
  const crumbs = type === 'review'
    ? [[T.crumbHome, lp(lang, '/')], [T.reviewsTitle, lp(lang, '/review')], ...(post.category ? [[T.cats[post.category], lp(lang, `/review/${post.category}`)]] : []), [post.title, '']]
    : [[T.crumbHome, lp(lang, '/')], [T.diaryTitle, lp(lang, '/diary')], [post.title, '']];
  return page(request, {
    lang, title: post.title, description, path: canonicalPath, alternates,
    image: firstPhoto ? `/img/${firstPhoto}` : '', type: 'article',
    keywords: [...tags, ...products.map((x) => x.name), T.cats[post.category] || '', post.item, texts(lang).name].filter(Boolean).join(', '),
    article: { published: post.publish_at, modified: [post.refreshed_at, post.updated_at, post.publish_at].filter(Boolean).sort().pop(), section: T.cats[post.category] || '', tags },
    nav: type === 'review' ? '/review' : '/diary',
    body: `<div class="wrap wrap-r">${reviewArticle(post, related, { lang, faq })}</div>`,
    jsonld: postLd(request, post, lang, { description, image: firstPhoto ? `/img/${firstPhoto}` : '', crumbs, faq }),
  });
}

// ───────── 살림 일기 ─────────
export async function diaryListPage(request, env, lang) {
  const T = tr(lang);
  const url = new URL(request.url);
  const pageNo = Math.max(1, Math.min(500, Number(url.searchParams.get('page')) || 1));
  const { posts, more } = await listPosts(env, { type: 'diary', limit: PER_PAGE, offset: (pageNo - 1) * PER_PAGE, lang });
  const body = `<div class="wrap">
    <header class="pg-hd"><h1>${esc(T.diaryTitle)}</h1><p>${esc(T.diarySub)}</p></header>
    ${posts.length ? `<ul class="rows rows-lg">${posts.map((p) => postRow(T, p, lang)).join('')}</ul>` : emptyBox(T.emptyDiary)}
    ${pager(T, lp(lang, '/diary'), pageNo, more)}
  </div>`;
  const b = siteUrl(request);
  return page(request, {
    lang, title: T.diaryTitle, path: '/diary', query: pageNo > 1 ? `?page=${pageNo}` : '', body, nav: '/diary', description: T.diaryDesc, noindex: !posts.length,
    jsonld: { '@context': 'https://schema.org', '@graph': [crumbLd(b, [[T.crumbHome, lp(lang, '/')], [T.diaryTitle, '']]), itemListLd(b, posts, lang)] },
  });
}

// ───────── 준비물 목록 ─────────
export async function listIndexPage(request, env, lang) {
  const T = tr(lang);
  const lists = await publishedLists(env, lang);
  const body = `<div class="wrap">
    <header class="pg-hd"><h1>${esc(T.lists)}</h1><p>${esc(T.listSub)}</p></header>
    ${lists.length ? `<div class="bands">${lists.map((l) => `<a class="band" href="${esc(lp(l.translated ? lang : 'ko', listPath(l)))}"${l.translated ? '' : ' lang="ko"'}><b>${esc(l.title)}</b><span>${esc(T.listCount(l.n))}${l.intro ? ' · ' + esc(plainText(l.intro, 50)) : ''} →</span></a>`).join('')}</div>` : emptyBox(T.emptyLists)}
  </div>`;
  return page(request, { lang, title: T.lists, path: '/list', body, nav: '/list', description: T.listDesc, noindex: !lists.length });
}

export async function listPage(request, env, lang, key) {
  const T = tr(lang);
  const list = await loadList(env, key, { lang });
  if (!list) return null;
  const origin = new URL(request.url).origin;
  if (lang !== 'ko' && !list.translated) return Response.redirect(origin + listPath(list), 302);
  if (list.slug && key !== list.slug) return Response.redirect(origin + lp(lang, listPath(list)), 301);
  const groups = [];
  for (const it of list.items) {
    let g = groups.find((x) => x.name === it.grp);
    if (!g) { g = { name: it.grp, items: [] }; groups.push(g); }
    g.items.push(it);
  }
  const counts = Object.keys(T.listStates).map((k) => [k, list.items.filter((i) => i.state === k).length]);
  const alternates = await translatedLangs(env, 'list', list.id);
  const body = `<div class="wrap wrap-r">
    <article class="post list-page" data-list="${esc(list.slug || String(list.id))}" data-confirm="${esc(T.clearConfirm)}">
      <nav class="crumb" aria-label="breadcrumb"><a href="${lp(lang, '/list')}">${esc(T.lists)}</a></nav>
      <h1 class="post-title">${esc(list.title)}</h1>
      <div class="post-meta"><time datetime="${esc(list.updated_at)}">${esc(T.edited(fmtDateL(list.updated_at, lang)))}</time></div>
      ${lang !== 'ko' && T.mtNotice ? `<p class="mt-note">${esc(T.mtNotice)} <a href="${esc(listPath(list))}" hreflang="ko">${esc(T.mtOriginal)}</a></p>` : ''}
      ${list.intro ? `<div class="prose">${renderMarkdown(list.intro)}</div>` : ''}
      <div class="chips list-filter" role="group">
        <button type="button" class="chip on" data-f="">${esc(T.all)} ${list.items.length}</button>
        ${counts.filter(([, n]) => n).map(([k, n]) => `<button type="button" class="chip" data-f="${k}">${esc(T.listStates[k])} ${n}</button>`).join('')}
      </div>
      ${groups.map((g) => `<section class="lg">
        ${g.name ? `<h2>${esc(g.name)}</h2>` : ''}
        <ul class="li">${g.items.map((it) => `<li data-state="${esc(it.state)}">
          <label class="li-main"><input type="checkbox" data-k="${it.id}"><span class="li-name">${esc(it.name)}</span></label>
          <span class="b b-st-${esc(it.state)}">${esc(T.listStates[it.state] || '')}</span>
          ${it.note ? `<p class="li-note">${esc(it.note)}</p>` : ''}
          ${it.post_id && it.post_live ? `<a class="li-link" href="${esc(lp(lang, postPath({ type: it.post_type, id: it.post_id, slug: it.post_slug })))}">${esc(it.post_type === 'diary' ? T.seeDiary : T.seeReview)}</a>` : ''}
        </li>`).join('')}</ul>
      </section>`).join('')}
      <div class="list-foot">
        <p class="hint">${esc(T.listHint)}</p>
        <div class="list-btns"><button type="button" class="btn btn-line" data-act="print">${esc(T.print)}</button><button type="button" class="btn btn-ghost" data-act="clear">${esc(T.clearChecks)}</button></div>
      </div>
    </article>
  </div>`;
  const b = siteUrl(request);
  return page(request, {
    lang, title: list.title, path: listPath(list), body, nav: '/list', alternates,
    description: plainText(list.intro, 150) || T.listDescOf(list.title),
    jsonld: { '@context': 'https://schema.org', '@graph': [
      crumbLd(b, [[T.crumbHome, lp(lang, '/')], [T.lists, lp(lang, '/list')], [list.title, '']]),
      { '@type': 'ItemList', name: list.title, numberOfItems: list.items.length, itemListElement: list.items.slice(0, 100).map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: `${it.name} (${T.listStates[it.state] || ''})` })) },
    ] },
  });
}

// ───────── 키워드(태그), 검색 ─────────
export async function tagPage(request, env, lang, tag) {
  const T = tr(lang);
  const posts = await postsByTag(env, tag, lang);
  if (!posts.length) return null;
  const b = siteUrl(request);
  const body = `<div class="wrap">
    <header class="pg-hd"><h1>${esc(T.tagTitle(tag))}</h1><p>${esc(T.tagDesc(tag, posts.length))}</p></header>
    <div class="grid">${posts.map((p) => postCard(T, p, lang)).join('')}</div>
  </div>`;
  return page(request, {
    lang, title: T.tagTitle(tag), description: T.tagDesc(tag, posts.length), path: tagPath(tag), body, alternates: [lang],
    keywords: `${tag}, ${texts(lang).name}`,
    jsonld: { '@context': 'https://schema.org', '@graph': [crumbLd(b, [[T.crumbHome, lp(lang, '/')], [`#${tag}`, '']]), itemListLd(b, posts, lang)] },
  });
}

export async function searchPage(request, env, lang) {
  const T = tr(lang);
  const q = (new URL(request.url).searchParams.get('q') || '').trim().slice(0, 60);
  const [posts, tags, guides] = await Promise.all([q ? searchPosts(env, q, lang) : [], allTags(env, lang), q && lang === 'ko' ? searchGuides(env, q) : []]);
  const total = posts.length + guides.length;
  const body = `<div class="wrap" data-search="${esc(q)}">
    <header class="pg-hd"><h1>${esc(T.searchTitle)}</h1><p>${esc(q ? (total ? T.searchResult(q, total) : T.searchEmpty(q)) : (lang === 'ko' ? '지원금, 생활꿀팁, 서식, 리뷰를 한 번에 찾아요.' : T.searchHint))}</p></header>
    ${searchForm(T, lang, q)}
    ${guides.length ? `<section class="sec"><div class="sec-hd"><h2>정보 글 ${guides.length}편</h2></div><div class="ggrid">${guides.map((g) => guideCard(g)).join('')}</div></section>` : ''}
    ${posts.length ? `${guides.length ? `<section class="sec"><div class="sec-hd"><h2>리뷰와 일기 ${posts.length}편</h2></div>` : ''}<div class="grid">${posts.map((p) => postCard(T, p, lang)).join('')}</div>${guides.length ? '</section>' : ''}` : ''}
    ${tags.length ? `<section class="sec"><div class="sec-hd"><h2>${esc(T.keywords)}</h2></div><div class="chips">${tagChips(tags.slice(0, 30).map((t) => t.tag), lang)}</div></section>` : ''}
  </div>`;
  return page(request, { lang, title: T.searchTitle, path: '/search', body, noindex: true });
}

// ───────── 소개와 안내 ─────────
export function aboutPage(request, lang) {
  const T = tr(lang); const A = T.about;
  const b = siteUrl(request);
  const body = `<div class="wrap wrap-r">
  <article class="post">
    <h1 class="post-title">${esc(A.title)}</h1>
    <div class="prose">
      <p class="lead">${esc(A.lead)}</p>
      <p>${esc(A.intro)}</p>
      <h2>${esc(A.h_rules)}</h2>
      <ol class="rules rules-lg">${T.principles.map(([t, d]) => `<li><b>${esc(t)}</b> ${esc(d)}</li>`).join('')}</ol>
      <h2>${esc(A.h_verdict)}</h2>
      <p>${esc(A.verdictIntro)}</p>
      <ul class="legend">
        <li>${vBadge(T, 'buy')} <span>${esc(A.v_buy)}</span></li>
        <li>${vBadge(T, 'maybe')} <span>${esc(A.v_maybe)}</span></li>
        <li>${vBadge(T, 'no')} <span>${esc(A.v_no)}</span></li>
      </ul>
      <p>${esc(A.stageIntro)}</p>
      <ul class="legend">
        <li>${sBadge(T, 'first')} <span>${esc(A.s_first)}</span></li>
        <li>${sBadge(T, 'month')} <span>${esc(A.s_month)}</span></li>
        <li>${sBadge(T, 'six')} <span>${esc(A.s_six)}</span></li>
      </ul>
      <h2>${esc(A.h_checks)}</h2>
      <p>${esc(A.checks)}</p>
      ${lang === 'ko' ? `<h2>지원금·생활꿀팁·서식 글은 이렇게 써요</h2>
      <ol class="rules rules-lg">
        <li><b>공식 원문으로 확인해요.</b> 기관 공고, 법령, 서비스 안내를 보고 써요. 블로그나 카페 글은 출처로 쓰지 않아요.</li>
        <li><b>확인한 날짜를 적어요.</b> 모든 글에 확인일을 붙이고, 정해 둔 날이 되면 다시 확인해요.</li>
        <li><b>단정하지 않아요.</b> '누구나', '무조건' 같은 말 대신 어떤 조건을 확인해야 하는지 적어요.</li>
        <li><b>바뀌면 고쳐요.</b> 틀린 곳을 알려 주시면 확인해서 바로 고쳐요.</li>
        <li><b>신청은 공식 창구에서 해요.</b> 픽키맘은 신청을 대신하지 않고, 개인정보나 인증번호를 묻지 않아요.</li>
      </ol>
      <p>픽키맘은 정부·지자체·공공기관의 공식 사이트가 아니에요. 받을 수 있는지와 금액, 기한은 담당 기관에서 최종 확인해 주세요.</p>
      <h2>사진에 대해</h2>
      <p>정보 글과 첫 화면의 사진은 글의 분위기와 상황을 보여 주려고 AI로 연출한 이미지예요. 실제 인물이나 실제 서류가 아니에요. 리뷰의 제품 사진은 직접 찍은 사진만 써요.</p>` : ''}
      <h2>${esc(A.h_disc)}</h2>
      <p>${esc(A.disc)} <a href="${lp(lang, '/disclosure')}">${esc(A.discLink)}</a></p>
      <h2>${esc(A.h_not)}</h2>
      <p>${esc(A.not)}</p>
      ${lang === 'ko' ? `<h2>협찬·리뷰·제휴 문의</h2><p>가정에서 쓰는 제품과 서비스의 협찬 리뷰, 콘텐츠 제휴, 기관 협업 제안을 받아요. 진행 순서와 표시 원칙은 <a href="/partnership?from=about">협찬·리뷰·제휴 문의</a>에 정리해 두었어요.</p>` : `<p><a href="/partnership" hreflang="ko">Brand partnership inquiries (Korean page; English messages welcome)</a></p>`}
      ${SITE.contactEmail ? `<h2>${esc(A.h_contact)}</h2><p><a href="mailto:${esc(SITE.contactEmail)}">${esc(SITE.contactEmail)}</a></p>` : ''}
    </div>
    ${faqSection(T, A.faq.map(([q, a]) => ({ q, a })))}
  </article></div>`;
  return page(request, {
    lang, title: A.title, path: '/about', body, nav: '/about', description: A.desc,
    jsonld: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'AboutPage', name: A.title, url: b + lp(lang, '/about'), inLanguage: LANG_META[lang].html, about: { '@id': `${b}/#author` } },
      { '@type': 'Person', '@id': `${b}/#author`, name: SITE.siteName, alternateName: ['Picky Mom', '피키맘', 'pickymom'], description: A.intro, url: `${b}/about` },
      faqLd(A.faq.map(([q, a]) => ({ q, a }))),
    ] },
  });
}

export function disclosurePage(request, lang) {
  const T = tr(lang); const D = T.disclosure;
  const body = `<div class="wrap wrap-r">
  <article class="post">
    <h1 class="post-title">${esc(D.title)}</h1>
    <div class="prose">
      <p class="lead">${esc(D.lead)}</p>
      <p>${esc(D.p1)}</p>
      <h2>${esc(D.h_where)}</h2>
      <ul>${D.where.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>
      <h2>${esc(D.h_how)}</h2>
      <p>${esc(D.how)}</p>
      <blockquote><p>${esc(T.coupangSentence)}</p></blockquote>
      <p>${esc(D.gift)}</p>
      <h2>${esc(D.h_indep)}</h2>
      <p>${esc(D.indep)}</p>
    </div>
  </article></div>`;
  return page(request, { lang, title: D.title, path: '/disclosure', body, description: D.desc, hreflang: ['ko'], noindex: lang !== 'ko' });
}

export function privacyPage(request, lang) {
  const T = tr(lang); const P = T.privacy;
  const body = `<div class="wrap wrap-r">
  <article class="post">
    <h1 class="post-title">${esc(P.title)}</h1>
    <div class="prose">
      <p class="lead">${esc(P.lead)}</p>
      ${P.sections.map(([h, t]) => `<h2>${esc(h)}</h2><p>${esc(t)}</p>`).join('')}
      ${SITE.contactEmail ? `<h2>${esc(P.h_contact)}</h2><p><a href="mailto:${esc(SITE.contactEmail)}">${esc(SITE.contactEmail)}</a></p>` : ''}
      <p class="muted">${esc(P.effective(fmtDayL(SITE.policyDate || kstDay(), lang)))}</p>
    </div>
  </article></div>`;
  return page(request, { lang, title: P.title, path: '/privacy', body, description: P.desc, hreflang: ['ko'], noindex: lang !== 'ko' });
}

export function notFoundPage(request, lang = 'ko') {
  const T = tr(lang);
  const body = `<div class="wrap wrap-r"><div class="nf">
    <p class="nf-code">404</p>
    <h1>${esc(T.nfTitle)}</h1>
    <p>${esc(T.nfText)}</p>
    <p><a class="btn" href="${lp(lang, '/')}">${esc(T.nfHome)}</a> <a class="btn btn-line" href="${lp(lang, '/review')}">${esc(T.nfReviews)}</a></p>
  </div></div>`;
  return page(request, { lang, title: T.nfTitle, path: '/', body, noindex: true });
}
