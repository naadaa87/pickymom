// 정보 글 (지원금·지원사업, 생활꿀팁, 양식·서식) — 한국어 화면에만 있어요.
import { esc, nowIso, kstDay } from './util.js';
import { renderMarkdown, plainText } from './md.js';
import { page, siteUrl, SITE } from './layout.js';
import { PHOTO_MAP } from './photos.js';
import { crumbLd, faqLd, person, publisher, siteLd } from './seo.js';

export const KINDS = {
  benefit: {
    label: '지원금·지원사업', short: '지원금', path: '/benefits', photo: '46',
    title: '지원금·지원사업',
    intro: '우리 집이 확인할 지원을 대상, 신청 기간, 공식 신청처와 함께 정리했어요. 신청은 항상 공식 창구에서 해요.',
  },
  life: {
    label: '생활꿀팁', short: '생활꿀팁', path: '/life', photo: '55',
    title: '생활꿀팁',
    intro: '지금 겪는 살림 문제를 어디부터 확인할지, 오늘 바로 해 볼 순서와 함께 담았어요.',
  },
  form: {
    label: '양식·서식', short: '서식', path: '/forms', photo: '62',
    title: '양식·서식',
    intro: '공식 서류는 어디서 발급하는지, 집에서 쓰는 기록표는 어떻게 채우는지 예시와 함께 담았어요.',
  },
};
export const KIND_KEYS = Object.keys(KINDS);

export const SITUATIONS = {
  birth: { label: '출산·육아', photo: '48', line: '출생신고부터 부모급여, 돌봄 신청과 기록표까지', intro: '출생신고와 행복출산 신청, 부모급여와 어린이집 전환, 돌봄 서비스처럼 아이가 태어난 뒤 챙길 일을 모았어요.' },
  school: { label: '입학·돌봄', photo: '51', line: '취학통지서, 학교 돌봄, 입학 준비물', intro: '유치원·초등학교 입학을 앞두고 챙길 서류와 돌봄 신청, 준비물을 모았어요.' },
  home: { label: '이사·주거', photo: '47', line: '전월세 신고, 겨울 집 점검, 이웃과의 문제', intro: '이사와 전월세 서류, 겨울철 집 점검, 층간소음처럼 집에서 생기는 일을 모았어요.' },
  money: { label: '생활비·살림', photo: '62', line: '난방비, 고정비, 가계부와 구독료', intro: '난방비 고지서, 카드 고정비, 구독료와 가계부처럼 매달 나가는 돈을 살피는 글을 모았어요.' },
};
export const SITUATION_KEYS = Object.keys(SITUATIONS);

// 첫 화면에 먼저 보여 줄 글
const HOME_PICKS = { benefit: ['S03', 'S28', 'S06'], life: ['H50', 'H01', 'H04'], form: ['F08', 'F01', 'F37'] };
const SEASON = ['F37', 'S28', 'H50', 'H01', 'F30'];

const CHECK_SVG = '<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="currentColor"/><path d="M6.6 12.4l3.6 3.6 7.2-7.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ARROW = '<span class="arr" aria-hidden="true">→</span>';

// ───────── 데이터 ─────────
const parseJson = (s, fb) => { try { const v = JSON.parse(s || ''); return v == null ? fb : v; } catch (e) { return fb; } };

export function decorate(g) {
  if (!g) return g;
  g.links = parseJson(g.links, []);
  g.files = parseJson(g.files, []);
  g.cta = parseJson(g.cta, null);
  g.related = String(g.related || '').split(/[\s,]+/).filter(Boolean);
  g.sits = String(g.situations || '').split(/[\s,]+/).filter((s) => SITUATIONS[s]);
  return g;
}

export const guidePath = (g) => `${KINDS[g.kind] ? KINDS[g.kind].path : '/benefits'}/${g.slug}`;

const COLS = 'id, code, kind, slug, title, lead, description, photo, situations, deadline, checked_at, files, sort, created_at, updated_at';

