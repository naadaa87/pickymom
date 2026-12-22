// 쿠팡 파트너스 API: 실적(클릭·주문·취소·수익)을 하루 한 번 가져와 관리 화면에 보여 줘요.
//
// 지키는 것
// - 열쇠 두 개(COUPANG_ACCESS_KEY, COUPANG_SECRET_KEY)는 Cloudflare의 Secret에만 있어요. 화면, 기록, 저장소에 남기지 않아요.
// - 한 번에 네 번만 불러요. 하루 한 번(오후 3시 20분 뒤 첫 방문 때), 손으로 새로 고침은 한 시간에 한 번.
//   쿠팡은 짧은 시간에 많이 부르면 24시간 막고, 거듭되면 기능을 닫아요. 룰룰·면면과 계정이 같아 한도도 함께 써요.
// - 막혔다는 답(403·429)이 오면 사흘 동안 스스로 부르지 않아요.
// - 방문자 화면에는 아무 영향이 없어요. 실적 숫자는 로그인한 관리 화면에서만 보여요.
import { json, fail, nowIso, kstDay } from './util.js';
import { getMeta, setMeta } from './schema.js';

const HOST = 'https://api-gateway.coupang.com';
const ROOT = '/v2/providers/affiliate_open_api/apis/openapi/v1';
const DAYS = 30; // 한 번에 물을 수 있는 가장 긴 기간
const KINDS = ['clicks', 'orders', 'cancels', 'commission'];

export const hasKeys = (env) => !!(String(env.COUPANG_ACCESS_KEY || '').trim() && String(env.COUPANG_SECRET_KEY || '').trim());

// 서명: 'yyMMddTHHmmssZ' + 방식 + 주소 + 물음표 뒤
export async function sign(accessKey, secretKey, method, path, query, now = new Date()) {
  const at = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '').slice(2);
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secretKey), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, enc.encode(at + method + path + query));
  const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `CEA algorithm=HmacSHA256, access-key=${accessKey}, signed-date=${at}, signature=${hex}`;
}

async function call(env, path, params) {
  const query = new URLSearchParams(params).toString();
  const auth = await sign(String(env.COUPANG_ACCESS_KEY).trim(), String(env.COUPANG_SECRET_KEY).trim(), 'GET', ROOT + path, query);
  const res = await fetch(`${HOST}${ROOT}${path}?${query}`, { headers: { authorization: auth, 'content-type': 'application/json;charset=UTF-8' }, signal: AbortSignal.timeout(20000) });
  let d = null;
  try { d = await res.json(); } catch (e) { /* 본문이 없을 때 */ }
  const code = d && d.rCode != null ? String(d.rCode) : '';
  if (!res.ok || (code && code !== '0')) {
    const err = new Error(String((d && (d.rMessage || d.message)) || '').slice(0, 120));
    err.status = res.ok ? Number(code) || 500 : res.status;
    throw err;
  }
  return Array.isArray(d && d.data) ? d.data : [];
}

const num = (v) => { const n = Number(v); return Number.isFinite(n) ? n : 0; };
const dayOf = (v) => { const s = String(v || '').replace(/\D/g, '').slice(0, 8); return s.length === 8 ? `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6)}` : ''; };

// 받은 줄들을 날짜·채널별로 더해요. 주문한 상품 이름이나 주문 번호는 저장하지 않아요.
export function sumUp(got) {
  const by = new Map();
  const cell = (r) => {
    const day = dayOf(r.date);
    if (!day) return null;
    const sub = String(r.subId || '').slice(0, 40);
    const k = `${day}|${sub}`;
    if (!by.has(k)) by.set(k, { day, sub, clicks: 0, orders: 0, cancels: 0, gmv: 0, commission: 0 });
    return by.get(k);
  };
  for (const r of got.clicks || []) { const c = cell(r); if (c) c.clicks += num(r.click != null ? r.click : r.clicks); }
  for (const r of got.orders || []) { const c = cell(r); if (c) { c.orders += 1; c.gmv += num(r.gmv); } }
  for (const r of got.cancels || []) { const c = cell(r); if (c) c.cancels += 1; }
  for (const r of got.commission || []) { const c = cell(r); if (c) c.commission += num(r.commission); }
  return [...by.values()];
}

async function takeTurn(env, tag) {
  const r = await env.DB.prepare(`INSERT INTO meta (k, v) VALUES ('cp_turn', ?) ON CONFLICT (k) DO UPDATE SET v = excluded.v WHERE meta.v != excluded.v`).bind(tag).run();
  return !!(r.meta && r.meta.changes);
}
export async function cpLast(env) { try { return JSON.parse((await getMeta(env, 'cp_last')) || 'null'); } catch (e) { return null; } }

