// 데이터베이스(D1) 표
// 처음 요청이 들어올 때 저절로 만들어져요. SQL을 따로 실행하지 않아도 돼요.

import { GUIDES_SEED, GUIDES_SEED_VER, GUIDES_PATCH_FIELDS } from './guides-seed.js';
import { MALL_SEED, MALL_SEED_VER } from './mall-seed.js';

const SCHEMA_VERSION = '16';

const STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT)`,
  // 글: 리뷰(review)와 살림 일기(diary)
  `CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL DEFAULT 'review',
    slug TEXT NOT NULL DEFAULT '',
    title TEXT NOT NULL DEFAULT '',
    summary TEXT NOT NULL DEFAULT '',
    body TEXT NOT NULL DEFAULT '',
    downside TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT '',
    item TEXT NOT NULL DEFAULT '',
    period TEXT NOT NULL DEFAULT '',
    acquired TEXT NOT NULL DEFAULT 'own',
    cover_id TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'draft',
    publish_at TEXT NOT NULL DEFAULT '',
    checklist_ok INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL DEFAULT '',
    refreshed_at TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE INDEX IF NOT EXISTS posts_pub ON posts (status, publish_at)`,
  // 픽키 카드(제품). 리뷰 하나에 여러 개가 붙을 수 있어요(비교 글).
  `CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id INTEGER NOT NULL,
    sort INTEGER NOT NULL DEFAULT 0,
    name TEXT NOT NULL DEFAULT '',
    bought_at TEXT NOT NULL DEFAULT '',
    price_band TEXT NOT NULL DEFAULT '',
    shop TEXT NOT NULL DEFAULT '',
    photo_id TEXT NOT NULL DEFAULT '',
    verdict TEXT NOT NULL DEFAULT 'maybe',
    stage TEXT NOT NULL DEFAULT 'first',
    one_line TEXT NOT NULL DEFAULT '',
    in_use TEXT NOT NULL DEFAULT 'yes',
    link_url TEXT NOT NULL DEFAULT '',
    link_checked TEXT NOT NULL DEFAULT '',
    link_broken INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE INDEX IF NOT EXISTS products_post ON products (post_id, sort)`,
  // 깐깐 체크
  `CREATE TABLE IF NOT EXISTS checks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    sort INTEGER NOT NULL DEFAULT 0,
    label TEXT NOT NULL DEFAULT '',
    mark TEXT NOT NULL DEFAULT '',
    note TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE INDEX IF NOT EXISTS checks_product ON checks (product_id, sort)`,
  // 다시 쓰는 후기
  `CREATE TABLE IF NOT EXISTS followups (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    point TEXT NOT NULL DEFAULT 'other',
    day TEXT NOT NULL DEFAULT '',
    content TEXT NOT NULL DEFAULT '',
    in_use TEXT NOT NULL DEFAULT '',
    verdict TEXT NOT NULL DEFAULT '',
    skipped INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE INDEX IF NOT EXISTS followups_product ON followups (product_id, day)`,
  // 준비물 목록
  `CREATE TABLE IF NOT EXISTS lists (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL DEFAULT '',
    title TEXT NOT NULL DEFAULT '',
    intro TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'draft',
    sort INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE TABLE IF NOT EXISTS list_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    list_id INTEGER NOT NULL,
    sort INTEGER NOT NULL DEFAULT 0,
    grp TEXT NOT NULL DEFAULT '',
    name TEXT NOT NULL DEFAULT '',
    state TEXT NOT NULL DEFAULT 'choosing',
    note TEXT NOT NULL DEFAULT '',
    post_id INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE INDEX IF NOT EXISTS list_items_list ON list_items (list_id, sort)`,
  // 사진 (R2를 연결하지 않았을 때 여기에 저장)
  `CREATE TABLE IF NOT EXISTS images (
    id TEXT PRIMARY KEY,
    mime TEXT NOT NULL DEFAULT 'image/jpeg',
    data TEXT NOT NULL DEFAULT '',
    w INTEGER NOT NULL DEFAULT 0,
    h INTEGER NOT NULL DEFAULT 0,
    bytes INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT ''
  )`,
  // 구매 링크 클릭 수 (날짜별 합계만. 누가 눌렀는지는 남기지 않아요)
  `CREATE TABLE IF NOT EXISTS clicks (
    product_id INTEGER NOT NULL,
    day TEXT NOT NULL,
    n INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (product_id, day)
  )`,
  // 방문 집계 (날짜별 합계만. kind: total, pv, read, ref, kw, q, lang, device, entry, ev, bot)
  `CREATE TABLE IF NOT EXISTS stat (
    day TEXT NOT NULL,
    kind TEXT NOT NULL,
    k TEXT NOT NULL,
    n INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, kind, k)
  )`,
  `CREATE INDEX IF NOT EXISTS stat_kind ON stat (kind, day)`,
  // 같은 날 같은 방문을 두 번 세지 않으려고 쓰는 값 (알아볼 수 없게 바꾼 값, 이틀 뒤 지워요)
  `CREATE TABLE IF NOT EXISTS uv (
    day TEXT NOT NULL,
    vid TEXT NOT NULL,
    n INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, vid)
  )`,
  // 번역 (kind: post, product, check, followup, list, item)
  `CREATE TABLE IF NOT EXISTS tr (
    kind TEXT NOT NULL,
    ref_id INTEGER NOT NULL,
    lang TEXT NOT NULL,
    field TEXT NOT NULL,
    value TEXT NOT NULL DEFAULT '',
    src_hash TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL DEFAULT '',
    PRIMARY KEY (kind, ref_id, lang, field)
  )`,
  `CREATE INDEX IF NOT EXISTS tr_lang ON tr (lang, kind, field)`,
  // 정보 글: 지원금·지원사업(benefit), 생활꿀팁(life), 양식·서식(form)
  `CREATE TABLE IF NOT EXISTS guides (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL DEFAULT '',
    kind TEXT NOT NULL DEFAULT 'benefit',
    slug TEXT NOT NULL DEFAULT '',
    title TEXT NOT NULL DEFAULT '',
    lead TEXT NOT NULL DEFAULT '',
    scope TEXT NOT NULL DEFAULT '',
    body TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    photo TEXT NOT NULL DEFAULT '',
    situations TEXT NOT NULL DEFAULT '',
    keywords TEXT NOT NULL DEFAULT '',
    deadline TEXT NOT NULL DEFAULT '',
    checked_at TEXT NOT NULL DEFAULT '',
    next_check TEXT NOT NULL DEFAULT '',
    cta TEXT NOT NULL DEFAULT '',
    links TEXT NOT NULL DEFAULT '[]',
    related TEXT NOT NULL DEFAULT '',
    files TEXT NOT NULL DEFAULT '[]',
    status TEXT NOT NULL DEFAULT 'published',
    sort INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL DEFAULT '',
    tags TEXT NOT NULL DEFAULT '',
    income INTEGER NOT NULL DEFAULT 0,
    region TEXT NOT NULL DEFAULT '',
    topic TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS guides_code ON guides (code)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS guides_slug ON guides (kind, slug)`,
  // 독자가 보낸 '틀린 곳 알려 주기'
  // 정보 글의 제목·단추 이름을 바꾼 날. 바꾸기 전후 조회를 비교할 때 써요.
  `CREATE TABLE IF NOT EXISTS guide_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    guide_id INTEGER NOT NULL,
    day TEXT NOT NULL,
    what TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE INDEX IF NOT EXISTS guide_log_g ON guide_log (guide_id, day)`,
  // 협찬·리뷰·제휴 문의 (2026-12-15)
  `CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL DEFAULT 'review',
    company TEXT NOT NULL DEFAULT '',
    name TEXT NOT NULL DEFAULT '',
    email TEXT NOT NULL DEFAULT '',
    phone TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT '',
    product TEXT NOT NULL DEFAULT '',
    url TEXT NOT NULL DEFAULT '',
    offer TEXT NOT NULL DEFAULT '',
    timing TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL DEFAULT '',
    ref TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'new',
    memo TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE INDEX IF NOT EXISTS inquiries_status ON inquiries (status, id)`,
  `CREATE TABLE IF NOT EXISTS reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    path TEXT NOT NULL DEFAULT '',
    title TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL DEFAULT '',
    contact TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL DEFAULT ''
  )`,
  // 로그인 실패 같은 기록 (이틀 뒤 지워요)
  `CREATE TABLE IF NOT EXISTS actions (k TEXT, act TEXT, created_at TEXT)`,
  `CREATE INDEX IF NOT EXISTS actions_k ON actions (k, act, created_at)`,
  // 픽키몰 품목 (쿠팡 파트너스 링크). edited = 관리 화면에서 고친 품목 (묶음 판이 올라도 덮어쓰지 않아요)
  `CREATE TABLE IF NOT EXISTS mall_items (
    code TEXT PRIMARY KEY,
    shelf TEXT NOT NULL DEFAULT '',
    name TEXT NOT NULL DEFAULT '',
    line TEXT NOT NULL DEFAULT '',
    checks TEXT NOT NULL DEFAULT '',
    guides TEXT NOT NULL DEFAULT '',
    kw TEXT NOT NULL DEFAULT '',
    link TEXT NOT NULL DEFAULT '',
    slink TEXT NOT NULL DEFAULT '',
    ptitle TEXT NOT NULL DEFAULT '',
    pimg TEXT NOT NULL DEFAULT '',
    sort INTEGER NOT NULL DEFAULT 0,
    hidden INTEGER NOT NULL DEFAULT 0,
    state TEXT NOT NULL DEFAULT '',
    edited INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL DEFAULT ''
  )`,
  // 픽키몰 링크 클릭 수 (날짜·품목·자리별 합계만. 누가 눌렀는지는 남기지 않아요)
  `CREATE TABLE IF NOT EXISTS mall_clicks (
    code TEXT NOT NULL,
    day TEXT NOT NULL,
    at TEXT NOT NULL DEFAULT 'mall',
    w TEXT NOT NULL DEFAULT 'p',
    n INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (code, day, at, w)
  )`,
  // 쿠팡 파트너스 실적 (날짜·채널별 합계만. 관리 화면에서만 보여요)
  `CREATE TABLE IF NOT EXISTS cp_daily (
    day TEXT NOT NULL,
    sub TEXT NOT NULL DEFAULT '',
    clicks INTEGER NOT NULL DEFAULT 0,
    orders INTEGER NOT NULL DEFAULT 0,
    cancels INTEGER NOT NULL DEFAULT 0,
    gmv REAL NOT NULL DEFAULT 0,
    commission REAL NOT NULL DEFAULT 0,
    PRIMARY KEY (day, sub)
  )`
];

const ADDED_COLUMNS = [
  // 협찬·광고 글의 업체 이름 (2026-12-15)
  "posts ADD COLUMN sponsor TEXT NOT NULL DEFAULT ''",
  // 우리 집 혜택 찾기에 쓰는 칸 (2026-12-06)
  "guides ADD COLUMN tags TEXT NOT NULL DEFAULT ''",
  'guides ADD COLUMN income INTEGER NOT NULL DEFAULT 0',
  "guides ADD COLUMN region TEXT NOT NULL DEFAULT ''",
  "guides ADD COLUMN topic TEXT NOT NULL DEFAULT ''",
  `posts ADD COLUMN keywords TEXT NOT NULL DEFAULT ''`,
  `posts ADD COLUMN tldr TEXT NOT NULL DEFAULT ''`,
  `posts ADD COLUMN faq TEXT NOT NULL DEFAULT ''`,
];

let ready = false;

export async function ensureSchema(env) {
  if (ready) return true;
  if (!env.DB) return false;
  try {
    const row = await env.DB.prepare(`SELECT v FROM meta WHERE k = 'schema'`).first();
    if (row && row.v === SCHEMA_VERSION) { ready = true; return true; }
  } catch (e) { /* 아직 표가 없어요 */ }
  await env.DB.batch(STATEMENTS.map((s) => env.DB.prepare(s)));
  // 나중에 더한 칸. 이미 있으면 오류가 나므로 하나씩 해 보고 넘어가요.
  for (const col of ADDED_COLUMNS) {
    try { await env.DB.prepare(`ALTER TABLE ${col}`).run(); } catch (e) { /* 이미 있어요 */ }
  }
  await env.DB.prepare(`INSERT INTO meta (k, v) VALUES ('ver', '1') ON CONFLICT (k) DO NOTHING`).run();
  await seedGuides(env);
  await seedMall(env);
  // 씨앗까지 다 넣은 뒤에 표시해요. 중간에 끊기면 다음 요청이 이어서 해요.
  await env.DB.prepare(`INSERT INTO meta (k, v) VALUES ('schema', ?) ON CONFLICT (k) DO UPDATE SET v = excluded.v`).bind(SCHEMA_VERSION).run();
  ready = true;
  return true;
}

// 정보 글 묶음을 넣어요. 관리 화면에서 지우거나 고친 글은 다시 덮어쓰지 않아요.
// 글마다 v(처음 들어간 묶음 판)가 있어서, 판이 오르면 새로 생긴 글만 더하고(지운 글은 되살리지 않음)
// 손대지 않은 글은 정해진 칸만 새 값으로 맞춰요.
const SEED_COLS = ['code', 'kind', 'slug', 'title', 'lead', 'scope', 'body', 'description', 'photo', 'situations', 'keywords', 'deadline',
  'checked_at', 'next_check', 'cta', 'links', 'related', 'files', 'sort', 'tags', 'income', 'region', 'topic'];
function seedVal(g, f) {
  if (f === 'related') return (g.related || []).join(' ');
  if (f === 'links' || f === 'files') return JSON.stringify(g[f] || []);
  if (f === 'cta') return g.cta ? JSON.stringify(g.cta) : '';
  if (f === 'sort' || f === 'income') return Number(g[f]) || 0;
  return g[f] == null ? '' : String(g[f]);
}
function insertStmt(env, g, created, updated) {
  return env.DB.prepare(`INSERT OR IGNORE INTO guides (${SEED_COLS.join(', ')}, status, created_at, updated_at)
    VALUES (${SEED_COLS.map(() => '?').join(', ')}, 'published', ?, ?)`).bind(...SEED_COLS.map((f) => seedVal(g, f)), created, updated);
}
async function seedGuides(env) {
  const done = await getMeta(env, 'guides_seed');
  if (done === GUIDES_SEED_VER) return;
  const now = new Date().toISOString();
  const created = (g) => `${g.checked_at || now.slice(0, 10)}T00:00:00.000Z`;
  let stmts = [];
  if (done) {
    // 손대지 않은 글 = 처음 넣을 때 찍힌 updated_at이 그대로인 글
    const base = await env.DB.prepare('SELECT updated_at AS u, COUNT(*) AS n FROM guides GROUP BY updated_at ORDER BY n DESC LIMIT 1').first();
    const stamp = base && base.n > 1 ? base.u : now;
    const prev = Number(done) || 1;
    for (const g of GUIDES_SEED) {
      if ((g.v || 1) > prev) stmts.push(insertStmt(env, g, created(g), stamp));
      // 이번 판(pv)에서 고친 글만, 관리 화면에서 손대지 않은 경우에 새 값으로 맞춰요
      else if ((g.pv || 1) > prev && base && base.n > 1) {
        stmts.push(env.DB.prepare(`UPDATE guides SET ${GUIDES_PATCH_FIELDS.map((f) => `${f} = ?`).join(', ')} WHERE code = ? AND updated_at = ?`)
          .bind(...GUIDES_PATCH_FIELDS.map((f) => seedVal(g, f)), g.code, stamp));
      }
    }
  } else {
    stmts = GUIDES_SEED.map((g) => insertStmt(env, g, created(g), now));
  }
  for (let i = 0; i < stmts.length; i += 25) await env.DB.batch(stmts.slice(i, i + 25));
  await setMeta(env, 'guides_seed', GUIDES_SEED_VER);
  await bumpVersion(env);
}

// 픽키몰 품목 묶음. 관리 화면에서 고친 품목(edited = 1)은 덮어쓰지 않아요.
const MALL_COLS = ['code', 'shelf', 'name', 'line', 'checks', 'guides', 'kw', 'link', 'slink', 'ptitle', 'pimg', 'sort'];
const mallVal = (x, f) => (f === 'checks' ? (x.checks || []).join('\n') : f === 'guides' ? (x.guides || []).join(' ') : f === 'sort' ? Number(x.sort) || 0 : String(x[f] == null ? '' : x[f]));
async function seedMall(env) {
  const done = await getMeta(env, 'mall_seed');
  if (done === MALL_SEED_VER) return;
  const now = new Date().toISOString();
  // 지금 들어 있는 품목과 비교해서, 없는 것만 넣고 바뀐 것만 고쳐요(요청 하나에 일이 몰리지 않게).
  const { results } = await env.DB.prepare(`SELECT ${MALL_COLS.join(', ')}, edited FROM mall_items`).all();
  const have = new Map((results || []).map((r) => [r.code, r]));
  const stmts = [];
  for (const x of MALL_SEED) {
    const r = have.get(x.code);
    if (!r) {
      stmts.push(env.DB.prepare(`INSERT OR IGNORE INTO mall_items (${MALL_COLS.join(', ')}, updated_at) VALUES (${MALL_COLS.map(() => '?').join(', ')}, ?)`).bind(...MALL_COLS.map((f) => mallVal(x, f)), now));
    } else if (done && !r.edited && MALL_COLS.slice(1).some((f) => String(r[f] ?? '') !== String(mallVal(x, f)))) {
      stmts.push(env.DB.prepare(`UPDATE mall_items SET ${MALL_COLS.slice(1).map((f) => `${f} = ?`).join(', ')}, updated_at = ? WHERE code = ? AND edited = 0`).bind(...MALL_COLS.slice(1).map((f) => mallVal(x, f)), now, x.code));
    }
  }
  for (let i = 0; i < stmts.length; i += 50) await env.DB.batch(stmts.slice(i, i + 50));
  await setMeta(env, 'mall_seed', MALL_SEED_VER);
  if (stmts.length) await bumpVersion(env);
}

// 글을 고칠 때마다 올려요. 공개 화면 캐시가 이 숫자로 새로 만들어져요.
let verMemo = { v: '', at: 0 };
export async function bumpVersion(env) {
  verMemo = { v: '', at: 0 };
  await env.DB.prepare(`INSERT INTO meta (k, v) VALUES ('ver', '1') ON CONFLICT (k) DO UPDATE SET v = CAST(CAST(v AS INTEGER) + 1 AS TEXT)`).run();
}
// 화면마다 데이터베이스를 묻지 않게 20초 동안 기억해요 (고친 글은 늦어도 20초 안에 보여요)
export async function contentVersion(env) {
  if (verMemo.v && Date.now() - verMemo.at < 20e3) return verMemo.v;
  const row = await env.DB.prepare(`SELECT v FROM meta WHERE k = 'ver'`).first();
  verMemo = { v: row ? row.v : '0', at: Date.now() };
  return verMemo.v;
}

export async function getMeta(env, k) {
  const row = await env.DB.prepare('SELECT v FROM meta WHERE k = ?').bind(k).first();
  return row ? row.v : '';
}
export async function setMeta(env, k, v) {
  await env.DB.prepare('INSERT INTO meta (k, v) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET v = excluded.v').bind(k, String(v)).run();
}
