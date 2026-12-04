// 공개 화면에 쓰는 데이터 읽기
import { nowIso } from './util.js';
import { localizePosts, localizeLists } from './translate.js';

// 공개된 글: 바로 공개했거나, 예약 시각이 지난 글
export const PUB = `(p.status = 'published' OR (p.status = 'scheduled' AND p.publish_at <= ?))`;

export async function productsFor(env, postIds, { withChecks = true, withFollowups = true } = {}) {
  if (!postIds.length) return [];
  const qs = postIds.map(() => '?').join(',');
  const { results: products } = await env.DB.prepare(`SELECT * FROM products WHERE post_id IN (${qs}) ORDER BY post_id, sort, id`).bind(...postIds).all();
  if (!products.length) return products;
  const pids = products.map((x) => x.id);
  const pq = pids.map(() => '?').join(',');
  const [checks, followups] = await Promise.all([
    withChecks ? env.DB.prepare(`SELECT * FROM checks WHERE product_id IN (${pq}) ORDER BY product_id, sort, id`).bind(...pids).all() : { results: [] },
    withFollowups ? env.DB.prepare(`SELECT * FROM followups WHERE product_id IN (${pq}) AND skipped = 0 ORDER BY day, id`).bind(...pids).all() : { results: [] },
  ]);
  for (const pr of products) {
    pr.checks = checks.results.filter((c) => c.product_id === pr.id);
    pr.followups = followups.results.filter((f) => f.product_id === pr.id);
  }
  return products;
}

export async function loadPost(env, id, { anyStatus = false, lang = 'ko' } = {}) {
  const now = nowIso();
  const post = anyStatus
    ? await env.DB.prepare('SELECT * FROM posts p WHERE p.id = ?').bind(id).first()
    : await env.DB.prepare(`SELECT * FROM posts p WHERE p.id = ? AND ${PUB}`).bind(id, now).first();
  if (!post) return null;
  post.products = post.type === 'review' ? await productsFor(env, [post.id]) : [];
  post.lead = null;
  await localizePosts(env, [post], lang);
  return post;
}

const LIST_COLS = 'p.id, p.type, p.slug, p.title, p.summary, p.body, p.category, p.item, p.period, p.cover_id, p.keywords, p.publish_at, p.refreshed_at';
const ORDER_FRESH = `CASE WHEN p.refreshed_at > p.publish_at THEN p.refreshed_at ELSE p.publish_at END DESC, p.id DESC`;

async function withLeads(env, posts, verdict, lang) {
  const reviewIds = posts.filter((p) => p.type === 'review').map((p) => p.id);
  const products = await productsFor(env, reviewIds, { withChecks: false, withFollowups: false });
  for (const p of posts) {
    const mine = products.filter((x) => x.post_id === p.id);
    p.products = mine;
    p.lead = (verdict && mine.find((x) => x.verdict === verdict)) || mine.find((x) => x.verdict === 'buy') || mine[0] || null;
  }
  await localizePosts(env, posts, lang);
  return posts;
}

// 목록용: 글마다 대표 제품 하나(조건에 맞는 것, 없으면 '다시 산다', 그것도 없으면 첫 번째)
export async function listPosts(env, { type = '', category = '', verdict = '', sort = 'new', limit = 12, offset = 0, exclude = 0, lang = 'ko' } = {}) {
  const where = [PUB];
  const args = [nowIso()];
  if (type) { where.push('p.type = ?'); args.push(type); }
  if (category) { where.push('p.category = ?'); args.push(category); }
  if (verdict) { where.push('EXISTS (SELECT 1 FROM products x WHERE x.post_id = p.id AND x.verdict = ?)'); args.push(verdict); }
  if (exclude) { where.push('p.id <> ?'); args.push(exclude); }
  const order = sort === 'fresh' ? ORDER_FRESH : 'p.publish_at DESC, p.id DESC';
  const { results } = await env.DB.prepare(`SELECT ${LIST_COLS} FROM posts p WHERE ${where.join(' AND ')} ORDER BY ${order} LIMIT ? OFFSET ?`)
    .bind(...args, limit + 1, offset).all();
  const more = results.length > limit;
  const posts = await withLeads(env, results.slice(0, limit), verdict, lang);
  return { posts, more };
}

async function postsByIds(env, ids, lang) {
  if (!ids.length) return [];
  const { results } = await env.DB.prepare(`SELECT ${LIST_COLS} FROM posts p WHERE ${PUB} AND p.id IN (${ids.map(() => '?').join(',')}) ORDER BY p.publish_at DESC, p.id DESC`).bind(nowIso(), ...ids).all();
  return withLeads(env, results, '', lang);
}

// 첫 화면 '요즘 다시 산다'
export async function rebuyProducts(env, limit = 4, lang = 'ko') {
  const { results } = await env.DB.prepare(`SELECT x.*, p.slug AS post_slug, p.title AS post_title, p.cover_id AS post_cover, p.category AS post_category
    FROM products x JOIN posts p ON p.id = x.post_id
    WHERE ${PUB} AND p.type = 'review' AND x.verdict = 'buy' AND x.stage <> 'first'
    ORDER BY ${ORDER_FRESH}, x.id DESC LIMIT ?`)
    .bind(nowIso(), limit).all();
  if (lang !== 'ko' && results.length) {
    // 번역이 있는 글의 제품만 번역을 입혀요.
    const shells = [...new Set(results.map((x) => x.post_id))].map((id) => ({ id, products: results.filter((x) => x.post_id === id) }));
    await localizePosts(env, shells, lang);
    for (const s of shells) for (const x of s.products) x.translated = s.translated;
  } else for (const x of results) x.translated = true;
  return results;
}