export async function listGuides(env, { kind = '', sit = '', limit = 300, codes = null } = {}) {
  const where = [`status = 'published'`];
  const args = [];
  if (kind) { where.push('kind = ?'); args.push(kind); }
  if (sit) { where.push(`(' ' || situations || ' ') LIKE ?`); args.push(`% ${sit} %`); }
  if (codes) {
    if (!codes.length) return [];
    where.push(`code IN (${codes.map(() => '?').join(',')})`); args.push(...codes);
  }
  const { results } = await env.DB.prepare(`SELECT ${COLS} FROM guides WHERE ${where.join(' AND ')} ORDER BY sort DESC, id DESC LIMIT ?`).bind(...args, limit).all();
  return results.map(decorate);
}

export async function loadGuide(env, kind, slug) {
  const g = await env.DB.prepare(`SELECT * FROM guides WHERE kind = ? AND slug = ? AND status = 'published'`).bind(kind, slug).first();
  return decorate(g);
}

export async function searchGuides(env, q) {
  const like = `%${q.replace(/[%_]/g, '')}%`;
  const { results } = await env.DB.prepare(`SELECT ${COLS} FROM guides WHERE status = 'published' AND (title LIKE ? OR lead LIKE ? OR description LIKE ? OR body LIKE ? OR keywords LIKE ?) ORDER BY CASE WHEN title LIKE ? THEN 0 ELSE 1 END, sort DESC LIMIT 40`).bind(like, like, like, like, like, like).all();
  return results.map(decorate);
}

