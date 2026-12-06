// 방문 집계와 KPI
// - 쿠키를 쓰지 않아요. 화면이 열리면 브라우저가 /api/hit 로 한 번 알려 주고, 서버는 날짜별 합계만 더해요.
// - 같은 날 같은 방문을 두 번 세지 않으려고 (접속 주소 + 브라우저 정보 + 날짜)를 섞은 값을 이틀만 보관해요.
import { json, readBody, sha256Hex, kstDay, isBot, nowIso } from './util.js';
import { splitLang } from './i18n.js';
import { PUB } from './data.js';

const EVENTS = new Set(['read', 'list_check', 'print', 'lang', 'search', 'buy', 'out', 'dl', 'rel', 'share', 'save', 'ics', 'tool']);
const MAX_PER_VISITOR = 400;

const up = (env, day, kind, k, n = 1) => env.DB.prepare('INSERT INTO stat (day, kind, k, n) VALUES (?, ?, ?, ?) ON CONFLICT (day, kind, k) DO UPDATE SET n = n + excluded.n').bind(day, kind, String(k).slice(0, 160), n);

// 어디서 왔는지 이름 붙이기
const SOURCES = [
  [/(^|\.)search\.naver\.com$|^m\.search\.naver\.com$|^naver\.com$|^m\.naver\.com$|^www\.naver\.com$/, 'search:naver'],
  [/(^|\.)blog\.naver\.com$/, 'sns:naverblog'],
  [/(^|\.)cafe\.naver\.com$/, 'sns:navercafe'],
  [/(^|\.)naver\.com$/, 'search:naver'],
  [/(^|\.)gemini\.google\.com$/, 'ai:gemini'],
  [/(^|\.)google\.[a-z.]+$/, 'search:google'],
  [/(^|\.)daum\.net$/, 'search:daum'],
  [/(^|\.)copilot\.microsoft\.com$/, 'ai:copilot'],
  [/(^|\.)bing\.com$/, 'search:bing'],
  [/(^|\.)yahoo\.(com|co\.jp)$/, 'search:yahoo'],
  [/(^|\.)baidu\.com$/, 'search:baidu'],
  [/(^|\.)duckduckgo\.com$/, 'search:duckduckgo'],
  [/(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com)$/, 'ai:chatgpt'],
  [/(^|\.)perplexity\.ai$/, 'ai:perplexity'],
  [/(^|\.)claude\.ai$/, 'ai:claude'],
  [/(^|\.)wrtn\.ai$/, 'ai:wrtn'],
  [/(^|\.)(deepseek\.com|kimi\.com|doubao\.com)$/, 'ai:other'],
  [/(^|\.)instagram\.com$/, 'sns:instagram'],
  [/(^|\.)threads\.(net|com)$/, 'sns:threads'],
  [/(^|\.)(kakao\.com|kakaocorp\.com)$/, 'sns:kakao'],
  [/(^|\.)(facebook\.com|fb\.com)$/, 'sns:facebook'],
  [/(^|\.)(t\.co|twitter\.com|x\.com)$/, 'sns:x'],
  [/(^|\.)(youtube\.com|youtu\.be)$/, 'sns:youtube'],
  [/(^|\.)(xiaohongshu\.com|weibo\.com)$/, 'sns:china'],
];
function classify(host) {
  const h = String(host || '').toLowerCase().replace(/^www\./, '');
  if (!h) return 'direct';
  for (const [re, name] of SOURCES) if (re.test(h)) return name;
  return `other:${h.slice(0, 60)}`;
}

