// 번역: 한국어 글을 영어·중국어·일본어로 옮겨 tr 표에 저장해요.
// - Cloudflare Workers AI(바인딩 이름 AI)를 써요. 연결돼 있지 않으면 번역 없이 한국어 글만 보여요.
// - 원문이 바뀌지 않은 조각은 다시 번역하지 않아요(src_hash로 비교).
// - 공개 화면에서는 localize…() 로 번역을 덮어씌워요.
import { nowIso } from './util.js';
import { FOREIGN, LANG_META, preset, isPreset } from './i18n.js';

// 위에서부터 차례로 시도해요. Cloudflare 환경 변수 TRANSLATE_MODEL 로 바꿀 수 있어요.
const MODELS = [
  '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
  '@cf/meta/llama-4-scout-17b-16e-instruct',
  '@cf/openai/gpt-oss-120b',
];
const M2M = '@cf/meta/m2m100-1.2b';
const M2M_LANG = { en: 'english', zh: 'chinese', ja: 'japanese' };

export const translationReady = (env) => !!(env.AI || env.TRANSLATE_FAKE);

function hash(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(16) + ':' + text.length;
}

function textOf(r) {
  if (!r) return '';
  if (typeof r === 'string') return r;
  if (typeof r.response === 'string') return r.response;
  if (r.response && typeof r.response === 'object') return JSON.stringify(r.response);
  if (typeof r.output_text === 'string') return r.output_text;
  if (r.choices && r.choices[0] && r.choices[0].message) return String(r.choices[0].message.content || '');
  if (Array.isArray(r.output)) {
    return r.output.map((o) => (Array.isArray(o.content) ? o.content.map((c) => c.text || '').join('') : '')).join('');
  }
  if (r.result) return textOf(r.result);
  return '';
}

