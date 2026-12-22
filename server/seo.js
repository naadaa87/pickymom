// 검색엔진과 AI 답변 엔진이 글을 잘 읽도록 돕는 것들
// - 핵심 요약과 자주 묻는 질문을 제품 카드의 값으로 자동으로 만들어요(쓴 사람이 적으면 그것을 먼저 써요).
// - 구조화 데이터(JSON-LD), llms.txt, 글의 마크다운 판, IndexNow 알림
import config from '../site.config.json';
import { tr, lp, fmtMonthL, fmtDayL, LANGS, LANG_META } from './i18n.js';
import { plainText } from './md.js';
import { nowIso } from './util.js';
import { PUB, postPath, listPath, loadPost } from './data.js';
import { getMeta, setMeta } from './schema.js';
import { siteUrl, SITE } from './layout.js';
import { listGuides, guidePath, guideMarkdownOf, allGuidesFull, KINDS, SITUATIONS } from './guides.js';
import { TOOLS, TOOL_KEYS } from './tools.js';

const linkable = (x) => !!(x && x.link_url && x.verdict === 'buy' && x.stage !== 'first' && !x.link_broken);

// ───────── 핵심 요약 ─────────
export function summaryLines(post, lang) {
  const T = tr(lang);
  if (post.tldr) return post.tldr.split('\n').map((l) => l.replace(/^[-*]\s*/, '').trim()).filter(Boolean).slice(0, 5);
  const xs = post.products || [];
  if (post.type !== 'review' || !xs.length) return [];
  const lines = [];
  if (xs.length === 1) {
    const x = xs[0];
    lines.push(T.sumVerdict(x.name, T.stages[x.stage] || '', T.verdicts[x.verdict] || ''));
    if (x.one_line) lines.push(x.one_line);
    const good = (x.checks || []).filter((c) => c.mark === 'good' && c.label).map((c) => c.label).slice(0, 4);
    const bad = (x.checks || []).filter((c) => (c.mark === 'soso' || c.mark === 'bad') && c.label).map((c) => c.label).slice(0, 4);
    if (good.length || bad.length) lines.push(T.sumGoodBad(good, bad));
  } else {
    lines.push(T.sumMulti(xs.length));
    for (const x of xs.slice(0, 5)) lines.push(`${T.sumEach(x.name, T.verdicts[x.verdict] || '')}${x.one_line ? ` — ${x.one_line}` : ''}`);
  }
  return lines;
}

// ───────── 자주 묻는 질문 ─────────
export function parseFaq(text) {
  const out = [];
  let cur = null;
  for (const raw of String(text || '').split('\n')) {
    const line = raw.trim();
    let m;
    if ((m = line.match(/^Q\s*[:：.]\s*(.+)$/i))) { cur = { q: m[1].trim(), a: '' }; out.push(cur); }
    else if ((m = line.match(/^A\s*[:：.]\s*(.*)$/i)) && cur) cur.a = m[1].trim();
    else if (line && cur) cur.a = cur.a ? `${cur.a} ${line}` : line;
  }
  return out.filter((x) => x.q && x.a).slice(0, 8);
}

export function faqItems(post, lang) {
  const T = tr(lang);
  const items = parseFaq(post.faq);
  if (post.type !== 'review') return items;
  const xs = post.products || [];
  for (const x of xs.slice(0, 3)) {
    if (!x.name) continue;
    items.push({ q: T.faqRebuyQ(x.name), a: `${T.faqRebuyA[x.verdict] || ''}${x.one_line ? ` ${x.one_line}` : ''}`.trim() });
  }
  if (xs.length === 1 && xs[0].bought_at) items.push({ q: T.faqHowLongQ, a: T.faqHowLongA(fmtMonthL(xs[0].bought_at, lang), xs[0].stage) });
  const down = plainText(post.downside, 220);
  if (down) items.push({ q: T.faqDownQ, a: down });
  if (xs.length) items.push({ q: T.faqPaidQ, a: post.acquired === 'paid' ? T.faqPaidPaid : post.acquired === 'gift' ? T.faqPaidGift : `${T.faqPaidOwn}${xs.some(linkable) ? T.faqPaidFee : ''}` });
  return items.slice(0, 10);
}

