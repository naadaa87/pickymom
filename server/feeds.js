// 사이트 지도, RSS, robots.txt
import { esc, nowIso } from './util.js';
import { siteUrl, SITE } from './layout.js';
import { PUB, postPath, listPath, allTags, tagPath } from './data.js';
import { plainText } from './md.js';
import { LANGS, FOREIGN, LANG_META, lp } from './i18n.js';
import { listGuides, guidePath, KINDS, SITUATION_KEYS } from './guides.js';
import { TOOL_KEYS } from './tools.js';

const CATS = ['kitchen', 'living', 'baby'];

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
  const fixed = ['/', '/review', ...CATS.map((k) => `/review/${k}`), '/diary', '/list', '/about', '/disclosure', '/privacy'];
  const latest = posts.length ? day([posts[0].refreshed_at, posts[0].updated_at, posts[0].publish_at].filter(Boolean).sort().pop()) : '';
  const parts = [
    ...fixed.map((p) => entry(p, LANGS, ['/', '/review', '/diary'].includes(p) ? latest : '')),
    ...posts.map((p) => entry(postPath(p), langsOf('post', p.id), day([p.refreshed_at, p.updated_at, p.publish_at].filter(Boolean).sort().pop()), p.cover_id ? `/img/${p.cover_id}` : '')),
    ...lists.map((l) => entry(listPath(l), langsOf('list', l.id), day(l.updated_at))),
    ...tagsKo.filter((t) => t.n >= 2).slice(0, 300).map((t) => entry(tagPath(t.tag), ['ko'])),
    ...Object.values(KINDS).map((K) => entry(K.path, ['ko'], guides.length ? day(guides.map((g) => g.checked_at).sort().pop()) : '')),
    ...SITUATION_KEYS.map((k) => entry(`/situations/${k}`, ['ko'])),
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
  const guides = (await listGuides(env, { limit: 30 })).map((g) => ({ title: g.title, link: guidePath(g), date: g.updated_at || g.created_at, desc: g.description || g.lead, cat: KINDS[g.kind].label }));
  const items = [
    ...posts.map((p) => ({ title: p.title, link: postPath(p), date: p.publish_at, desc: p.summary || plainText(p.body, 200), cats: String(p.keywords || '').split(',').map((t) => t.trim()).filter(Boolean) })),
    ...guides.map((g) => ({ ...g, cats: [g.cat] })),
  ].sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 40);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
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
    <description>${esc(p.desc)}</description>
${p.cats.map((t) => `    <category>${esc(t)}</category>`).join('\n')}
  </item>`).join('\n')}
</channel>
</rss>`;
  return new Response(xml, { headers: { 'content-type': 'application/rss+xml; charset=utf-8', 'cache-control': 'public, max-age=1800' } });
}

// 검색 로봇과 AI 답변 엔진의 로봇을 모두 받아요. 관리 화면과 API만 막아요.
const WELCOME = ['Googlebot', 'Yeti', 'Bingbot', 'Daumoa', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'Amazonbot', 'meta-externalagent', 'CCBot'];
export function robots(request) {
  const base = siteUrl(request);
  const rules = 'Allow: /\nDisallow: /admin/\nDisallow: /api/\nDisallow: /search\nDisallow: /*/search';
  const body = `User-agent: *\n${rules}\n\n${WELCOME.map((b) => `User-agent: ${b}`).join('\n')}\n${rules}\n\nSitemap: ${base}/sitemap.xml\n\n# AI가 읽기 쉬운 안내: ${base}/llms.txt\n`;
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=86400' } });
}

