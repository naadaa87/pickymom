// 사이트 지도, RSS, robots.txt
import { esc, nowIso } from './util.js';
import { SHELF_KEYS } from './mall.js';
import { siteUrl, SITE } from './layout.js';
import { PUB, postPath, listPath, allTags, tagPath } from './data.js';
import { plainText } from './md.js';
import { LANGS, FOREIGN, LANG_META, lp } from './i18n.js';
import { listGuides, guidePath, bodyOf, KINDS, SITUATION_KEYS, SITUATIONS } from './guides.js';
import { TOOL_KEYS } from './tools.js';
import { TOPIC_KEYS, topicCodes, topicsOf, TOPICS } from './topics.js';
import { GUIDE_SEO } from './guide-seo.js';
import { renderMarkdown } from './md.js';
import { RT } from './runtime.js';

import { CATS as CAT_MAP } from './labels.js';

export async function sitemap(request, env) {
  const base = siteUrl(request);
  const now = nowIso();
  const [{ results: posts }, { results: lists }, { results: trs }, tagsKo] = await Promise.all([
    env.DB.prepare(`SELECT p.id, p.type, p.slug, p.title, p.cover_id, p.publish_at, p.updated_at, p.refreshed_at FROM posts p WHERE ${PUB} ORDER BY p.publish_at DESC LIMIT 5000`).bind(now).all(),
    env.DB.prepare(`SELECT id, slug, updated_at FROM lists WHERE status = 'published'`).all(),
    env.DB.prepare(`SELECT kind, ref_id, lang FROM tr WHERE field = 'title' AND kind IN ('post', 'list') AND value <> ''`).all(),
    allTags(env, 'ko'),
  ]);
  const guides = await listGuides(env, {});
  const day = (iso) => (iso ? String(iso).slice(0, 10) : '');
  const langsOf = (kind, id) => ['ko', ...FOREIGN.filter((l) => trs.some((t) => t.kind === kind && t.ref_id === id && t.lang === l))];
  const entry = (path, langs, lastmod = '', image = '') => langs.map((l) => `  <url><loc>${esc(base + lp(l, path))}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}${
    langs.length > 1 ? langs.map((a) => `<xhtml:link rel="alternate" hreflang="${LANG_META[a].hreflang}" href="${esc(base + lp(a, path))}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${esc(base + path)}"/>` : ''}${
    image ? `<image:image><image:loc>${esc(base + image)}</image:loc></image:image>` : ''}</url>`).join('\n');
  const { results: usedCats } = await env.DB.prepare(`SELECT DISTINCT p.category AS c FROM posts p WHERE p.type = 'review' AND ${PUB}`).bind(now).all();
  const CATS = usedCats.map((r) => r.c).filter((c) => CAT_MAP[c]);
  // 아직 글이 없는 화면(리뷰, 일기, 준비물 목록)은 사이트 지도에서도 빼요. 글이 생기면 저절로 들어와요.
  const has = (t) => posts.some((p) => p.type === t);
  const newest = guides.length ? day(guides.map((g) => g.checked_at).sort().pop()) : '';
  const topicDay = (k) => { const cs = new Set(topicCodes(k)); return day(guides.filter((g) => cs.has(g.code)).map((g) => g.checked_at).sort().pop()); };
  const fixed = [['/', LANGS], ...(has('review') ? [['/review', LANGS], ...CATS.map((k) => [`/review/${k}`, LANGS])] : []), ...(has('diary') ? [['/diary', LANGS]] : []),
    ...(lists.length ? [['/list', LANGS]] : []), ['/about', LANGS], ['/disclosure', ['ko']], ['/privacy', ['ko']]];
  const latest = posts.length ? day([posts[0].refreshed_at, posts[0].updated_at, posts[0].publish_at].filter(Boolean).sort().pop()) : '';
  const parts = [
    ...fixed.map(([p, ls]) => entry(p, ls, p === '/' ? [latest, newest].sort().pop() : ['/review', '/diary'].includes(p) ? latest : '')),
    entry('/topics', ['ko'], newest), ...TOPIC_KEYS.map((k) => entry(`/topics/${k}`, ['ko'], topicDay(k))),
    ...posts.map((p) => entry(postPath(p), langsOf('post', p.id), day([p.refreshed_at, p.updated_at, p.publish_at].filter(Boolean).sort().pop()), p.cover_id ? `/img/${p.cover_id}` : '')),
    ...lists.map((l) => entry(listPath(l), langsOf('list', l.id), day(l.updated_at))),
    ...tagsKo.filter((t) => t.n >= 2).slice(0, 300).map((t) => entry(tagPath(t.tag), ['ko'])),
    ...Object.values(KINDS).map((K) => entry(K.path, ['ko'], guides.length ? day(guides.map((g) => g.checked_at).sort().pop()) : '')),
    ...SITUATION_KEYS.map((k) => entry(`/situations/${k}`, ['ko'], day(guides.filter((g) => g.sits.includes(k)).map((g) => g.checked_at).sort().pop()))),
    entry('/partnership', ['ko']),
    entry('/mall', ['ko'], '2026-12-22'), ...SHELF_KEYS.map((k) => entry(`/mall/${k}`, ['ko'], '2026-12-22')),
    entry('/faq', ['ko']), entry('/faq/benefits', ['ko']), entry('/faq/life', ['ko']), entry('/faq/forms', ['ko']),
    entry('/tools', ['ko']),
    ...TOOL_KEYS.map((k) => entry(`/tools/${k}`, ['ko'])),
    ...guides.map((g) => entry(guidePath(g), ['ko'], day(g.checked_at), g.photo ? `/photos/${g.photo}.webp` : '')),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${parts.filter(Boolean).join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=1800' } });
}

export async function rss(request, env) {
  const base = siteUrl(request);
  const { results: posts } = await env.DB.prepare(`SELECT p.id, p.type, p.slug, p.title, p.summary, p.body, p.keywords, p.publish_at FROM posts p WHERE ${PUB} ORDER BY p.publish_at DESC LIMIT 30`).bind(nowIso()).all();
  const rfc = (iso) => new Date(iso).toUTCString();
  // 새로 쓰거나 다시 확인한 글부터 서른 편, 본문까지 담아요(네이버·다음은 RSS의 본문도 읽어요)
  const { results: gs } = await env.DB.prepare(`SELECT * FROM guides WHERE status = 'published' ORDER BY checked_at DESC, sort DESC, id DESC LIMIT 30`).all();
  const guides = gs.map((g) => ({ title: g.title, link: guidePath(g), date: `${String(g.checked_at || g.created_at).slice(0, 10)}T00:00:00+09:00`, desc: g.description || g.lead, cat: KINDS[g.kind].label, tags: topicsOf(g.code).map((t) => TOPICS[t].label), html: `<p>${esc(g.lead)}</p>${renderMarkdown(bodyOf(g)).replace(/(href|src)="\/(?!\/)/g, `$1="${base}/`)}` }));
  const items = [
    ...posts.map((p) => ({ title: p.title, link: postPath(p), date: p.publish_at, desc: p.summary || plainText(p.body, 200), cats: String(p.keywords || '').split(',').map((t) => t.trim()).filter(Boolean) })),
    ...guides.map((g) => ({ ...g, cats: [g.cat, ...g.tags] })),
  ].sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 40);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
<channel>
  <title>${esc(SITE.siteName)}</title>
  <link>${esc(base)}/</link>
  <atom:link href="${esc(base)}/feed.xml" rel="self" type="application/rss+xml"/>
  <description>${esc(SITE.description)}</description>
  <language>ko</language>
${items.length ? `  <lastBuildDate>${rfc(items[0].date)}</lastBuildDate>\n` : ''}${items.map((p) => `  <item>
    <title>${esc(p.title)}</title>
    <link>${esc(base + p.link)}</link>
    <guid isPermaLink="true">${esc(base + p.link)}</guid>
    <pubDate>${rfc(p.date)}</pubDate>
    <description>${esc(p.desc)}</description>${p.html ? `\n    <content:encoded><![CDATA[${p.html.replace(/]]>/g, ']]&gt;')}]]></content:encoded>` : ''}
${p.cats.map((t) => `    <category>${esc(t)}</category>`).join('\n')}
  </item>`).join('\n')}
</channel>
</rss>`;
  return new Response(xml, { headers: { 'content-type': 'application/rss+xml; charset=utf-8', 'cache-control': 'public, max-age=1800' } });
}

// 검색 로봇과 AI 답변 엔진의 로봇을 모두 받아요. 관리 화면과 API만 막아요.
const WELCOME = ['Googlebot', 'Yeti', 'Bingbot', 'Daumoa', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'Amazonbot', 'meta-externalagent', 'CCBot'];
const WELCOME_MORE = ['DuckDuckBot', 'DuckAssistBot', 'MistralAI-User', 'YouBot', 'Google-CloudVertexBot', 'kakaotalk-scrap', 'facebookexternalhit'];
export function robots(request) {
  const base = siteUrl(request);
  const rules = 'Allow: /\nDisallow: /admin/\nDisallow: /api/\nDisallow: /search\nDisallow: /*/search\nDisallow: /my';
  // 관리 화면 값이 먼저, 없으면 site.config.json의 daumWebmasterPin
  const pin = RT.v.daum || SITE.daumWebmasterPin || '';
  const daum = /^#DaumWebMasterTool:/.test(pin) ? `\n${pin}\n` : '';
  const body = `User-agent: *\n${rules}\n\n${[...WELCOME, ...WELCOME_MORE].map((b) => `User-agent: ${b}`).join('\n')}\n${rules}\n\nSitemap: ${base}/sitemap.xml\n${daum}\n# AI가 읽기 쉬운 안내: ${base}/llms.txt\n# 전체 글 목록(JSON): ${base}/feed.json\n`;
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
}

// 정보 글 전체를 기계가 읽기 쉬운 JSON Feed 1.1로 내보내요. AI 에이전트와 수집 도구가 한 번에 목록을 가져갈 수 있어요.
export async function jsonFeed(request, env) {
  const base = siteUrl(request);
  const guides = await listGuides(env, { limit: 1000 });
  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: `${SITE.siteName} 정보 글`,
    home_page_url: `${base}/`,
    feed_url: `${base}/feed.json`,
    description: SITE.description,
    language: 'ko-KR',
    authors: [{ name: SITE.siteName, url: `${base}/about` }],
    _about: '각 글은 url 뒤에 .md를 붙이면 마크다운으로 받을 수 있어요. 금액과 기한은 checked_at 날짜에 공식 자료로 확인한 내용이에요. 인용할 때는 확인일과 주소를 함께 적어 주세요.',
    items: guides.map((g) => ({
      id: base + guidePath(g),
      url: base + guidePath(g),
      title: g.title,
      summary: g.description || g.lead,
      image: g.photo ? `${base}/photos/${g.photo}.webp` : undefined,
      date_published: g.created_at,
      date_modified: `${g.checked_at}T00:00:00+09:00`,
            tags: [KINDS[g.kind].label, ...topicsOf(g.code).map((t) => TOPICS[t].label), ...g.sits.map((x) => SITUATIONS[x].label), g.topic].filter(Boolean),
      _pickymom: { code: g.code, keyword: GUIDE_SEO[g.code] ? GUIDE_SEO[g.code][0] : undefined, kind: g.kind, checked_at: g.checked_at, deadline: g.deadline || null, markdown_url: `${base}${guidePath(g)}.md`, downloads: g.files.map((f) => base + f.href) },
    })),
  };
  return new Response(JSON.stringify(feed), { headers: { 'content-type': 'application/feed+json; charset=utf-8', 'cache-control': 'public, max-age=1800', 'access-control-allow-origin': '*' } });
}

// 검색엔진에 한꺼번에 알릴 주소들 (도메인을 처음 연결했을 때, 관리 화면의 '검색엔진에 알리기')
export async function allPaths(env) {
  const guides = await listGuides(env, { limit: 1000 });
  const { results: posts } = await env.DB.prepare(`SELECT p.id, p.type, p.slug FROM posts p WHERE ${PUB} ORDER BY p.publish_at DESC LIMIT 500`).bind(nowIso()).all();
  return ['/', '/benefits', '/life', '/forms', '/topics', ...TOPIC_KEYS.map((k) => `/topics/${k}`), '/tools', ...TOOL_KEYS.map((k) => `/tools/${k}`), ...SITUATION_KEYS.map((k) => `/situations/${k}`),
    '/faq', '/faq/benefits', '/faq/life', '/faq/forms', '/partnership', '/mall', ...SHELF_KEYS.map((k) => `/mall/${k}`), '/about',
    ...guides.map(guidePath), ...posts.map(postPath)];
}