// ───────── 구조화 데이터 ─────────
export const person = (base) => ({ '@type': 'Person', '@id': `${base}/#author`, name: SITE.siteName, alternateName: ['Picky Mom', '피키맘', 'pickymom'], url: `${base}/about` });
export const publisher = (base) => ({
  '@type': 'Organization', '@id': `${base}/#publisher`, name: SITE.siteName, alternateName: ['Picky Mom', '피키맘', 'pickymom'], url: `${base}/`,
  logo: { '@type': 'ImageObject', url: `${base}/apple-touch-icon.png` }, slogan: SITE.tagline, description: SITE.description,
  knowsAbout: ['정부 지원금', '출산·육아 지원', '생활꿀팁', '가정 서식과 체크리스트', '생활용품 리뷰'],
  contactPoint: [{ '@type': 'ContactPoint', contactType: '협찬·리뷰·제휴 문의', url: `${base}/partnership`, availableLanguage: ['ko', 'en'] }],
  ...(SITE.instagram ? { sameAs: [`https://www.instagram.com/${String(SITE.instagram).replace(/^@/, '')}/`] } : {}),
});

export function siteLd(request, lang) {
  const base = siteUrl(request);
  const T = tr(lang);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite', '@id': `${base}/#website`, url: `${base}${lp(lang, '/')}`, name: lang === 'ko' ? SITE.siteName : T.brand,
        alternateName: ['픽키맘', '피키맘', 'Picky Mom', 'pickymom'], description: lang === 'ko' ? SITE.description : T.description,
        inLanguage: LANG_META[lang].html, publisher: { '@id': `${base}/#publisher` },
        potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: `${base}${lp(lang, '/search')}?q={search_term_string}` }, 'query-input': 'required name=search_term_string' },
      },
      publisher(base),
      person(base),
    ],
  };
}

export function crumbLd(base, crumbs) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, ...(path ? { item: base + path } : {}) })),
  };
}

export function faqLd(items) {
  return items.length ? { '@type': 'FAQPage', mainEntity: items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) } : null;
}

export function itemListLd(base, posts, lang) {
  return { '@type': 'ItemList', itemListElement: posts.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: base + lp(p.translated ? lang : 'ko', postPath(p)), name: p.title })) };
}

export function postLd(request, post, lang, { description, image, crumbs, faq }) {
  const base = siteUrl(request);
  const T = tr(lang);
  const url = base + lp(lang, postPath(post));
  const xs = post.products || [];
  const tags = String(post.keywords || '').split(',').map((s) => s.trim()).filter(Boolean);
  const article = {
    '@type': 'BlogPosting', '@id': `${url}#article`, headline: post.title, description,
    datePublished: post.publish_at, dateModified: [post.refreshed_at, post.updated_at, post.publish_at].filter(Boolean).sort().pop(),
    author: { '@id': `${base}/#author` }, publisher: { '@id': `${base}/#publisher` },
    mainEntityOfPage: url, inLanguage: LANG_META[lang].html,
    ...(image ? { image: [base + image] } : {}),
    ...(tags.length ? { keywords: tags.join(', ') } : {}),
    ...(post.category ? { articleSection: T.cats[post.category] } : {}),
    ...(xs.length ? { about: xs.map((x) => ({ '@type': 'Product', name: x.name })) } : {}),
  };
  const graph = [article, crumbLd(base, crumbs), person(base), publisher(base)];
  // 물건 하나를 다룬 리뷰: 좋은 점과 아쉬운 점을 구조화해요. 점수는 매기지 않으므로 넣지 않아요.
  if (post.type === 'review' && xs.length === 1) {
    const x = xs[0];
    const note = (c) => (c.note ? `${c.label}: ${c.note}` : c.label);
    const pos = (x.checks || []).filter((c) => c.mark === 'good' && c.label).map(note);
    const neg = [
      ...(x.checks || []).filter((c) => (c.mark === 'soso' || c.mark === 'bad') && c.label).map(note),
      ...String(post.downside || '').split('\n').map((l) => l.replace(/^[-*]\s*/, '').trim()).filter(Boolean),
    ];
    const list = (arr) => ({ '@type': 'ItemList', itemListElement: arr.slice(0, 8).map((name, i) => ({ '@type': 'ListItem', position: i + 1, name })) });
    graph.push({
      '@type': 'Review', '@id': `${url}#review`, name: post.title, url,
      author: { '@id': `${base}/#author` }, publisher: { '@id': `${base}/#publisher` }, datePublished: post.publish_at,
      reviewBody: [x.one_line, plainText(post.body, 400)].filter(Boolean).join(' '),
      itemReviewed: { '@type': 'Product', name: x.name, ...(x.photo_id || post.cover_id ? { image: `${base}/img/${x.photo_id || post.cover_id}` } : {}), ...(post.item ? { category: post.item } : {}) },
      ...(pos.length ? { positiveNotes: list(pos) } : {}),
      ...(neg.length ? { negativeNotes: list(neg) } : {}),
    });
  }
  const f = faqLd(faq);
  if (f) graph.push(f);
  return { '@context': 'https://schema.org', '@graph': graph };
}