async function runModel(env, system, user, maxTokens) {
  if (env.TRANSLATE_FAKE) {
    // 개발용: AI 없이 흐름만 시험해요. 줄마다 (언어) 표시를 붙여 돌려줘요.
    const tag = system.match(/into natural ([A-Za-z ]+)\./);
    const mark = tag ? tag[1].slice(0, 2).toUpperCase() : 'XX';
    const text = user.split('\n').map((l) => (!l.trim() || /^!\[/.test(l.trim()) ? l : l.replace(/^(\[\[\d+\]\] ?|#{2,3} |- |\d+\. |> |Q: |A: )?(.*)$/, `$1(${mark}) $2`))).join('\n');
    return { text, model: 'fake' };
  }
  const list = [env.TRANSLATE_MODEL, ...MODELS].filter(Boolean);
  let lastErr = null;
  for (const model of list) {
    try {
      const r = await env.AI.run(model, {
        messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
        max_tokens: maxTokens, temperature: 0.2,
      });
      const text = textOf(r).trim();
      if (text) return { text, model };
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('번역 모델이 답하지 않았어요.');
}

const systemPrompt = (lang) => `You are a professional translator. Translate Korean text from a personal product-review blog written by a Korean mom into natural ${LANG_META[lang].ai}.
Rules:
- Keep the plain, honest, friendly first-person tone. Do not add, remove, soften or exaggerate anything.
- Do not add health, safety or performance claims that are not in the source.
- Keep product names recognizable; translate generic product names.
- Output only the translation. No notes, no explanations, no quotation marks around the result.`;

// 짧은 글 여러 개를 한 번에: [[번호]] 표시를 그대로 돌려받아요.
async function translateShort(env, lang, texts) {
  const out = new Array(texts.length).fill('');
  let model = '';
  for (let start = 0; start < texts.length; start += 20) {
    const chunk = texts.slice(start, start + 20);
    const user = chunk.map((t, i) => `[[${i + 1}]] ${t.replace(/\s*\n\s*/g, ' ')}`).join('\n');
    try {
      const r = await runModel(env, `${systemPrompt(lang)}\n- The input is a numbered list. Translate every item and keep each [[number]] marker at the start of its line, one item per line.`, user, 2500);
      model = r.model;
      const re = /\[\[(\d+)\]\]\s*([^\n]*)/g;
      let m;
      while ((m = re.exec(r.text))) {
        const i = Number(m[1]) - 1;
        if (i >= 0 && i < chunk.length && m[2].trim()) out[start + i] = m[2].trim();
      }
    } catch (e) { /* 아래에서 하나씩 다시 해 봐요 */ }
    for (let i = 0; i < chunk.length; i++) {
      if (out[start + i]) continue;
      out[start + i] = await translateOne(env, lang, chunk[i]);
    }
  }
  return { out, model };
}

async function translateOne(env, lang, text) {
  try {
    const r = await runModel(env, systemPrompt(lang), text, 600);
    return r.text.replace(/^\[\[\d+\]\]\s*/, '').trim();
  } catch (e) {
    if (!env.AI) return '';
    try {
      const r = await env.AI.run(M2M, { text, source_lang: 'korean', target_lang: M2M_LANG[lang] });
      return String((r && (r.translated_text || (r.result && r.result.translated_text))) || '').trim();
    } catch (e2) { return ''; }
  }
}

// 긴 글(본문): 문단 묶음으로 나눠 번역하고 마크다운 표시는 그대로 둬요.
async function translateLong(env, lang, text) {
  const blocks = text.split(/\n{2,}/);
  const groups = [];
  let cur = '';
  for (const b of blocks) {
    if (cur && (cur.length + b.length) > 2200) { groups.push(cur); cur = b; } else cur = cur ? `${cur}\n\n${b}` : b;
  }
  if (cur) groups.push(cur);
  const outs = [];
  for (const g of groups) {
    const r = await runModel(env, `${systemPrompt(lang)}\n- The text is Markdown. Keep the Markdown exactly: headings (##, ###), list markers (-, 1.), bold (**), blank lines, and line breaks.\n- Never change URLs or image paths inside ( ). In ![alt](path) translate only the alt text. For FAQ text keep the "Q:" and "A:" prefixes.`, g, 4000);
    outs.push(r.text.replace(/^```(?:markdown)?\n?|\n?```$/g, '').trim());
  }
  return outs.join('\n\n');
}

// 번역할 조각 모으기
async function collectPost(env, id) {
  const post = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(id).first();
  if (!post) return null;
  const parts = [];
  const add = (kind, refId, field, text, long = false) => {
    const t = String(text || '').trim();
    if (t && !isPreset(t)) parts.push({ kind, ref_id: refId, field, text: t, long });
  };
  add('post', id, 'title', post.title);
  add('post', id, 'summary', post.summary);
  add('post', id, 'item', post.item);
  add('post', id, 'keywords', post.keywords);
  add('post', id, 'tldr', post.tldr, post.tldr.includes('\n'));
  add('post', id, 'body', post.body, true);
  add('post', id, 'downside', post.downside, true);
  add('post', id, 'faq', post.faq, true);
  const { results: products } = await env.DB.prepare('SELECT * FROM products WHERE post_id = ?').bind(id).all();
  for (const x of products) {
    add('product', x.id, 'name', x.name);
    add('product', x.id, 'one_line', x.one_line);
    add('product', x.id, 'shop', x.shop);
  }
  if (products.length) {
    const q = products.map(() => '?').join(',');
    const ids = products.map((x) => x.id);
    const { results: checks } = await env.DB.prepare(`SELECT * FROM checks WHERE product_id IN (${q})`).bind(...ids).all();
    for (const c of checks) { add('check', c.id, 'label', c.label); add('check', c.id, 'note', c.note); }
    const { results: fus } = await env.DB.prepare(`SELECT * FROM followups WHERE skipped = 0 AND product_id IN (${q})`).bind(...ids).all();
    for (const f of fus) add('followup', f.id, 'content', f.content, f.content.includes('\n') || f.content.length > 300);
  }
  return parts;
}
async function collectList(env, id) {
  const list = await env.DB.prepare('SELECT * FROM lists WHERE id = ?').bind(id).first();
  if (!list) return null;
  const parts = [];
  const add = (kind, refId, field, text, long = false) => {
    const t = String(text || '').trim();
    if (t && !isPreset(t)) parts.push({ kind, ref_id: refId, field, text: t, long });
  };
  add('list', id, 'title', list.title);
  add('list', id, 'intro', list.intro, true);
  const { results } = await env.DB.prepare('SELECT * FROM list_items WHERE list_id = ?').bind(id).all();
  for (const it of results) { add('item', it.id, 'grp', it.grp); add('item', it.id, 'name', it.name); add('item', it.id, 'note', it.note); }
  return parts;
}

// 한 글(또는 목록)을 한 언어로 번역
export async function translate(env, kind, id, lang, force = false) {
  if (!FOREIGN.includes(lang)) throw new Error('없는 언어예요.');
  const parts = kind === 'list' ? await collectList(env, id) : await collectPost(env, id);
  if (!parts) return { found: false };
  // 이미 번역한 조각은 건너뛰어요.
  const have = new Map();
  for (const k of [...new Set(parts.map((p) => p.kind))]) {
    const ids = [...new Set(parts.filter((p) => p.kind === k).map((p) => p.ref_id))];
    for (let i = 0; i < ids.length; i += 80) {
      const slice = ids.slice(i, i + 80);
      const { results } = await env.DB.prepare(`SELECT ref_id, field, src_hash FROM tr WHERE kind = ? AND lang = ? AND ref_id IN (${slice.map(() => '?').join(',')})`).bind(k, lang, ...slice).all();
      for (const r of results) have.set(`${k}:${r.ref_id}:${r.field}`, r.src_hash);
    }
  }
  const todo = parts.filter((p) => force || have.get(`${p.kind}:${p.ref_id}:${p.field}`) !== hash(p.text));
  // 같은 낱말(묶음 이름, 체크 항목 등)은 한 번만 번역해요.
  const shortTexts = [...new Set(todo.filter((p) => !p.long).map((p) => p.text))];
  let model = '';
  const shortMap = new Map();
  if (shortTexts.length) {
    const r = await translateShort(env, lang, shortTexts);
    model = r.model;
    shortTexts.forEach((t, i) => shortMap.set(t, r.out[i]));
  }
  const now = nowIso();
  const stmts = [];
  let done = 0;
  for (const p of todo) {
    let value = '';
    if (p.long) {
      try { value = await translateLong(env, lang, p.text); } catch (e) { value = ''; }
    } else value = shortMap.get(p.text) || '';
    if (!value) continue;
    done++;
    stmts.push(env.DB.prepare('INSERT INTO tr (kind, ref_id, lang, field, value, src_hash, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (kind, ref_id, lang, field) DO UPDATE SET value = excluded.value, src_hash = excluded.src_hash, updated_at = excluded.updated_at')
      .bind(p.kind, p.ref_id, lang, p.field, value, hash(p.text), now));
  }
  for (let i = 0; i < stmts.length; i += 40) await env.DB.batch(stmts.slice(i, i + 40));
  return { found: true, total: parts.length, done, skipped: parts.length - todo.length, failed: todo.length - done, model };
}

// 글이나 목록을 지울 때 번역도 지워요.
export async function dropTranslations(env, kind, ids) {
  if (!ids.length) return;
  await env.DB.prepare(`DELETE FROM tr WHERE kind = ? AND ref_id IN (${ids.map(() => '?').join(',')})`).bind(kind, ...ids).run();
}

// 관리 화면: 글별 번역 상태
export async function translationStatus(env) {
  const { results: posts } = await env.DB.prepare(`SELECT id, type, title, status, publish_at, updated_at, refreshed_at FROM posts WHERE status IN ('published', 'scheduled') ORDER BY publish_at DESC LIMIT 300`).all();
  const { results: lists } = await env.DB.prepare(`SELECT id, title, updated_at FROM lists WHERE status = 'published' ORDER BY sort, id`).all();
  const { results: rows } = await env.DB.prepare(`SELECT kind, ref_id, lang, src_hash, updated_at FROM tr WHERE field = 'title' AND kind IN ('post', 'list')`).all();
  const state = (kind, o) => {
    const langs = {};
    for (const l of FOREIGN) {
      const r = rows.find((x) => x.kind === kind && x.ref_id === o.id && x.lang === l);
      const changed = [o.updated_at, o.refreshed_at].filter(Boolean).sort().pop() || '';
      langs[l] = !r ? 'none' : (r.src_hash !== hash(String(o.title).trim()) || (changed && r.updated_at < changed) ? 'stale' : 'ok');
    }
    return langs;
  };
  return {
    ready: translationReady(env),
    posts: posts.map((p) => ({ id: p.id, type: p.type, title: p.title, langs: state('post', p) })),
    lists: lists.map((l) => ({ id: l.id, title: l.title, langs: state('list', l) })),
  };
}

// ───────── 공개 화면: 번역 덮어씌우기 ─────────
async function rowsFor(env, lang, kind, ids) {
  const out = [];
  for (let i = 0; i < ids.length; i += 80) {
    const slice = ids.slice(i, i + 80);
    const { results } = await env.DB.prepare(`SELECT ref_id, field, value FROM tr WHERE lang = ? AND kind = ? AND ref_id IN (${slice.map(() => '?').join(',')})`).bind(lang, kind, ...slice).all();
    out.push(...results);
  }
  return out;
}
const applyRows = (rows, byId, fields) => {
  for (const r of rows) {
    const o = byId.get(r.ref_id);
    if (o && fields.includes(r.field) && r.value) o[r.field] = r.value;
  }
};
const presetField = (o, field, lang) => { const v = preset(lang, o[field]); if (v) o[field] = v; };

// 글 목록·글 한 편에 번역을 입혀요. 번역(제목)이 없는 글은 translated = false 로 남아요.
export async function localizePosts(env, posts, lang) {
  for (const p of posts) p.translated = lang === 'ko';
  if (lang === 'ko' || !posts.length) return posts;
  const postById = new Map(posts.map((p) => [p.id, p]));
  const pRows = await rowsFor(env, lang, 'post', [...postById.keys()]);
  for (const r of pRows) if (r.field === 'title' && r.value) postById.get(r.ref_id).translated = true;
  // 번역이 있는 글만 덮어써요. 없는 글은 한국어 그대로 두고 한국어 화면으로 이어 줘요.
  const done = new Map([...postById].filter(([, p]) => p.translated));
  applyRows(pRows, done, ['title', 'summary', 'item', 'keywords', 'tldr', 'body', 'downside', 'faq']);
  const products = [];
  for (const p of done.values()) {
    presetField(p, 'item', lang); presetField(p, 'period', lang);
    for (const x of p.products || []) products.push(x);
    if (p.lead && !(p.products || []).includes(p.lead)) products.push(p.lead);
  }
  if (products.length) {
    const xById = new Map(products.map((x) => [x.id, x]));
    applyRows(await rowsFor(env, lang, 'product', [...xById.keys()]), xById, ['name', 'one_line', 'shop']);
    const checks = []; const fus = [];
    for (const x of products) {
      presetField(x, 'price_band', lang); presetField(x, 'shop', lang);
      for (const c of x.checks || []) checks.push(c);
      for (const f of x.followups || []) fus.push(f);
    }
    if (checks.length) {
      const cById = new Map(checks.map((c) => [c.id, c]));
      applyRows(await rowsFor(env, lang, 'check', [...cById.keys()]), cById, ['label', 'note']);
      for (const c of checks) presetField(c, 'label', lang);
    }
    if (fus.length) {
      const fById = new Map(fus.map((f) => [f.id, f]));
      applyRows(await rowsFor(env, lang, 'followup', [...fById.keys()]), fById, ['content']);
    }
  }
  return posts;
}

export async function localizeLists(env, lists, lang) {
  for (const l of lists) l.translated = lang === 'ko';
  if (lang === 'ko' || !lists.length) return lists;
  const byId = new Map(lists.map((l) => [l.id, l]));
  const rows = await rowsFor(env, lang, 'list', [...byId.keys()]);
  for (const r of rows) if (r.field === 'title' && r.value) byId.get(r.ref_id).translated = true;
  const done = new Map([...byId].filter(([, l]) => l.translated));
  applyRows(rows, done, ['title', 'intro']);
  const items = [];
  for (const l of done.values()) for (const it of l.items || []) items.push(it);
  if (items.length) {
    const iById = new Map(items.map((it) => [it.id, it]));
    applyRows(await rowsFor(env, lang, 'item', [...iById.keys()]), iById, ['grp', 'name', 'note']);
    for (const it of items) { presetField(it, 'grp', lang); presetField(it, 'name', lang); }
  }
  return lists;
}

// 어떤 언어로 번역돼 있는지 (hreflang, 언어 고르기에 써요)
export async function translatedLangs(env, kind, id) {
  const { results } = await env.DB.prepare(`SELECT lang FROM tr WHERE kind = ? AND ref_id = ? AND field = 'title' AND value <> ''`).bind(kind, id).all();
  return ['ko', ...FOREIGN.filter((l) => results.some((r) => r.lang === l))];
}