const BOTS = [
  [/googlebot|google-inspectiontool|googleother/i, 'Googlebot'],
  [/google-extended/i, 'Google-Extended'],
  [/yeti|naverbot/i, 'Naver Yeti'],
  [/bingbot/i, 'Bingbot'],
  [/daum/i, 'Daum'],
  [/gptbot/i, 'GPTBot'],
  [/oai-searchbot/i, 'OAI-SearchBot'],
  [/chatgpt-user/i, 'ChatGPT-User'],
  [/claudebot|claude-searchbot|claude-user|anthropic-ai/i, 'ClaudeBot'],
  [/perplexitybot|perplexity-user/i, 'PerplexityBot'],
  [/applebot/i, 'Applebot'],
  [/bytespider/i, 'Bytespider'],
  [/baiduspider/i, 'Baiduspider'],
  [/yandex/i, 'Yandex'],
  [/kakaotalk-scrap|facebookexternalhit|twitterbot|slackbot/i, '공유 미리보기'],
];
export function botName(request) {
  const ua = request.headers.get('user-agent') || '';
  for (const [re, name] of BOTS) if (re.test(ua)) return name;
  return '';
}
export async function countBot(env, name) {
  try { await up(env, kstDay(), 'bot', name).run(); } catch (e) { /* 집계 실패는 무시 */ }
}

const cleanPath = (p) => {
  const s = String(p || '').split('?')[0].split('#')[0];
  return /^\/[A-Za-z0-9/_\-.%~]{0,140}$/.test(s) ? s : '';
};

// POST /api/hit  { t: 'pv' | 사건 이름, p: 주소, r: 들어온 곳, u: utm_source, w: 화면 너비, q: 검색어 }
export async function hit(request, env) {
  const done = new Response(null, { status: 204 });
  if (isBot(request)) return done;
  const b = await readBody(request, 1500);
  if (!b) return done;
  const path = cleanPath(b.p);
  if (!path || path.startsWith('/admin') || path.startsWith('/api')) return done;
  const type = b.t === 'pv' ? 'pv' : (EVENTS.has(b.t) ? b.t : '');
  if (!type) return done;

  const day = kstDay();
  const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for') || '';
  const ua = request.headers.get('user-agent') || '';
  const vid = (await sha256Hex(`pm-uv:${day}:${ip}:${ua}`)).slice(0, 20);
  const row = await env.DB.prepare('INSERT INTO uv (day, vid, n) VALUES (?, ?, 1) ON CONFLICT (day, vid) DO UPDATE SET n = n + 1 RETURNING n').bind(day, vid).first();
  const seen = row ? row.n : 1;
  if (seen > MAX_PER_VISITOR) return done;

  const stmts = [];
  if (type === 'pv') {
    const [lang] = splitLang(path);
    stmts.push(up(env, day, 'total', 'pv'), up(env, day, 'pv', path), up(env, day, 'lang', lang));
    if (seen === 1) stmts.push(up(env, day, 'total', 'uv'));
    const w = Number(b.w) || 0;
    if (seen === 1 && w) stmts.push(up(env, day, 'device', w < 768 ? 'mobile' : w < 1100 ? 'tablet' : 'desktop'));
    // 밖에서 들어온 경우에만 들어온 곳과 첫 화면을 세요.
    let refHost = '';
    let refUrl = null;
    try { refUrl = b.r ? new URL(String(b.r).slice(0, 500)) : null; refHost = refUrl ? refUrl.hostname : ''; } catch (e) { refHost = ''; }
    const own = new URL(request.url).hostname;
    const external = !refHost || refHost !== own;
    if (external) {
      let src = classify(refHost);
      const utm = String(b.u || '').toLowerCase().slice(0, 60);
      if (utm) {
        const viaUtm = classify(utm.includes('.') ? utm : `${utm}.com`);
        src = viaUtm.startsWith('other:') ? `other:${utm}` : viaUtm;
      }
      if (!refHost && !utm && seen > 1) src = '';
      if (src) {
        stmts.push(up(env, day, 'ref', src), up(env, day, 'entry', path), up(env, day, 'total', 'visit'));
        if (refUrl && src.startsWith('search:')) {
          const kw = (refUrl.searchParams.get('query') || refUrl.searchParams.get('q') || refUrl.searchParams.get('wd') || '').trim().toLowerCase().slice(0, 60);
          if (kw) stmts.push(up(env, day, 'kw', kw));
        }
      }
    }
  } else {
    stmts.push(up(env, day, 'ev', type));
    if (type === 'read') stmts.push(up(env, day, 'read', path));
    if (type === 'out' || type === 'dl' || type === 'rel' || type === 'share' || type === 'save' || type === 'ics' || type === 'tool') {
      // 어느 글에서(out_p, dl_p, rel_p) 무엇을(공식 링크, 파일, 함께 볼 글) 눌렀는지 날짜별 합계
      const k = String(b.k || '').slice(0, 160);
      stmts.push(up(env, day, `${type}_p`, path));
      if (k) stmts.push(up(env, day, type, k));
    }
    if (type === 'search') {
      const q = String(b.q || '').trim().toLowerCase().slice(0, 60);
      if (q) stmts.push(up(env, day, 'q', q));
    }
  }
  if (Math.random() < 0.02) {
    stmts.push(env.DB.prepare('DELETE FROM uv WHERE day < ?').bind(kstDay(new Date(Date.now() - 2 * 86400e3))));
  }
  await env.DB.batch(stmts);
  return done;
}

