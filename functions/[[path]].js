// 픽키맘 서버 (Cloudflare Pages Functions)
// 정적 파일(/assets, /admin, 아이콘)을 뺀 모든 주소가 여기로 와요. 실제 처리는 server/ 폴더에 있어요.
//
// Cloudflare 설정 (Pages 프로젝트 → 설정)
// - D1 데이터베이스 바인딩: 변수 이름 DB (필수)
// - 비밀 값: ADMIN_PASSWORD (필수, 관리 화면 비밀번호)
// - Workers AI 바인딩: 변수 이름 AI (선택. 영어·중국어·일본어 자동 번역에 써요)
// - R2 버킷 바인딩: 변수 이름 IMAGES (선택. 없으면 사진을 D1에 저장해요)
// 표는 처음 요청이 들어올 때 저절로 만들어져요.

import { json, fail, html, readBody, isBot, kstDay } from '../server/util.js';
import { ensureSchema, contentVersion, getMeta, setMeta } from '../server/schema.js';
import { loadRuntime, CANON, CANON_HOST, isLocalHost } from '../server/runtime.js';
import { partnershipPage, submitInquiry } from '../server/partner.js';
import { adminLogin, adminAuthed } from '../server/auth.js';
import { admin } from '../server/admin.js';
import { serveImage } from '../server/images.js';
import { sitemap, rss, robots, jsonFeed, allPaths } from '../server/feeds.js';
import { page, ASSET_VER } from '../server/layout.js';
import { splitLang } from '../server/i18n.js';
import { hit, botName, countBot } from '../server/track.js';
import { llmsTxt, postMarkdown, pingIndexNow, indexNowKey } from '../server/seo.js';
import { loadPost, postPath } from '../server/data.js';
import { translationReady } from '../server/translate.js';
import { guideListPage, guidePage, guideMarkdown, guideIcs, situationPage, faqHubPage, KINDS, SITUATIONS } from '../server/guides.js';
import { topicsIndex, topicPage } from '../server/topic-pages.js';
import { toolsHub, toolPage, myPage, TOOLS } from '../server/tools.js';
import { mallPage, mallClick } from '../server/mall.js';
import { hasKeys, dailyPull, cpLast } from '../server/coupang.js';
import { clip, sameOrigin, tooMany, logAction, ipHashOf, nowIso } from '../server/util.js';

import { CATS as CAT_LABELS } from '../server/labels.js';
const KIND_BY_PATH = { benefits: 'benefit', life: 'life', forms: 'form' };
import {
  homePage, reviewListPage, postPage, diaryListPage, listIndexPage, listPage, tagPage, searchPage,
  aboutPage, disclosurePage, privacyPage, notFoundPage,
} from '../server/pages.js';

const CATS = new Set(Object.keys(CAT_LABELS));