// ───────── 작은 조각 ─────────
export function photoImg(id, alt = '', { cls = '', eager = false, sizes = '(max-width: 700px) 100vw, 50vw' } = {}) {
  const p = PHOTO_MAP[id];
  if (!p) return `<div class="ph-empty ${cls}" aria-hidden="true"></div>`;
  return `<img class="${cls}" src="/photos/${id}-s.webp" srcset="/photos/${id}-s.webp 720w, /photos/${id}.webp ${p.w}w" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="${esc(alt || p.title)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

const fmtDot = (day) => { const m = String(day || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[1]}.${Number(m[2])}.${Number(m[3])}` : ''; };
const fmtKo = (day) => { const m = String(day || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[1]}년 ${Number(m[2])}월 ${Number(m[3])}일` : ''; };
const daysBetween = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400e3);

export function deadlineState(g, today = kstDay()) {
  if (!g.deadline) return null;
  const d = daysBetween(today, g.deadline);
  if (d < 0) return { cls: 'dl-over', text: '마감', days: d };
  if (d === 0) return { cls: 'dl-today', text: '오늘 마감', days: 0 };
  return { cls: d <= 14 ? 'dl-soon' : 'dl-ok', text: `D-${d}`, days: d };
}

const kindBadge = (kind) => `<span class="kb kb-${kind}">${esc(KINDS[kind].label)}</span>`;

export function guideCard(g, { compact = false, ev = '' } = {}) {
  const dl = deadlineState(g);
  const files = g.files && g.files.length ? `<span class="gc-file">${esc([...new Set(g.files.map((f) => f.type))].join('·'))} 내려받기</span>` : '';
  return `<article class="gc${compact ? ' gc-c' : ''}">
    <a href="${esc(guidePath(g))}"${ev ? ` data-ev="${ev}" data-k="${esc(guidePath(g))}"` : ''}>
      <div class="gc-ph">${photoImg(g.photo, '', { sizes: '(max-width: 700px) 50vw, 33vw' })}${dl ? `<span class="dl ${dl.cls}">${esc(dl.text)}</span>` : ''}</div>
      <div class="gc-tx">
        <div class="gc-k">${kindBadge(g.kind)}${files}</div>
        <h3>${esc(g.title)}</h3>
        ${compact ? '' : `<p>${esc(plainText(g.description || g.lead, 74))}</p>`}
        <div class="gc-m">${CHECK_SVG}<span>${esc(fmtDot(g.checked_at))} 확인</span></div>
      </div>
    </a>
  </article>`;
}

function guideRow(g) {
  const dl = deadlineState(g);
  return `<li><a href="${esc(guidePath(g))}">
    <span class="dl ${dl ? dl.cls : 'dl-season'}">${esc(dl ? dl.text : '이번 겨울')}</span>
    <span class="gr-t">${esc(g.title)}</span>
    <span class="gr-k">${esc(KINDS[g.kind].short)}</span>
  </a></li>`;
}

const searchBox = (q = '', big = false) => `<form class="search${big ? ' search-big' : ''}" action="/search" method="get" role="search">
  <input type="search" name="q" value="${esc(q)}" placeholder="지원금, 살림 꿀팁, 서식을 찾아보세요" aria-label="홈페이지 안에서 찾기" maxlength="60" required>
  <button class="btn" type="submit">찾기</button>
</form>`;

const sitChips = (active = '', base = '') => `<div class="chips sit-chips">${base ? `<a class="chip${active ? '' : ' on'}" href="${base}">전체</a>` : ''}${SITUATION_KEYS.map((k) => `<a class="chip${active === k ? ' on' : ''}" href="${base ? `${base}?s=${k}` : `/situations/${k}`}">${esc(SITUATIONS[k].label)}</a>`).join('')}</div>`;

// ───────── 첫 화면 (한국어) ─────────
export async function homeKo(request, env, extra) {
  const all = await listGuides(env, {});
  const by = Object.fromEntries(all.map((g) => [g.code, g]));
  const today = kstDay();
  const picks = (kind) => {
    const chosen = HOME_PICKS[kind].map((c) => by[c]).filter(Boolean);
    for (const g of all) { if (chosen.length >= 3) break; if (g.kind === kind && !chosen.includes(g)) chosen.push(g); }
    return chosen.slice(0, 3);
  };
  // 지금 챙길 것: 마감이 남은 글(가까운 순) + 계절 글
  const due = all.filter((g) => { const d = deadlineState(g, today); return d && d.days >= 0; }).sort((a, b) => a.deadline.localeCompare(b.deadline));
  const season = SEASON.map((c) => by[c]).filter((g) => g && !due.includes(g) && !(g.deadline && g.deadline < today));
  const now = [...due, ...season].slice(0, 5);
  const files = all.filter((g) => g.files.length).slice(0, 6);
  const counts = Object.fromEntries(KIND_KEYS.map((k) => [k, all.filter((g) => g.kind === k).length]));

  const kindSec = (kind) => {
    const K = KINDS[kind];
    const list = picks(kind);
    if (!list.length) return '';
    return `<section class="sec ksec ksec-${kind}">
      <div class="sec-hd"><h2>${esc(K.label)}</h2><a href="${K.path}">${counts[kind]}편 모두 보기${ARROW}</a></div>
      <p class="sec-sub">${esc(K.intro)}</p>
      <div class="ggrid">${list.map((g) => guideCard(g)).join('')}</div>
    </section>`;
  };

  const body = `
  <section class="hero2">
    <div class="wrap hero2-in">
      <div class="hero2-tx">
        <p class="hero2-k">픽키맘의 깐깐한 생활정보</p>
        <h1>우리 집에 맞는 정보만<br>골라 보기</h1>
        <p class="hero2-sub">받을 수 있는 지원부터 오늘 해 볼 살림 팁, 작성할 서식까지. 필요한 항목과 확인할 곳을 함께 담았어요.</p>
        ${searchBox('', true)}
        <div class="hero2-sit"><span>상황으로 찾기</span>${sitChips()}</div>
      </div>
      <figure class="hero2-ph">${photoImg('45', '식탁에서 아이와 함께 생활 정보를 살펴보는 장면', { eager: true, sizes: '(max-width: 860px) 100vw, 46vw' })}<figcaption>AI로 연출한 이미지</figcaption></figure>
    </div>
  </section>

  <div class="wrap">
    <nav class="kind-tabs" aria-label="정보 분류">
      ${KIND_KEYS.map((k) => `<a href="${KINDS[k].path}" class="kt kt-${k}"><b>${esc(KINDS[k].label)}</b><span>${counts[k]}편</span></a>`).join('')}
    </nav>

    ${now.length ? `<section class="sec now">
      <div class="sec-hd"><h2>지금 챙길 것</h2><span class="muted">${esc(fmtKo(today))} 기준</span></div>
      <ul class="grows">${now.map(guideRow).join('')}</ul>
    </section>` : ''}

    ${kindSec('benefit')}
    ${kindSec('life')}
    ${kindSec('form')}

    <section class="sec">
      <div class="sec-hd"><h2>상황으로 찾기</h2></div>
      <div class="sits">${SITUATION_KEYS.map((k) => {
        const S = SITUATIONS[k];
        const n = all.filter((g) => g.sits.includes(k)).length;
        return `<a class="sit" href="/situations/${k}"><div class="sit-ph">${photoImg(S.photo, '', { sizes: '(max-width: 700px) 50vw, 25vw' })}</div><div class="sit-tx"><b>${esc(S.label)}</b><span>${esc(S.line)}</span><em>${n}편</em></div></a>`;
      }).join('')}</div>
    </section>

    ${files.length ? `<section class="sec">
      <div class="sec-hd"><h2>바로 쓰는 서식 파일</h2><a href="/forms">서식 모두 보기${ARROW}</a></div>
      <div class="dls">${files.map((g) => `<a class="dlc" href="${esc(guidePath(g))}"><span class="dlc-ic" aria-hidden="true">${g.files.some((f) => f.type === 'PDF') ? 'PDF' : 'XLS'}</span><span class="dlc-tx"><b>${esc(g.title.split(',')[0])}</b><span>${esc(g.files.map((f) => f.type).join(' · '))} · 무료</span></span></a>`).join('')}</div>
    </section>` : ''}

    <section class="sec trust">
      <div class="trust-in">
        <h2>픽키맘은 이렇게 확인해요</h2>
        <ol class="trust-list">
          <li><b>공식 원문으로 확인해요</b><span>기관 공고와 법령, 서비스 안내를 보고 써요. 블로그나 카페 글은 출처로 쓰지 않아요.</span></li>
          <li><b>확인한 날짜를 적어요</b><span>모든 글에 확인일을 붙이고, 제도가 바뀌면 고친 날짜와 함께 바꿔요.</span></li>
          <li><b>신청은 공식 창구에서</b><span>픽키맘은 신청을 대신하지 않고, 개인정보나 인증번호를 묻지 않아요.</span></li>
        </ol>
        <a class="btn btn-line" href="/about">픽키맘 소개 보기</a>
      </div>
    </section>

    ${extra || ''}
  </div>`;

  return page(request, {
    lang: 'ko', path: '/', body, bodyClass: 'home-ko',
    title: '',
    description: '지원금·지원사업, 생활꿀팁, 양식·서식을 공식 원문으로 확인해 쉬운 말로 정리했어요. 출산·육아, 입학·돌봄, 이사·주거, 생활비까지 우리 집 상황에 맞게 찾아보세요.',
    image: '/photos/og/45.jpg',
    jsonld: siteLd(request, 'ko'),
    nav: '/',
  });
}

// ───────── 목록 ─────────
export async function guideListPage(request, env, kind) {
  const K = KINDS[kind];
  const url = new URL(request.url);
  const sit = SITUATIONS[url.searchParams.get('s')] ? url.searchParams.get('s') : '';
  const list = await listGuides(env, { kind, sit });
  const base = siteUrl(request);
  const body = `<div class="wrap">
    <header class="pg-hd pg-hd-ph">
      <div><p class="pg-k">${kindBadge(kind)}</p><h1>${esc(K.title)}</h1><p>${esc(K.intro)}</p></div>
      <div class="pg-ph">${photoImg(K.photo, '', { eager: true, sizes: '(max-width: 700px) 100vw, 40vw' })}</div>
    </header>
    ${sitChips(sit, K.path)}
    ${list.length ? `<div class="ggrid ggrid-list">${list.map((g) => guideCard(g)).join('')}</div>` : '<div class="empty"><p>이 상황에 맞는 글을 준비하고 있어요.</p></div>'}
    <p class="note-ai">글 속 사진은 내용을 보여 주려고 AI로 연출한 이미지예요.</p>
  </div>`;
  return page(request, {
    lang: 'ko', path: K.path, query: sit ? `?s=${sit}` : '', alternates: ['ko'], nav: K.path,
    title: sit ? `${K.title} · ${SITUATIONS[sit].label}` : K.title,
    description: K.intro, image: `/photos/og/${K.photo}.jpg`, body,
    jsonld: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', name: K.title, url: base + K.path, description: K.intro, inLanguage: 'ko-KR' },
      { '@type': 'ItemList', itemListElement: list.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: base + guidePath(g), name: g.title })) },
      crumbLd(base, [['픽키맘', '/'], [K.title, K.path]]),
    ] },
  });
}

export async function situationPage(request, env, sit) {
  const S = SITUATIONS[sit];
  const list = await listGuides(env, { sit });
  const base = siteUrl(request);
  const groups = KIND_KEYS.map((k) => {
    const xs = list.filter((g) => g.kind === k);
    return xs.length ? `<section class="sec"><div class="sec-hd"><h2>${esc(KINDS[k].label)}</h2><a href="${KINDS[k].path}?s=${sit}">더 보기${ARROW}</a></div><div class="ggrid">${xs.map((g) => guideCard(g)).join('')}</div></section>` : '';
  }).join('');
  const body = `<div class="wrap">
    <header class="pg-hd pg-hd-ph">
      <div><p class="pg-k"><span class="kb kb-sit">상황으로 찾기</span></p><h1>${esc(S.label)}</h1><p>${esc(S.intro)}</p></div>
      <div class="pg-ph">${photoImg(S.photo, '', { eager: true, sizes: '(max-width: 700px) 100vw, 40vw' })}</div>
    </header>
    ${sitChips(sit)}
    ${groups || '<div class="empty"><p>글을 준비하고 있어요.</p></div>'}
  </div>`;
  return page(request, {
    lang: 'ko', path: `/situations/${sit}`, alternates: ['ko'], title: `${S.label} 정보 모음`, description: S.intro, body,
    image: `/photos/og/${S.photo}.jpg`,
    jsonld: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', name: `${S.label} 정보 모음`, url: `${base}/situations/${sit}`, inLanguage: 'ko-KR' },
      crumbLd(base, [['픽키맘', '/'], [S.label, `/situations/${sit}`]]),
    ] },
  });
}

// ───────── 글 한 편 ─────────
export function faqOf(body) {
  const m = String(body || '').match(/(?:^|\n)## 자주 묻는 질문\n([\s\S]*?)(?=\n## |$)/);
  if (!m) return [];
  const items = [];
  const parts = m[1].split(/\n### /).slice(1);
  for (const p of parts) {
    const [q, ...rest] = p.split('\n');
    const a = plainText(rest.join('\n'), 600);
    if (q.trim() && a) items.push({ q: q.trim(), a });
  }
  return items.slice(0, 8);
}

const ago = (day) => (day ? daysBetween(day, kstDay()) : 0);

export async function guidePage(request, env, kind, slug) {
  const g = await loadGuide(env, kind, slug);
  if (!g) return null;
  const K = KINDS[kind];
  const base = siteUrl(request);
  const path = guidePath(g);
  const related = g.related.length ? await listGuides(env, { codes: g.related.slice(0, 4) }) : [];
  related.sort((a, b) => g.related.indexOf(a.code) - g.related.indexOf(b.code));
  const dl = deadlineState(g);
  const stale = g.kind === 'benefit' ? ago(g.checked_at) > 60 : ago(g.checked_at) > 180;
  const faq = faqOf(g.body);
  // 지원금 글은 신청 기한·대상과 함께 공식 창구를 글머리에 먼저 보여 줘요.
  const go = g.kind === 'benefit'
    ? (g.cta && g.cta.url ? { url: g.cta.url, label: g.cta.label || '공식 안내 열기' } : (g.links[0] ? { url: g.links[0].url, label: g.links[0].label } : null))
    : null;
  const scope = g.scope ? g.scope.replace(/\s*\/\s*\d{4}년 \d{1,2}월 \d{1,2}일 확인$/, '') : '';

  const filesBox = g.files.length ? `<section class="files" aria-label="내려받기">
    <h2 class="files-h">바로 쓰는 서식</h2>
    <ul class="frows">${g.files.map((f) => `<li><a class="frow" href="${esc(f.href)}" download="${esc(f.name || '')}" data-ev="dl" data-k="${esc(f.href)}">
      <span class="fic fic-${f.type === 'PDF' ? 'pdf' : 'xls'}" aria-hidden="true">${f.type === 'PDF' ? 'PDF' : f.type === '엑셀' ? 'XLS' : esc(f.type)}</span>
      <span class="ftx"><b>${esc(f.label)}</b>${f.desc ? `<span>${esc(f.desc)}</span>` : ''}</span>
      <span class="fgo"><span class="fgo-t">받기</span><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </a></li>`).join('')}</ul>
    <p class="files-note">로그인 없이 무료로 받을 수 있어요. 집에서 쓰는 기록용 양식이며, 기관에 내는 공식 서식을 대신하지 않아요.</p>
  </section>` : '';
  const ctaBox = g.cta && (g.cta.text || g.cta.url) ? `<aside class="todo">
    <p class="todo-h">${esc(g.cta.head || '지금 할 일')}</p>
    <p class="todo-t">${esc(g.cta.text || '')}</p>
    ${g.cta.url ? `<a class="btn" href="${esc(g.cta.url)}" target="_blank" rel="noopener" data-ev="out" data-k="${esc(g.cta.url)}">${esc(g.cta.label || '공식 안내 열기')} ↗</a>` : ''}
  </aside>` : '';
  const linksBox = g.links.length ? `<aside class="links">
    <p class="links-h">공식 안내</p>
    <ul>${g.links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener" data-ev="out" data-k="${esc(l.url)}">${esc(l.label)} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul>
  </aside>` : '';

  const body = `<div class="wrap wrap-r">
  <nav class="crumbs" aria-label="위치"><a href="/">픽키맘</a><span aria-hidden="true">›</span><a href="${K.path}">${esc(K.label)}</a></nav>
  <article class="post guide guide-${kind}">
    <header class="g-hd">
      <div class="g-tags">${kindBadge(kind)}${g.sits.map((s) => `<a class="chip chip-sm" href="/situations/${s}">${esc(SITUATIONS[s].label)}</a>`).join('')}</div>
      <h1 class="post-title">${esc(g.title)}</h1>
      <p class="g-lead">${esc(g.lead)}</p>
      <div class="g-meta">
        <span class="g-chk">${CHECK_SVG}${esc(fmtKo(g.checked_at))} 공식 자료로 확인</span>
        ${scope ? `<span class="g-scope">${esc(scope)}</span>` : ''}
        ${dl ? `<span class="dl ${dl.cls}">${dl.days < 0 ? '신청 기간 지남' : `${esc(fmtDot(g.deadline))}까지 · ${esc(dl.text)}`}</span>` : ''}
      </div>
      ${go ? `<a class="g-go" href="${esc(go.url)}" target="_blank" rel="noopener" data-ev="out" data-k="${esc(go.url)}"><span class="g-go-l">공식 창구</span><b>${esc(go.label)}</b><span aria-hidden="true">↗</span></a>` : ''}
      ${stale ? '<p class="g-stale">확인한 지 시간이 지난 글이에요. 금액과 기간은 꼭 공식 안내에서 다시 확인해 주세요.</p>' : ''}
    </header>
    ${g.photo ? `<figure class="g-ph">${photoImg(g.photo, '', { eager: true, sizes: '(max-width: 760px) 100vw, 720px' })}<figcaption>AI로 연출한 이미지</figcaption></figure>` : ''}
    ${filesBox}
    <div class="prose g-body">${renderMarkdown(g.body)}</div>
    ${ctaBox}
    ${linksBox}
    <aside class="g-note">
      <p><b>픽키맘은 공식 기관이 아니에요.</b> 이 글은 ${esc(fmtKo(g.checked_at))}에 공식 자료로 확인해 쉬운 말로 정리한 것이에요. 받을 수 있는지와 금액, 기한은 담당 기관의 원문과 창구에서 최종 확인해 주세요.</p>
      <p>픽키맘은 신청을 대신하지 않고, 주민등록번호·계좌번호·인증번호를 묻지 않아요.</p>
    </aside>
    <details class="report">
      <summary>틀린 곳이나 바뀐 내용이 있나요?</summary>
      <form class="report-f" data-path="${esc(path)}" data-title="${esc(g.title)}">
        <label>무엇이 다른가요?<textarea name="message" rows="4" maxlength="1000" required placeholder="예: 신청 기간이 1월 31일까지로 바뀌었어요. (공고 주소를 같이 적어 주시면 빨리 고칠 수 있어요)"></textarea></label>
        <label>답장을 받을 이메일 (선택)<input type="email" name="contact" maxlength="120" placeholder="적지 않아도 돼요"></label>
        <button class="btn" type="submit">보내기</button>
        <p class="report-msg" role="status"></p>
        <p class="report-pv">이메일은 답장에만 쓰고, 처리한 뒤 석 달이 지나면 지워요.</p>
      </form>
    </details>
  </article>
  ${related.length ? `<section class="sec rel"><div class="sec-hd"><h2>함께 보면 좋은 글</h2></div><div class="ggrid">${related.map((r) => guideCard(r, { compact: true, ev: 'rel' })).join('')}</div></section>` : ''}
  </div>`;

  const image = g.photo ? `/photos/og/${g.photo}.jpg` : '';
  const crumbs = [['픽키맘', '/'], [K.label, K.path], [g.title, path]];
  const graph = [
    {
      '@type': 'Article', '@id': `${base}${path}#article`, headline: g.title, description: g.description || g.lead,
      datePublished: g.created_at || `${g.checked_at}T00:00:00.000Z`, dateModified: `${g.checked_at}T00:00:00.000Z`,
      author: { '@id': `${base}/#author` }, publisher: { '@id': `${base}/#publisher` },
      mainEntityOfPage: base + path, inLanguage: 'ko-KR', articleSection: K.label,
      ...(image ? { image: [base + image] } : {}),
      ...(g.keywords ? { keywords: g.keywords } : {}),
      ...(g.links.length ? { citation: g.links.map((l) => ({ '@type': 'CreativeWork', name: l.label, url: l.url })) } : {}),
    },
    crumbLd(base, crumbs), person(base), publisher(base),
  ];
  const f = faqLd(faq);
  if (f) graph.push(f);
  return page(request, {
    lang: 'ko', path, alternates: ['ko'], type: 'article', nav: K.path,
    title: g.title, description: g.description || plainText(g.lead, 150), image, body,
    keywords: [K.label, ...g.sits.map((s) => SITUATIONS[s].label), g.keywords].filter(Boolean).join(', '),
    article: { published: g.created_at, modified: `${g.checked_at}T00:00:00.000Z`, section: K.label, tags: g.sits.map((s) => SITUATIONS[s].label) },
    jsonld: { '@context': 'https://schema.org', '@graph': graph },
  });
}

