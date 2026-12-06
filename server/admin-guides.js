// 관리 화면 API: 정보 글(지원금·생활꿀팁·서식)과 제보함
import { json, fail, readBody, clip, nowIso, kstDay } from './util.js';
import { bumpVersion } from './schema.js';
import { KINDS, SITUATIONS, decorate, guidePath } from './guides.js';
import { PHOTOS, PHOTO_MAP } from './photos.js';
import { pingIndexNow } from './seo.js';

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const httpsUrl = (u) => (/^https:\/\/[^\s"'<>]{4,500}$/i.test(String(u || '').trim()) ? String(u).trim() : '');
const fileHref = (u) => {
  const s = String(u || '').trim();
  return /^\/files\/[A-Za-z0-9._-]{1,120}$/.test(s) ? s : httpsUrl(s);
};
const addDays = (day, n) => new Date(Date.parse(day + 'T00:00:00Z') + n * 86400e3).toISOString().slice(0, 10);
// 다음 확인까지: 지원금 한 달, 서식 석 달, 생활꿀팁 여섯 달
export const RECHECK_DAYS = { benefit: 30, form: 90, life: 180 };

export async function listAdminGuides(env) {
  const { results } = await env.DB.prepare(`SELECT id, code, kind, slug, title, photo, status, deadline, checked_at, next_check, situations, files, updated_at, sort FROM guides ORDER BY sort DESC, id DESC`).all();
  const r = await env.DB.prepare(`SELECT COUNT(*) AS n FROM reports WHERE status = 'new'`).first();
  return json({ ok: true, today: kstDay(), guides: results.map(decorate), reports: r ? r.n : 0 });
}

export async function getGuide(env, id) {
  const g = decorate(await env.DB.prepare('SELECT * FROM guides WHERE id = ?').bind(id).first());
  if (!g) return fail('글을 찾지 못했어요.', 404);
  const { results: all } = await env.DB.prepare('SELECT code, kind, title FROM guides ORDER BY sort DESC, id DESC').all();
  // 바꾼 기록: 바꾼 날 앞 7일과 그날부터 7일의 조회를 나란히
  const path = guidePath(g);
  const { results: logs } = await env.DB.prepare('SELECT day, what FROM guide_log WHERE guide_id = ? ORDER BY id DESC LIMIT 20').bind(id).all();
  const pvBetween = async (from, to) => {
    const r = await env.DB.prepare(`SELECT COALESCE(SUM(n), 0) AS n FROM stat WHERE kind = 'pv' AND k = ? AND day >= ? AND day <= ?`).bind(path, from, to).first();
    return r ? r.n : 0;
  };
  const today = kstDay();
  const log = [];
  for (const l of logs) {
    const after = addDays(l.day, 6);
    log.push({ ...l, before: await pvBetween(addDays(l.day, -7), addDays(l.day, -1)), after: await pvBetween(l.day, after), full: after < today });
  }
  return json({ ok: true, guide: g, all, path, log });
}

export function photoList() {
  return json({ ok: true, photos: PHOTOS });
}

function normalize(b) {
  const kind = KINDS[b.kind] ? b.kind : 'benefit';
  const slug = String(b.slug || '').toLowerCase().trim().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
  const links = (Array.isArray(b.links) ? b.links : []).map((l) => ({ label: clip(l && l.label, 80).trim(), url: httpsUrl(l && l.url) })).filter((l) => l.label && l.url).slice(0, 12);
  const files = (Array.isArray(b.files) ? b.files : []).map((f) => ({
    label: clip(f && f.label, 60).trim(), href: fileHref(f && f.href), name: clip(f && f.name, 120).trim(),
    type: ['PDF', '엑셀', '워드', '한글', '이미지'].includes(f && f.type) ? f.type : '파일',
    desc: clip(f && f.desc, 160).trim(),
  })).filter((f) => f.label && f.href).slice(0, 6);
  let cta = null;
  if (b.cta && (b.cta.text || b.cta.url)) {
    cta = { head: clip(b.cta.head, 20).trim() || '지금 할 일', text: clip(b.cta.text, 300).trim(), label: clip(b.cta.label, 40).trim(), url: httpsUrl(b.cta.url) };
  }
  return {
    kind, slug,
    title: clip(b.title, 120).trim(),
    lead: clip(b.lead, 600).trim(),
    scope: clip(b.scope, 120).trim(),
    body: clip(b.body, 60000),
    description: clip(b.description, 200).trim(),
    photo: PHOTO_MAP[b.photo] ? b.photo : '',
    situations: String(b.situations || '').split(/[\s,]+/).filter((s) => SITUATIONS[s]).join(' '),
    keywords: clip(b.keywords, 200).trim(),
    deadline: DAY.test(b.deadline) ? b.deadline : '',
    checked_at: DAY.test(b.checked_at) ? b.checked_at : kstDay(),
    next_check: DAY.test(b.next_check) ? b.next_check : '',
    cta,
    links,
    related: String(b.related || '').toUpperCase().split(/[\s,]+/).filter((c) => /^[A-Z]{1,3}\d{1,4}$/.test(c)).slice(0, 6).join(' '),
    files,
    status: b.status === 'hidden' ? 'hidden' : 'published',
    tags: String(b.tags || '').toLowerCase().split(/[\s,]+/).filter((t) => FINDER_TAGS.has(t)).join(' '),
    income: Math.max(0, Math.min(300, Math.round(Number(b.income) || 0))),
    region: ['', 'seoul', 'gyeonggi', 'seoul,gyeonggi', 'local'].includes(b.region) ? b.region : '',
    topic: clip(b.topic, 30).trim(),
  };
}
export const FINDER_TAGS = new Set(['all', 'preg', 'baby', 'kid', 'elem', 'teen', 'univ', 'rent', 'move', 'dual', 'jobless', 'multi', 'single', 'parents', 'disab', 'multicul', 'lowinc', 'youth']);

export async function saveGuide(request, env, context) {
  const b = await readBody(request, 200000);
  if (!b) return fail('내용을 읽지 못했어요.');
  const g = normalize(b);
  if (!g.title) return fail('제목을 적어 주세요.');
  if (!g.slug) return fail('주소 영문을 적어 주세요. 예: parent-pay');
  if (!g.lead) return fail('첫 문단을 적어 주세요.');
  if (!g.body.trim()) return fail('본문을 적어 주세요.');
  if (g.kind === 'benefit' && g.status === 'published' && !g.links.length && !(g.cta && g.cta.url) && !/\]\(https:\/\//.test(g.body)) {
    return fail('지원금 글에는 공식 안내 링크가 하나 이상 있어야 공개할 수 있어요.');
  }
  const id = Number(b.id) || 0;
  const dup = await env.DB.prepare('SELECT id FROM guides WHERE kind = ? AND slug = ? AND id <> ?').bind(g.kind, g.slug, id).first();
  if (dup) return fail('같은 주소의 글이 이미 있어요. 주소 영문을 바꿔 주세요.');
  if (!g.next_check) g.next_check = addDays(g.checked_at, RECHECK_DAYS[g.kind]);
  const now = nowIso();
  const vals = [g.kind, g.slug, g.title, g.lead, g.scope, g.body, g.description, g.photo, g.situations, g.keywords, g.deadline, g.checked_at, g.next_check,
    g.cta ? JSON.stringify(g.cta) : '', JSON.stringify(g.links), g.related, JSON.stringify(g.files), g.status, g.tags, g.income, g.region, g.topic];
  let newId = id;
  let changed = [];
  if (id) {
    const old = decorate(await env.DB.prepare('SELECT title, description, cta, files FROM guides WHERE id = ?').bind(id).first());
    if (old) {
      if (old.title !== g.title) changed.push('제목');
      if ((old.description || '') !== g.description) changed.push('검색 설명');
      if (((old.cta && old.cta.label) || '') !== ((g.cta && g.cta.label) || '')) changed.push('신청 단추 이름');
      if ((old.files || []).map((f) => f.label).join('|') !== g.files.map((f) => f.label).join('|')) changed.push('파일 단추 이름');
    }
    const res = await env.DB.prepare(`UPDATE guides SET kind = ?, slug = ?, title = ?, lead = ?, scope = ?, body = ?, description = ?, photo = ?, situations = ?, keywords = ?, deadline = ?, checked_at = ?, next_check = ?, cta = ?, links = ?, related = ?, files = ?, status = ?, tags = ?, income = ?, region = ?, topic = ?, updated_at = ? WHERE id = ?`).bind(...vals, now, id).run();
    if (!res.meta || !res.meta.changes) return fail('글을 찾지 못했어요.', 404);
    if (changed.length) await env.DB.prepare('INSERT INTO guide_log (guide_id, day, what, created_at) VALUES (?, ?, ?, ?)').bind(id, kstDay(), changed.join(', '), now).run();
  } else {
    const prefix = { benefit: 'S', life: 'H', form: 'F' }[g.kind];
    const top = await env.DB.prepare(`SELECT MAX(sort) AS s FROM guides`).first();
    // 새 글 번호: 종류 글자 + 100번대부터 (원고 번호와 겹치지 않게)
    const last = await env.DB.prepare(`SELECT code FROM guides WHERE code LIKE ? ORDER BY CAST(substr(code, 2) AS INTEGER) DESC LIMIT 1`).bind(`${prefix}%`).first();
    const n = Math.max(100, last ? Number(String(last.code).slice(1)) + 1 : 100);
    const r = await env.DB.prepare(`INSERT INTO guides (kind, slug, title, lead, scope, body, description, photo, situations, keywords, deadline, checked_at, next_check, cta, links, related, files, status, tags, income, region, topic, code, sort, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`)
      .bind(...vals, `${prefix}${n}`, ((top && top.s) || 0) + 1, now, now).first();
    newId = r.id;
  }
  await bumpVersion(env);
  if (g.status === 'published' && context) {
    const path = guidePath(g);
    context.waitUntil(pingIndexNow(request, env, [path, KINDS[g.kind].path, '/']).catch(() => null));
  }
  return json({ ok: true, id: newId, path: guidePath(g) });
}

// 원문을 다시 보고 '그대로 맞음' — 확인일만 오늘로
export async function markChecked(env, id) {
  const g = await env.DB.prepare('SELECT kind FROM guides WHERE id = ?').bind(id).first();
  if (!g) return fail('글을 찾지 못했어요.', 404);
  const day = kstDay();
  await env.DB.prepare('UPDATE guides SET checked_at = ?, next_check = ?, updated_at = ? WHERE id = ?').bind(day, addDays(day, RECHECK_DAYS[g.kind] || 30), nowIso(), id).run();
  await bumpVersion(env);
  return json({ ok: true, checked_at: day });
}

export async function deleteGuide(env, id) {
  await env.DB.prepare('DELETE FROM guides WHERE id = ?').bind(id).run();
  await env.DB.prepare('DELETE FROM guide_log WHERE guide_id = ?').bind(id).run();
  await bumpVersion(env);
  return json({ ok: true });
}

// ───────── 제보함 ─────────
export async function listReports(env) {
  // 처리한 지 석 달이 지난 제보의 이메일은 지워요.
  await env.DB.prepare(`UPDATE reports SET contact = '' WHERE status = 'done' AND contact <> '' AND created_at < ?`).bind(new Date(Date.now() - 90 * 86400e3).toISOString()).run();
  const { results } = await env.DB.prepare('SELECT * FROM reports ORDER BY CASE status WHEN \'new\' THEN 0 ELSE 1 END, id DESC LIMIT 200').all();
  return json({ ok: true, reports: results });
}
export async function updateReport(request, env, id) {
  const b = await readBody(request, 500);
  const status = b && b.status === 'new' ? 'new' : 'done';
  await env.DB.prepare('UPDATE reports SET status = ? WHERE id = ?').bind(status, id).run();
  return json({ ok: true });
}
export async function deleteReport(env, id) {
  await env.DB.prepare('DELETE FROM reports WHERE id = ?').bind(id).run();
  return json({ ok: true });
}