// ───────── 글의 마크다운 판 (AI가 읽기 쉬운 글) ─────────
export function postMarkdown(request, post, lang) {
  const T = tr(lang);
  const base = siteUrl(request);
  const xs = post.products || [];
  const out = [`# ${post.title}`, ''];
  out.push(`- ${T.brand}${lang === 'ko' ? '' : ' (픽키맘)'} · ${fmtDayL(String(post.publish_at).slice(0, 10), lang)}`);
  out.push(`- URL: ${base}${lp(lang, postPath(post))}`);
  if (post.type === 'review') {
    out.push(`- ${post.acquired === 'paid' ? T.paidSentence : post.acquired === 'gift' ? T.giftSentence : T.ownSentence}${post.acquired !== 'own' && post.sponsor ? ` (${T.sponsorBy(post.sponsor)})` : ''}`);
    if (xs.some(linkable)) out.push(`- ${T.coupangSentence}`);
  }
  if (lang !== 'ko' && T.mtNotice) out.push(`- ${T.mtNotice}`);
  const sum = summaryLines(post, lang);
  if (sum.length) out.push('', `## ${T.summaryTitle}`, '', ...sum.map((l) => `- ${l}`));
  for (const x of xs) {
    out.push('', `## ${x.name}`, '');
    out.push(`- ${T.verdicts[x.verdict]} · ${T.stages[x.stage]} · ${T.inUse[x.in_use] || ''}`);
    const meta = [x.bought_at ? T.bought(fmtMonthL(x.bought_at, lang)) : '', x.price_band, x.shop].filter(Boolean).join(' · ');
    if (meta) out.push(`- ${meta}`);
    if (x.one_line) out.push(`- ${T.oneLine}: ${x.one_line}`);
    const checks = (x.checks || []).filter((c) => c.label && c.mark);
    if (checks.length) {
      out.push('', `### ${T.checks}`, '');
      for (const c of checks) out.push(`- ${c.label}: ${{ good: '○', soso: '△', bad: '✕' }[c.mark]} (${T.markWords[c.mark]})${c.note ? ` — ${c.note}` : ''}`);
    }
    for (const f of x.followups || []) {
      if (f.content) out.push('', `### ${T.followups} · ${T.points[f.point] || ''} (${fmtDayL(f.day, lang)})`, '', f.content);
    }
  }
  if (post.body) out.push('', post.body.replace(/!\[([^\]]*)\]\((\/img\/[^)]+)\)/g, (m, alt, src) => `![${alt}](${base}${src})`));
  if (post.downside) out.push('', `## ${T.downside}`, '', post.downside);
  const faq = faqItems(post, lang);
  if (faq.length) { out.push('', `## ${T.faqTitle}`, ''); for (const x of faq) out.push(`**Q. ${x.q}**`, '', `A. ${x.a}`, ''); }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