export async function pullReports(env) {
  const end = kstDay();
  const start = kstDay(new Date(Date.now() - (DAYS - 1) * 864e5));
  const q = { startDate: start.replace(/-/g, ''), endDate: end.replace(/-/g, ''), page: '0' };
  const got = {};
  const last = { at: nowIso(), day: end, ok: false, status: 200, msg: '', rows: {}, keys: {} };
  try {
    for (const k of KINDS) {
      got[k] = await call(env, `/reports/${k}`, q);
      last.rows[k] = got[k].length;
      if (got[k][0]) last.keys[k] = Object.keys(got[k][0]).join(','); // 칸 이름만. 값은 남기지 않아요
      await new Promise((r) => setTimeout(r, 400));
    }
    const rows = sumUp(got);
    const st = [env.DB.prepare('DELETE FROM cp_daily WHERE day >= ?').bind(start)];
    for (const r of rows) {
      st.push(env.DB.prepare('INSERT OR REPLACE INTO cp_daily (day, sub, clicks, orders, cancels, gmv, commission) VALUES (?, ?, ?, ?, ?, ?, ?)')
        .bind(r.day, r.sub, r.clicks, r.orders, r.cancels, r.gmv, r.commission));
    }
    await env.DB.batch(st);
    last.ok = true;
  } catch (e) {
    last.status = e.status || 0;
    last.msg = String(e.message || '').slice(0, 120);
  }
  await setMeta(env, 'cp_last', JSON.stringify(last));
  return last;
}

// 방문이 있을 때 뒤에서 한 번. 오후 3시 20분(한국 시간) 뒤, 하루 한 번만 (열쇠를 처음 넣었을 때는 바로)
let checkedAt = 0;
export async function dailyPull(env) {
  if (!hasKeys(env) || Date.now() - checkedAt < 300e3) return;
  checkedAt = Date.now();
  const last = await cpLast(env);
  const kst = new Date(Date.now() + 9 * 3600e3);
  if (last) {
    if (kst.getUTCHours() * 60 + kst.getUTCMinutes() < 15 * 60 + 20) return;
    if (last.day === kstDay() && new Date(Date.parse(last.at) + 9 * 3600e3).getUTCHours() >= 15) return;
    if (!last.ok && [401, 403, 429].includes(last.status) && Date.now() - Date.parse(last.at) < 3 * 864e5) return;
  }
  if (!(await takeTurn(env, last ? `d${kstDay()}` : 'first'))) return;
  await pullReports(env);
}

// ───────── 관리 화면 ─────────
export async function cpAdmin(env) {
  const from = kstDay(new Date(Date.now() - (DAYS - 1) * 864e5));
  const { results } = await env.DB.prepare('SELECT sub, SUM(clicks) AS clicks, SUM(orders) AS orders, SUM(cancels) AS cancels, SUM(gmv) AS gmv, SUM(commission) AS commission FROM cp_daily WHERE day >= ? GROUP BY sub ORDER BY commission DESC, clicks DESC').bind(from).all();
  const days = await env.DB.prepare('SELECT day, SUM(clicks) AS clicks, SUM(orders) AS orders, SUM(commission) AS commission FROM cp_daily WHERE day >= ? GROUP BY day ORDER BY day DESC LIMIT 14').bind(from).all();
  const last = await cpLast(env);
  return json({ ok: true, keys: hasKeys(env), from, last: last && { at: last.at, ok: last.ok, status: last.status, msg: last.msg }, subs: results, days: days.results });
}
export async function cpRefresh(env) {
  if (!hasKeys(env)) return fail('Cloudflare에 쿠팡 API 열쇠를 먼저 넣어 주세요.');
  const last = await cpLast(env);
  // 열쇠가 틀려 거절된 때(401)는 고친 뒤 5분이면 다시 해 볼 수 있어요
  const wait = last && !last.ok && last.status === 401 ? 300e3 : 3600e3;
  if (last && Date.now() - Date.parse(last.at) < wait) return fail(wait < 3600e3 ? '5분 뒤에 다시 눌러 주세요.' : '방금 불러왔어요. 한 시간에 한 번만 새로 부를 수 있어요.');
  if (!(await takeTurn(env, `m${nowIso().slice(0, 15)}`))) return fail('이미 불러오는 중이에요.');
  const r = await pullReports(env);
  return r.ok ? cpAdmin(env) : fail(`쿠팡이 답을 주지 않았어요 (${r.status}). ${r.msg}`);
}