// ───────── KPI (관리 화면) ─────────
const dayOf = (offset) => kstDay(new Date(Date.now() - offset * 86400e3));

async function sums(env, from, to) {
  const { results } = await env.DB.prepare(`SELECT kind, k, SUM(n) AS n FROM stat WHERE day >= ? AND day <= ? AND kind IN ('total', 'ev', 'ref', 'lang', 'device', 'bot') GROUP BY kind, k`).bind(from, to).all();
  const out = { total: {}, ev: {}, ref: {}, lang: {}, device: {}, bot: {} };
  for (const r of results) out[r.kind][r.k] = r.n;
  return out;
}
async function top(env, kind, from, to, limit) {
  const { results } = await env.DB.prepare('SELECT k, SUM(n) AS n FROM stat WHERE day >= ? AND day <= ? AND kind = ? GROUP BY k ORDER BY n DESC LIMIT ?').bind(from, to, kind, limit).all();
  return results;
}
async function clickSum(env, from, to) {
  const r = await env.DB.prepare('SELECT COALESCE(SUM(n), 0) AS n FROM clicks WHERE day >= ? AND day <= ?').bind(from, to).first();
  return r ? r.n : 0;
}
const postIdOf = (path) => {
  const [, rest] = splitLang(path);
  const m = rest.match(/^\/(review|diary)\/(\d+)/);
  return m ? Number(m[2]) : 0;
};