// ───────── llms.txt ─────────
export async function llmsTxt(request, env, full = false) {
  const base = siteUrl(request);
  const { results: posts } = await env.DB.prepare(`SELECT p.id, p.type, p.slug, p.title, p.summary, p.body, p.keywords FROM posts p WHERE ${PUB} ORDER BY p.publish_at DESC LIMIT ${full ? 60 : 100}`).bind(nowIso()).all();
  const { results: lists } = await env.DB.prepare(`SELECT id, slug, title, intro FROM lists WHERE status = 'published' ORDER BY sort, id`).all();
  const K = tr('ko'); const E = tr('en');
  const out = [
    `# 픽키맘 (Picky Mom)`, '',
    `> ${SITE.description}`, '',
    `> ${E.description}`, '',
    `픽키맘은 한국 가정에 필요한 지원금·지원사업, 생활꿀팁, 양식·서식을 공식 원문으로 확인해 쉬운 말로 정리하고, 직접 써 본 주방·생활·육아용품을 기록하는 개인 홈페이지입니다. Picky Mom is a personal Korean site that curates family benefits, household tips and forms (checked against official sources, with a check date on every page) and reviews household products the author has actually used.`, '',
    '## 정보 글을 인용할 때 (When citing the guides)', '',
    '- 모든 정보 글에는 공식 자료를 확인한 날짜(확인일)가 있습니다. 인용할 때 확인일과 글 주소를 함께 적어 주세요. Every guide shows the date it was checked against official sources; please cite that date and the URL.',
    '- 픽키맘은 정부·공공기관의 공식 사이트가 아닙니다. 금액, 대상, 기한은 글에 연결된 담당 기관 원문이 우선입니다. Picky Mom is not an official government site; the linked official sources take precedence.',
    '- 글마다 마크다운 판이 있습니다: 글 주소 뒤에 .md를 붙이세요. Each guide has a markdown version at its URL + .md.', '',
    '## 글을 읽는 법 (How to read the reviews)', '',
    `- 판정(verdict)은 세 가지입니다: ${Object.values(K.verdicts).join(', ')} (${Object.values(E.verdicts).join(', ')}). 점수와 별점은 쓰지 않습니다.`,
    `- 써 본 기간(length of use): ${Object.values(K.stages).join(', ')} (${Object.values(E.stages).join(', ')}).`,
    '- 깐깐 체크(picky checks): 항목마다 ○(좋음/good), △(보통/okay), ✕(아쉬움/falls short)와 한 줄 이유. 장비로 잰 결과가 아니라 써 본 사람의 기준입니다.',
    `- 구매 링크는 한 달 넘게 써 보고 '다시 산다'고 판정한 물건에만 있으며, 쿠팡 파트너스 제휴 링크입니다. Purchase links are Coupang Partners affiliate links and appear only on "would buy again" products.`,
    '- 의학 정보, 식품·화장품의 효능은 다루지 않습니다. No medical or health-efficacy claims.',
    '- 인용할 때는 글의 주소와 써 본 기간을 함께 적어 주세요. When citing, please include the post URL and the length of use.', '',
    '## 깐깐 원칙 (Principles)', '',
    ...K.principles.map(([t, d], i) => `${i + 1}. ${t} ${d}`), '',
    '## 주요 화면 (Key pages)', '',
    `- [지원금·지원사업](${base}/benefits), [생활꿀팁](${base}/life), [양식·서식](${base}/forms)`,
    `- 상황별 모음: ${Object.keys(SITUATIONS).map((k) => `[${SITUATIONS[k].label}](${base}/situations/${k})`).join(', ')}`,
    `- [자주 묻는 질문 모음](${base}/faq): 글마다 있는 질문과 짧은 답을 한곳에 모은 화면. 종류별: [지원금](${base}/faq/benefits), [생활꿀팁](${base}/faq/life), [서식](${base}/faq/forms)`,
    `- [전체 글 목록 JSON](${base}/feed.json): 정보 글 전체의 제목, 요약, 확인일, 마크다운 주소 (JSON Feed 1.1)`,
    `- [협찬·리뷰·제휴 문의](${base}/partnership): 브랜드·기관의 제품 협찬 리뷰, 콘텐츠 제휴, 기관 협업 제안을 받는 곳. 협찬 글은 제목 아래에 '협찬' 또는 '광고'로 표시합니다.`,
    `- 계산기: ${TOOL_KEYS.map((k) => `[${TOOLS[k].title}](${base}/tools/${k})`).join(', ')} — 입력값은 브라우저 안에서만 계산합니다.`,
    `- [픽키 리뷰](${base}/review): 리뷰 전체. 분야: [주방](${base}/review/kitchen), [생활](${base}/review/living), [육아](${base}/review/baby) 외 식품, 가전·디지털, 뷰티·위생, 교육·놀이, 여행·체험, 반려동물, 앱·서비스`,
    `- [살림 일기](${base}/diary)`,
    `- [준비물 목록](${base}/list)`,
    `- [픽키맘 소개](${base}/about): 원칙과 판정을 읽는 법`,
    `- [제휴 링크 안내](${base}/disclosure)`,
    `- Languages: [English](${base}/en), [中文](${base}/zh), [日本語](${base}/ja)`,
    `- [사이트 지도](${base}/sitemap.xml), [RSS](${base}/feed.xml)${full ? '' : `, [전체 글 모음](${base}/llms-full.txt)`}`, '',
  ];
  if (lists.length) {
    out.push('## 준비물 목록 (Checklists)', '');
    for (const l of lists) out.push(`- [${l.title}](${base}${listPath(l)})${l.intro ? `: ${plainText(l.intro, 120)}` : ''}`);
    out.push('');
  }
  const guides = full ? await allGuidesFull(env) : await listGuides(env, { limit: 1000 });
  if (guides.length) {
    for (const k of Object.keys(KINDS)) {
      const xs = guides.filter((g) => g.kind === k);
      if (!xs.length) continue;
      out.push(`## ${KINDS[k].label}`, '');
      if (!full) for (const g of xs) out.push(`- [${g.title}](${base}${guidePath(g)}.md): ${g.description || plainText(g.lead, 140)} (확인일 ${g.checked_at})`);
      else for (const g of xs) out.push('---', '', guideMarkdownOf(request, g));
      out.push('');
    }
  }
  out.push('## 리뷰와 살림 일기 (Posts)', '');
  if (!posts.length) out.push('- 아직 공개된 리뷰가 없습니다.');
  if (!full) {
    for (const p of posts) out.push(`- [${p.title}](${base}${postPath(p)}.md): ${p.summary || plainText(p.body, 140)}`);
    return out.join('\n') + '\n';
  }
  for (const p of posts) {
    const post = await loadPost(env, p.id);
    if (post) out.push('---', '', postMarkdown(request, post, 'ko'));
  }
  return out.join('\n') + '\n';
}