// 글의 마크다운 판 (AI 답변 엔진이 읽기 쉬운 글)
export async function guideMarkdown(request, env, kind, slug) {
  const g = await loadGuide(env, kind, slug);
  if (!g) return null;
  const base = siteUrl(request);
  const out = [
    `# ${g.title}`, '',
    `- 분류: ${KINDS[g.kind].label}`,
    `- 확인일: ${g.checked_at} (공식 자료 기준)`,
    g.deadline ? `- 신청 마감: ${g.deadline}` : '',
    `- 주소: ${base}${guidePath(g)}`,
    `- 출처: 픽키맘(${base}) — 공식 기관이 아니며, 최종 확인은 담당 기관 원문에서 해야 합니다.`, '',
    g.lead, '',
    g.body, '',
    g.cta && g.cta.text ? `## ${g.cta.head || '지금 할 일'}\n\n${g.cta.text}${g.cta.url ? ` [${g.cta.label || '공식 안내'}](${g.cta.url})` : ''}\n` : '',
    g.links.length ? `## 공식 안내\n\n${g.links.map((l) => `- [${l.label}](${l.url})`).join('\n')}\n` : '',
    g.files.length ? `## 내려받기\n\n${g.files.map((f) => `- [${f.label}](${base}${f.href})${f.desc ? `: ${f.desc}` : ''}`).join('\n')}\n` : '',
  ].filter((x) => x !== '');
  return out.join('\n') + '\n';
}

export { fmtKo, fmtDot };