// ───────── 키워드(태그) ─────────
export const splitTags = (s) => [...new Set(String(s || '').split(/[,，、\n#]+/).map((t) => t.trim().replace(/\s+/g, ' ')).filter((t) => t && t.length <= 30))].slice(0, 12);
export const tagPath = (t) => `/tag/${encodeURIComponent(t)}`;

// 공개된 글의 키워드와 글 수
export async function allTags(env, lang = 'ko') {
  const now = nowIso();
  const { results } = lang === 'ko'
    ? await env.DB.prepare(`SELECT p.keywords AS k FROM posts p WHERE ${PUB} AND p.keywords <> ''`).bind(now).all()
    : await env.DB.prepare(`SELECT t.value AS k FROM tr t JOIN posts p ON p.id = t.ref_id WHERE t.kind = 'post' AND t.field = 'keywords' AND t.lang = ? AND ${PUB}`).bind(lang, now).all();
  const count = new Map();
  for (const r of results) for (const t of splitTags(r.k)) count.set(t, (count.get(t) || 0) + 1);
  return [...count.entries()].map(([tag, n]) => ({ tag, n })).sort((a, b) => b.n - a.n || a.tag.localeCompare(b.tag));
}

export async function postsByTag(env, tag, lang = 'ko') {
  const now = nowIso();
  const like = `%${tag.replace(/[%_]/g, '')}%`;
  const { results } = lang === 'ko'
    ? await env.DB.prepare(`SELECT p.id, p.keywords AS k FROM posts p WHERE ${PUB} AND p.keywords LIKE ? LIMIT 200`).bind(now, like).all()
    : await env.DB.prepare(`SELECT p.id, t.value AS k FROM tr t JOIN posts p ON p.id = t.ref_id WHERE t.kind = 'post' AND t.field = 'keywords' AND t.lang = ? AND ${PUB} AND t.value LIKE ? LIMIT 200`).bind(lang, now, like).all();
  const lower = tag.toLowerCase();
  const ids = results.filter((r) => splitTags(r.k).some((t) => t.toLowerCase() === lower)).map((r) => r.id);
  return postsByIds(env, ids.slice(0, 60), lang);
}

// ───────── 사이트 안 검색 ─────────
export async function searchPosts(env, q, lang = 'ko') {
  const words = String(q || '').trim().split(/\s+/).filter(Boolean).slice(0, 4).map((w) => w.replace(/[%_]/g, ''));
  if (!words.length) return [];
  const now = nowIso();
  const cond = words.map(() => `(p.title LIKE ? OR p.summary LIKE ? OR p.body LIKE ? OR p.keywords LIKE ? OR p.item LIKE ? OR p.downside LIKE ?
    OR EXISTS (SELECT 1 FROM products x WHERE x.post_id = p.id AND (x.name LIKE ? OR x.one_line LIKE ?)))`).join(' AND ');
  const args = [];
  for (const w of words) for (let i = 0; i < 8; i++) args.push(`%${w}%`);
  const { results } = await env.DB.prepare(`SELECT p.id FROM posts p WHERE ${PUB} AND ${cond} ORDER BY p.publish_at DESC LIMIT 40`).bind(now, ...args).all();
  const ids = new Set(results.map((r) => r.id));
  if (lang !== 'ko') {
    const tc = words.map(() => 't.value LIKE ?').join(' AND ');
    const { results: tr1 } = await env.DB.prepare(`SELECT DISTINCT p.id FROM tr t JOIN posts p ON p.id = t.ref_id WHERE t.lang = ? AND t.kind = 'post' AND ${PUB} AND ${tc} LIMIT 40`).bind(lang, now, ...words.map((w) => `%${w}%`)).all();
    const { results: tr2 } = await env.DB.prepare(`SELECT DISTINCT p.id FROM tr t JOIN products x ON x.id = t.ref_id JOIN posts p ON p.id = x.post_id WHERE t.lang = ? AND t.kind = 'product' AND ${PUB} AND ${tc} LIMIT 40`).bind(lang, now, ...words.map((w) => `%${w}%`)).all();
    for (const r of [...tr1, ...tr2]) ids.add(r.id);
  }
  return postsByIds(env, [...ids].slice(0, 40), lang);
}

// ───────── 준비물 목록 ─────────
export async function publishedLists(env, lang = 'ko') {
  const { results } = await env.DB.prepare(`SELECT l.*, (SELECT COUNT(*) FROM list_items i WHERE i.list_id = l.id) AS n FROM lists l WHERE l.status = 'published' ORDER BY l.sort, l.id`).all();
  await localizeLists(env, results, lang);
  return results;
}

export async function loadList(env, key, { anyStatus = false, lang = 'ko' } = {}) {
  const byId = /^\d+$/.test(key);
  const sql = `SELECT * FROM lists WHERE ${byId ? 'id = ?' : 'slug = ?'}${anyStatus ? '' : ` AND status = 'published'`}`;
  const list = await env.DB.prepare(sql).bind(byId ? Number(key) : key).first();
  if (!list) return null;
  const { results } = await env.DB.prepare(`SELECT i.*, p.slug AS post_slug, p.type AS post_type,
      CASE WHEN p.id IS NOT NULL AND (p.status = 'published' OR (p.status = 'scheduled' AND p.publish_at <= ?)) THEN 1 ELSE 0 END AS post_live
    FROM list_items i LEFT JOIN posts p ON p.id = i.post_id WHERE i.list_id = ? ORDER BY i.sort, i.id`).bind(nowIso(), list.id).all();
  list.items = results;
  await localizeLists(env, [list], lang);
  return list;
}

export const postPath = (p) => `/${p.type === 'diary' ? 'diary' : 'review'}/${p.id}${p.slug ? '-' + p.slug : ''}`;
export const listPath = (l) => `/list/${l.slug || l.id}`;