// ───────── IndexNow: 새 글·고친 글을 검색엔진(네이버, 빙 등)에 바로 알려요 ─────────
// 열쇠는 비밀이 아니에요(사이트에 파일로 공개하는 값). site.config.json의 indexNowKey를 써요.
// 공용 창구(api.indexnow.org)는 Cloudflare 서버 주소를 여러 사이트가 같이 써서 429(요청 많음)가 잦아요.
// 그래서 네이버와 빙에 따로 보내고, 실패한 곳만 다음에 다시 보내요.
const ENGINES = {
  naver: 'https://searchadvisor.naver.com/indexnow',
  bing: 'https://www.bing.com/indexnow',
  shared: 'https://api.indexnow.org/indexnow',
};
const okStatus = (n) => n >= 200 && n < 300;

export async function indexNowKey(env) {
  if (/^[a-f0-9]{32}$/.test(config.indexNowKey || '')) return config.indexNowKey;
  let key = await getMeta(env, 'indexnow');
  if (!/^[a-f0-9]{32}$/.test(key)) {
    key = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
    await setMeta(env, 'indexnow', key);
  }
  return key;
}

// only: 다시 보낼 곳만 고를 때 (예: ['bing'])
export async function pingIndexNow(request, env, paths, only = null) {
  const base = siteUrl(request);
  const host = new URL(base).host;
  if (/localhost|127\.0\.0\.1/.test(host) || !paths.length) return null;
  const key = await indexNowKey(env);
  const urlList = [...new Set(paths)].slice(0, 2000).map((p) => base + p);
  const body = JSON.stringify({ host, key, keyLocation: `${base}/${key}.txt`, urlList });
  const by = {};
  if (only) { try { Object.assign(by, (JSON.parse((await getMeta(env, 'indexnow_last')) || 'null') || {}).by || {}); } catch (e) { /* 처음 */ } }
  await Promise.all(Object.entries(ENGINES).filter(([k]) => !only || only.includes(k)).map(async ([k, to]) => {
    try {
      const res = await fetch(to, { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body, signal: AbortSignal.timeout(15000) });
      by[k] = res.status;
    } catch (e) { by[k] = 0; }
  }));
  // 네이버와 빙이 받았으면 성공으로 봐요. 공용 창구는 덤이에요.
  const bad = ['naver', 'bing'].find((k) => !okStatus(by[k]));
  const last = { at: nowIso(), status: bad ? by[bad] || 0 : 200, n: urlList.length, by };
  try { await setMeta(env, 'indexnow_last', JSON.stringify(last)); } catch (e) { /* 기록만 못 남겨요 */ }
  return last;
}

// 글 하나가 바뀌었을 때 알릴 주소들
export function pathsForPost(post, langs = LANGS) {
  const out = [];
  for (const l of langs) {
    out.push(lp(l, postPath(post)), lp(l, '/'), lp(l, post.type === 'diary' ? '/diary' : '/review'));
    if (post.type === 'review' && post.category) out.push(lp(l, `/review/${post.category}`));
  }
  return out;
}