// ───────── API ─────────
async function api(context, parts, url) {
  const { request, env } = context;
  const route = parts[0] || '';
  if (route === 'health') {
    // 검색엔진 알림(IndexNow) 마지막 결과도 함께 보여 줘요. 비밀 값은 넣지 않아요.
    let indexnow = null;
    if (env.DB) { try { const v = JSON.parse((await getMeta(env, 'indexnow_last')) || 'null'); if (v) indexnow = { at: v.at, status: v.status, n: v.n, by: v.by }; } catch (e) { /* 없음 */ } }
    // 쿠팡 API는 연결됐는지만 보여 줘요. 실적 숫자는 넣지 않아요.
    let coupang = { keys: hasKeys(env) };
    if (env.DB && coupang.keys) { const c = await cpLast(env); if (c) coupang = { ...coupang, at: c.at, ok: c.ok, status: c.status, fields: c.keys }; }
    return json({ ok: true, db: !!env.DB, admin: !!env.ADMIN_PASSWORD, images: env.IMAGES ? 'r2' : 'd1', translate: translationReady(env), domain: env.DB && (await getMeta(env, 'domain_live')) === '1' ? CANON : null, indexnow, coupang });
  }
  if (!env.DB) return fail('저장 공간(D1)이 아직 연결되지 않았어요. README의 설정 순서를 확인해 주세요.', 503);
  await ensureSchema(env);
  await loadRuntime(env);

  if (route === 'hit' && request.method === 'POST') {
    try { return await hit(request, env); } catch (e) { return new Response(null, { status: 204 }); }
  }

  if (route === 'click' && request.method === 'POST') {
    // 구매 링크 클릭 수 (날짜별 합계)
    const b = await readBody(request, 300);
    if (b && b.m) { await mallClick(request, env, b); return new Response(null, { status: 204 }); }
    const pid = b && Number(b.p);
    if (pid && !isBot(request)) {
      const ok = await env.DB.prepare(`SELECT 1 AS ok FROM products WHERE id = ? AND link_url <> ''`).bind(pid).first();
      if (ok) {
        await env.DB.prepare('INSERT INTO clicks (product_id, day, n) VALUES (?, ?, 1) ON CONFLICT (product_id, day) DO UPDATE SET n = n + 1').bind(pid, kstDay()).run();
      }
    }
    return new Response(null, { status: 204 });
  }

  if (route === 'inquiry' && request.method === 'POST') return submitInquiry(request, env, context);

  if (route === 'report' && request.method === 'POST') {
    // 독자가 보내는 '틀린 곳 알려 주기'
    if (!sameOrigin(request)) return fail('다시 시도해 주세요.', 403);
    const b = await readBody(request, 4000);
    const message = clip(b && b.message, 1000).trim();
    if (!message || message.length < 4) return fail('무엇이 다른지 적어 주세요.');
    const key = await ipHashOf(request);
    if (await tooMany(env.DB, key, 'report', 5, 60)) return fail('잠시 뒤에 다시 보내 주세요.', 429);
    await logAction(env.DB, key, 'report');
    const contact = clip(b.contact, 120).trim();
    await env.DB.prepare('INSERT INTO reports (path, title, message, contact, status, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .bind(clip(b.path, 200), clip(b.title, 200), message, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) ? contact : '', 'new', nowIso()).run();
    return json({ ok: true });
  }

  if (route === 'admin') {
    if (parts[1] === 'login' && request.method === 'POST') return adminLogin(request, env);
    if (!(await adminAuthed(request, env))) {
      return fail(env.ADMIN_PASSWORD ? '다시 로그인해 주세요.' : 'Cloudflare에 ADMIN_PASSWORD가 아직 없어요.', 401);
    }
    return admin(request, env, parts.slice(1), url, context);
  }
  return fail('없는 기능이에요.', 404);
}

// ───────── 공개 화면 캐시 ─────────
// 글을 고칠 때마다 올라가는 번호(ver)와 10분 단위 시간을 열쇠로 써요.
// 예약해 둔 글은 늦어도 10분 안에 보여요.
async function cached(context, url, render) {
  const { env } = context;
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const noStore = (res) => {
    const out = new Response(res.body, res);
    out.headers.set('cache-control', 'no-cache');
    return out;
  };
  if (!cache) return noStore(await render());
  let key;
  try {
    const ver = await contentVersion(env);
    const bucket = Math.floor(Date.now() / 600e3);
    key = new Request(`${url.origin}/__page/${ASSET_VER}/${ver}/${bucket}${url.pathname}${url.search}`);
    const hitRes = await cache.match(key);
    if (hitRes) return noStore(hitRes);
  } catch (e) { key = null; }
  const res = await render();
  if (key && res.status === 200) {
    const copy = new Response(res.clone().body, res);
    copy.headers.set('cache-control', 'public, max-age=600');
    try { context.waitUntil(cache.put(key, copy)); } catch (e) { /* 캐시 없이 계속 */ }
  }
  return noStore(res);
}

const asHtml = (s, status = 200) => (s instanceof Response ? s : html(s, status));

// ───────── 공개 화면 ─────────
// lang: 주소 앞의 언어, p: 언어를 뗀 주소
async function route(context, lang, p) {
  const { request, env } = context;
  let m;
  if (p === '/') return asHtml(await homePage(request, env, lang));
  if (p === '/review') return asHtml(await reviewListPage(request, env, lang));
  if ((m = p.match(/^\/review\/([a-z]+)$/)) && CATS.has(m[1])) return asHtml(await reviewListPage(request, env, lang, m[1]));
  if ((m = p.match(/^\/(review|diary)\/(\d{1,9})(?:-([a-z0-9-]{1,60}))?$/))) {
    const r = await postPage(request, env, lang, m[1], Number(m[2]), m[3] || '');
    return r ? asHtml(r) : null;
  }
  if ((m = p.match(/^\/(review|diary)\/(\d{1,9})(?:-[a-z0-9-]{1,60})?\.md$/))) {
    // 글의 마크다운 판 (AI가 읽기 쉬운 글)
    const post = await loadPost(env, Number(m[2]), { lang });
    if (!post || post.type !== m[1] || (lang !== 'ko' && !post.translated)) return null;
    return new Response(postMarkdown(request, post, lang), { headers: { 'content-type': 'text/markdown; charset=utf-8', 'x-robots-tag': 'noindex', link: `<${new URL(request.url).origin}${lang === 'ko' ? '' : '/' + lang}${postPath(post)}>; rel="canonical"` } });
  }
  if (p === '/diary') return asHtml(await diaryListPage(request, env, lang));
  if (p === '/list') return asHtml(await listIndexPage(request, env, lang));
  if ((m = p.match(/^\/list\/([a-z0-9-]{1,60})$/))) {
    const r = await listPage(request, env, lang, m[1]);
    return r ? asHtml(r) : null;
  }
  if ((m = p.match(/^\/tag\/([^/]{1,120})$/))) {
    let tag = '';
    try { tag = decodeURIComponent(m[1]).trim().slice(0, 30); } catch (e) { tag = ''; }
    const r = tag ? await tagPage(request, env, lang, tag) : null;
    return r ? asHtml(r) : null;
  }
  if (p === '/search') return asHtml(await searchPage(request, env, lang));
  // 정보 글 (한국어만)
  // 협찬·리뷰·제휴 문의, 자주 묻는 질문 모음 (한국어만)
  if (p === '/partnership' || p === '/contact' || p === '/sponsor') {
    if (lang !== 'ko' || p !== '/partnership') return Response.redirect(new URL(request.url).origin + '/partnership', 302);
    return asHtml(await partnershipPage(request, env));
  }
  if ((m = p.match(/^\/faq(?:\/([a-z]{1,12}))?$/))) {
    if (lang !== 'ko') return Response.redirect(new URL(request.url).origin + p, 302);
    const r = await faqHubPage(request, env, m[1] || '');
    return r ? asHtml(r) : null;
  }
  // 계산기와 내 목록 (한국어만)
  if ((m = p.match(/^\/(tools|my)(?:\/([a-z-]{1,40}))?$/))) {
    if (lang !== 'ko') return Response.redirect(new URL(request.url).origin + p, 302);
    if (m[1] === 'my') return m[2] ? null : asHtml(await myPage(request, env));
    if (!m[2]) return asHtml(await toolsHub(request, env));
    return TOOLS[m[2]] ? asHtml(await toolPage(request, env, m[2])) : null;
  }
  if ((m = p.match(/^\/(benefits|life|forms)\/([a-z0-9-]{1,60})\.ics$/)) && lang === 'ko') {
    const ics = await guideIcs(request, env, KIND_BY_PATH[m[1]], m[2]);
    return ics ? new Response(ics, { headers: { 'content-type': 'text/calendar; charset=utf-8', 'content-disposition': `attachment; filename="pickymom-${m[2]}.ics"`, 'x-robots-tag': 'noindex' } }) : null;
  }
  if ((m = p.match(/^\/(benefits|life|forms|situations)(?:\/([a-z0-9-]{1,60}))?(\.md)?$/))) {
    if (lang !== 'ko') return Response.redirect(new URL(request.url).origin + p, 302);
    if (m[1] === 'situations') return m[2] && SITUATIONS[m[2]] && !m[3] ? asHtml(await situationPage(request, env, m[2])) : null;
    const kind = KIND_BY_PATH[m[1]];
    if (!m[2]) return m[3] ? null : asHtml(await guideListPage(request, env, kind));
    if (m[3]) {
      const md = await guideMarkdown(request, env, kind, m[2]);
      return md ? new Response(md, { headers: { 'content-type': 'text/markdown; charset=utf-8', 'x-robots-tag': 'noindex', link: `<${new URL(request.url).origin}${KINDS[kind].path}/${m[2]}>; rel="canonical"` } }) : null;
    }
    const r = await guidePage(request, env, kind, m[2]);
    return r ? asHtml(r) : null;
  }
  // 주제별 모음 (한국어만)
  if ((m = p.match(/^\/topics(?:\/([a-z0-9-]{1,40}))?$/))) {
    if (lang !== 'ko') return Response.redirect(new URL(request.url).origin + p, 302);
    const r = m[1] ? await topicPage(request, env, m[1]) : await topicsIndex(request, env);
    return r ? asHtml(r) : null;
  }
  // 픽키몰 (한국어만)
  if ((m = p.match(/^\/mall(?:\/([a-z]{1,12}))?$/))) {
    if (lang !== 'ko') return Response.redirect(new URL(request.url).origin + p, 302);
    const r = await mallPage(request, env, m[1] || '');
    return r ? asHtml(r) : null;
  }
  if (p === '/shop' || p === '/pickymall') return Response.redirect(new URL(request.url).origin + '/mall', 301);
  if (p === '/about') return asHtml(aboutPage(request, lang));
  if (p === '/disclosure') return asHtml(disclosurePage(request, lang));
  if (p === '/privacy') return asHtml(privacyPage(request, lang));
  return null;
}

function setupPage(request) {
  const body = `<div class="wrap wrap-r"><div class="nf">
    <h1>홈페이지를 준비하고 있어요</h1>
    <p>곧 첫 글과 함께 문을 열게요.</p>
  </div></div>`;
  return html(page(request, { title: '준비 중', path: '/', body, noindex: true }), 503, { 'cache-control': 'no-store', 'retry-after': '3600' });
}

// 화면 응답에 붙이는 보안 머리글
function secure(res) {
  const type = res.headers.get('content-type') || '';
  if (!type.includes('text/html')) return res;
  const out = new Response(res.body, res);
  out.headers.set('x-content-type-options', 'nosniff');
  out.headers.set('referrer-policy', 'strict-origin-when-cross-origin');
  out.headers.set('x-frame-options', 'SAMEORIGIN');
  out.headers.set('permissions-policy', 'camera=(), microphone=(), geolocation=()');
  return out;
}

export async function onRequest(context) {
  return secure(await handle(context));
}

async function handle(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const path = url.pathname;
  try {
    if (path.startsWith('/api/')) return await api(context, path.slice(5).split('/').filter(Boolean), url);

    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method Not Allowed', { status: 405 });

    if (path.length > 1 && path.endsWith('/')) return Response.redirect(url.origin + path.replace(/\/+$/, '') + url.search, 301);
    if (path === '/favicon.ico') return Response.redirect(url.origin + '/favicon.svg', 301);
    if (!env.DB) return path === '/robots.txt' ? robots(request) : setupPage(request);
    await ensureSchema(env);

    // 대표 도메인: 대표 주소로 첫 요청이 오면 그때부터 대표 주소를 쓰고, 다른 주소(pages.dev, www)는 대표 주소로 넘겨요.
    const rt = await loadRuntime(env);
    if (CANON_HOST && !isLocalHost(url.hostname)) {
      if (url.hostname === CANON_HOST) {
        if (!rt.live) {
          await setMeta(env, 'domain_live', '1');
          rt.live = true;
          // 새 주소를 검색엔진(네이버·빙 등 IndexNow)에 한 번에 알려요.
          context.waitUntil((async () => { await indexNowKey(env); await pingIndexNow(request, env, await allPaths(env)); })().catch(() => null));
        }
      } else if (rt.live) {
        return Response.redirect(CANON + path + url.search, 301);
      }
      // 첫 알림이 실패(예: 429)했으면 6시간 뒤 다음 방문 때 한 번 더 알려요. 성공하면 멈춰요.
      if (rt.live && url.hostname === CANON_HOST && rt.ping && !(rt.ping.status >= 200 && rt.ping.status < 300) && (Date.now() - Date.parse(rt.ping.at) > 6 * 3600e3)) {
        rt.ping = { ...rt.ping, at: new Date().toISOString() };
        context.waitUntil((async () => { await pingIndexNow(request, env, await allPaths(env)); await loadRuntime(env, true); })().catch(() => null));
      }
    }
    if (path === '/robots.txt') return robots(request);
    // 쿠팡 파트너스 실적: 하루 한 번 뒤에서 가져와요
    if (url.hostname === CANON_HOST) context.waitUntil(dailyPull(env).catch(() => null));

    // 검색 로봇·AI 로봇이 다녀간 횟수 (날짜별 합계)
    const bot = botName(request);
    if (bot && !path.startsWith('/img/')) context.waitUntil(countBot(env, bot));

    if (path.startsWith('/img/')) return await serveImage(request, env, path.slice(5), context);
    if (path === '/sitemap.xml') return await sitemap(request, env);
    if (path === '/feed.xml' || path === '/rss.xml') return await rss(request, env);
    if (path === '/feed.json' || path === '/guides.json') return await jsonFeed(request, env);
    if (path === '/llms.txt' || path === '/llms-full.txt') {
      return new Response(await llmsTxt(request, env, path === '/llms-full.txt'), { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=1800' } });
    }
    let m;
    if ((m = path.match(/^\/([a-f0-9]{32})\.txt$/))) {
      // IndexNow 소유 확인 파일
      const key = await indexNowKey(env);
      return key && key === m[1] ? new Response(key, { headers: { 'content-type': 'text/plain; charset=utf-8' } }) : new Response('Not found', { status: 404 });
    }

    // 마크다운을 달라는 요청(Accept: text/markdown)에는 글의 마크다운 판을 줘요. AI 에이전트가 쓰기 좋아요.
    const accept = request.headers.get('accept') || '';
    if (/text\/markdown/i.test(accept) && !/text\/html/i.test(accept) && /^\/(?:(?:en|zh|ja)\/)?(benefits|life|forms|review|diary)\/[a-z0-9-]+$/.test(path)) {
      const [l2, r2] = splitLang(path);
      const md = await route(context, l2, r2 + '.md');
      if (md) { const out = new Response(md.body, md); out.headers.set('vary', 'Accept'); return out; }
    }

    const [lang, rest] = splitLang(path);
    return await cached(context, url, async () => (await route(context, lang, rest)) || html(notFoundPage(request, lang), 404));
  } catch (e) {
    console.error(e && e.stack ? e.stack : e);
    if (path.startsWith('/api/')) return fail('잠시 문제가 생겼어요. 조금 뒤에 다시 시도해 주세요.', 500);
    return html(page(request, { title: '잠시 문제가 생겼어요', path: '/', noindex: true, body: '<div class="wrap wrap-r"><div class="nf"><h1>잠시 문제가 생겼어요</h1><p>조금 뒤에 다시 열어 주세요.</p><p><a class="btn" href="/">첫 화면으로</a></p></div></div>' }), 500, { 'cache-control': 'no-store' });
  }
}