export async function kpi(env, url) {
  const days = [7, 30, 90, 365].includes(Number(url.searchParams.get('days'))) ? Number(url.searchParams.get('days')) : 30;
  const to = dayOf(0);
  const from = dayOf(days - 1);
  const prevTo = dayOf(days);
  const prevFrom = dayOf(days * 2 - 1);
  const now = nowIso();

  const [cur, prev, clicks, prevClicks, paths, reads, kws, qs, entries, daily] = await Promise.all([
    sums(env, from, to), sums(env, prevFrom, prevTo),
    clickSum(env, from, to), clickSum(env, prevFrom, prevTo),
    top(env, 'pv', from, to, 300), top(env, 'read', from, to, 300),
    top(env, 'kw', from, to, 20), top(env, 'q', from, to, 20), top(env, 'entry', from, to, 10),
    env.DB.prepare(`SELECT day, k, n FROM stat WHERE day >= ? AND day <= ? AND kind = 'total'`).bind(from, to).all(),
  ]);

  // 글별 조회·완독·클릭 (언어 주소를 합쳐요)
  const byPost = new Map();
  let reviewPv = 0; let postPv = 0; let postRead = 0;
  for (const r of paths.results || paths) {
    const id = postIdOf(r.k);
    if (!id) continue;
    const o = byPost.get(id) || { id, pv: 0, read: 0, clicks: 0 };
    o.pv += r.n; byPost.set(id, o);
    postPv += r.n;
    if (/\/review\//.test(r.k)) reviewPv += r.n;
  }
  for (const r of reads) {
    const id = postIdOf(r.k);
    if (!id) continue;
    const o = byPost.get(id) || { id, pv: 0, read: 0, clicks: 0 };
    o.read += r.n; byPost.set(id, o);
    postRead += r.n;
  }
  const { results: clickRows } = await env.DB.prepare(`SELECT x.post_id AS id, x.id AS product_id, x.name, SUM(c.n) AS n FROM clicks c JOIN products x ON x.id = c.product_id WHERE c.day >= ? AND c.day <= ? GROUP BY x.id ORDER BY n DESC`).bind(from, to).all();
  for (const r of clickRows) {
    const o = byPost.get(r.id) || { id: r.id, pv: 0, read: 0, clicks: 0 };
    o.clicks += r.n; byPost.set(r.id, o);
  }
  const topPosts = [...byPost.values()].sort((a, b) => b.pv - a.pv || b.clicks - a.clicks).slice(0, 12);
  if (topPosts.length) {
    const { results: titles } = await env.DB.prepare(`SELECT id, title, type FROM posts WHERE id IN (${topPosts.map(() => '?').join(',')})`).bind(...topPosts.map((p) => p.id)).all();
    for (const p of topPosts) {
      const t = titles.find((x) => x.id === p.id);
      p.title = t ? t.title : '(지운 글)';
      p.type = t ? t.type : '';
    }
  }
  const otherPages = (paths.results || paths).filter((r) => !postIdOf(r.k) && !/^\/(benefits|life|forms)\/[a-z0-9-]+$/.test(r.k)).slice(0, 8);

  // 날짜별 추이
  const series = [];
  for (let i = days - 1; i >= 0; i--) series.push({ day: dayOf(i), pv: 0, uv: 0 });
  for (const r of daily.results) {
    const s = series.find((x) => x.day === r.day);
    if (s && (r.k === 'pv' || r.k === 'uv')) s[r.k] = r.n;
  }

  // 콘텐츠 상태
  const c = async (sql, ...args) => { const r = await env.DB.prepare(sql).bind(...args).first(); return r ? r.n : 0; };
  const [published, reviews, diaries, newPosts, followups, verdictRows, linkTotal, linkBroken, linkStale, trRows, lists] = await Promise.all([
    c(`SELECT COUNT(*) AS n FROM posts p WHERE ${PUB}`, now),
    c(`SELECT COUNT(*) AS n FROM posts p WHERE ${PUB} AND p.type = 'review'`, now),
    c(`SELECT COUNT(*) AS n FROM posts p WHERE ${PUB} AND p.type = 'diary'`, now),
    c(`SELECT COUNT(*) AS n FROM posts p WHERE ${PUB} AND substr(p.publish_at, 1, 10) >= ?`, now, from),
    c(`SELECT COUNT(*) AS n FROM followups WHERE skipped = 0 AND day >= ?`, from),
    env.DB.prepare(`SELECT x.verdict AS k, COUNT(*) AS n FROM products x JOIN posts p ON p.id = x.post_id WHERE ${PUB} GROUP BY x.verdict`).bind(now).all(),
    c(`SELECT COUNT(*) AS n FROM products WHERE link_url <> ''`),
    c(`SELECT COUNT(*) AS n FROM products WHERE link_url <> '' AND link_broken = 1`),
    c(`SELECT COUNT(*) AS n FROM products WHERE link_url <> '' AND link_broken = 0 AND (link_checked = '' OR link_checked < ?)`, dayOf(30)),
    env.DB.prepare(`SELECT t.lang AS k, COUNT(*) AS n FROM tr t JOIN posts p ON p.id = t.ref_id WHERE t.kind = 'post' AND t.field = 'title' AND ${PUB} GROUP BY t.lang`).bind(now).all(),
    c(`SELECT COUNT(*) AS n FROM lists WHERE status = 'published'`),
  ]);

  // 정보 글: 조회, 공식 창구 이동, 내려받기
  const guidePaths = (paths.results || paths).filter((r) => /^\/(benefits|life|forms)\/[a-z0-9-]+$/.test(r.k));
  const [outP, dlP, relP, outK, dlK, gRows, gDue, gReports] = await Promise.all([
    top(env, 'out_p', from, to, 300), top(env, 'dl_p', from, to, 300), top(env, 'rel_p', from, to, 300), top(env, 'out', from, to, 10), top(env, 'dl', from, to, 10),
    env.DB.prepare(`SELECT kind AS k, COUNT(*) AS n FROM guides WHERE status = 'published' GROUP BY kind`).all(),
    c(`SELECT COUNT(*) AS n FROM guides WHERE status = 'published' AND ((next_check <> '' AND next_check <= ?) OR (deadline <> '' AND deadline < ?))`, to, to),
    c(`SELECT COUNT(*) AS n FROM reports WHERE status = 'new'`),
  ]);
  const gMap = new Map();
  const gOf = (k) => { if (!gMap.has(k)) gMap.set(k, { path: k, pv: 0, out: 0, dl: 0, rel: 0 }); return gMap.get(k); };
  let guidePv = 0;
  for (const r of guidePaths) { gOf(r.k).pv += r.n; guidePv += r.n; }
  for (const r of outP) if (/^\/(benefits|life|forms)\//.test(r.k)) gOf(r.k).out += r.n;
  for (const r of dlP) if (/^\/(benefits|life|forms)\//.test(r.k)) gOf(r.k).dl += r.n;
  for (const r of relP) if (/^\/(benefits|life|forms)\//.test(r.k)) gOf(r.k).rel += r.n;
  // 글 종류마다 보는 숫자가 달라요: 지원금은 공식 창구 이동, 생활꿀팁은 함께 볼 글 이동, 서식은 내려받기
  const byKind = { benefits: { pv: 0, out: 0, dl: 0, rel: 0 }, life: { pv: 0, out: 0, dl: 0, rel: 0 }, forms: { pv: 0, out: 0, dl: 0, rel: 0 } };
  for (const g of gMap.values()) { const b = byKind[g.path.split('/')[1]]; if (b) { b.pv += g.pv; b.out += g.out; b.dl += g.dl; b.rel += g.rel; } }
  const topGuides = [...gMap.values()].sort((x, y) => y.pv - x.pv || y.out - x.out).slice(0, 12);
  if (topGuides.length) {
    const slugs = topGuides.map((g) => g.path.split('/').pop());
    const { results: gt } = await env.DB.prepare(`SELECT id, kind, slug, title FROM guides WHERE slug IN (${slugs.map(() => '?').join(',')})`).bind(...slugs).all();
    for (const g of topGuides) {
      const t = gt.find((x) => g.path.endsWith('/' + x.slug));
      g.title = t ? t.title : g.path; g.id = t ? t.id : 0;
    }
  }

  const pick = (o) => ({ pv: o.total.pv || 0, uv: o.total.uv || 0, visit: o.total.visit || 0, read: o.ev.read || 0, search: o.ev.search || 0, list: o.ev.list_check || 0, print: o.ev.print || 0, out: o.ev.out || 0, dl: o.ev.dl || 0, rel: o.ev.rel || 0, share: o.ev.share || 0, save: o.ev.save || 0, ics: o.ev.ics || 0, tool: o.ev.tool || 0 });
  const a = pick(cur); const p = pick(prev);
  const group = (refs) => {
    const g = { search: 0, ai: 0, sns: 0, direct: 0, other: 0 };
    for (const [k, n] of Object.entries(refs)) {
      const head = k.split(':')[0];
      g[head in g ? head : 'other'] += n;
    }
    return g;
  };
  return json({
    ok: true, days, from, to,
    now: { ...a, clicks, reviewPv, postPv, postRead, guidePv },
    prev: { ...p, clicks: prevClicks },
    series,
    refGroups: group(cur.ref), prevRefGroups: group(prev.ref),
    refs: Object.entries(cur.ref).map(([k, n]) => ({ k, n })).sort((x, y) => y.n - x.n).slice(0, 15),
    langs: cur.lang, devices: cur.device,
    bots: Object.entries(cur.bot).map(([k, n]) => ({ k, n })).sort((x, y) => y.n - x.n),
    keywords: kws, searches: qs, entries, topPosts, otherPages,
    products: clickRows.slice(0, 10),
    topGuides, outLinks: outK, downloads: dlK,
    guides: { byKind: Object.fromEntries(gRows.results.map((r) => [r.k, r.n])), due: gDue, reports: gReports, rates: byKind },
    content: {
      published, reviews, diaries, lists, newPosts, followups,
      verdicts: Object.fromEntries(verdictRows.results.map((r) => [r.k, r.n])),
      links: { total: linkTotal, broken: linkBroken, stale: linkStale },
      translated: Object.fromEntries(trRows.results.map((r) => [r.k, r.n])),
    },
  });
}
