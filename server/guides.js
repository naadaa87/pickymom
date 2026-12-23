// 정보 글 (지원금·지원사업, 생활꿀팁, 양식·서식) — 한국어 화면에만 있어요.
import { esc, nowIso, kstDay } from './util.js';
import { renderMarkdown, plainText } from './md.js';
import { page, siteUrl, SITE } from './layout.js';
import { PHOTO_MAP } from './photos.js';
import { crumbLd, faqLd, person, publisher, siteLd } from './seo.js';
import { TOOLS, TOOL_FOR_GUIDE, toolCard, shareBar } from './tools.js';
import { partnerBand } from './partner.js';
import { GUIDE_SEO } from './guide-seo.js';
import { TOPICS, TOPIC_KEYS, topicCodes, topicsOf } from './topics.js';
import { mallForGuide, guideMallTop, guideMallBox, homeMallBand } from './mall.js';

export const KINDS = {
  benefit: {
    label: '지원금·지원사업', short: '지원금', path: '/benefits', photo: '46',
    title: '지원금·지원사업', seo: '지원금·지원사업 신청 방법 모음 {n}가지',
    seoDesc: '부모급여, 아동수당, 육아휴직 급여, 에너지바우처, 기초연금까지 가정에서 확인할 지원금의 대상, 신청 기간, 공식 신청처를 쉬운 말로 정리했어요.',
    intro: '우리 집이 확인할 지원을 대상, 신청 기간, 공식 신청처와 함께 정리했어요. 신청은 항상 공식 창구에서 해요.',
  },
  life: {
    label: '생활꿀팁', short: '생활꿀팁', path: '/life', photo: '55',
    title: '생활꿀팁', seo: '생활꿀팁 모음 {n}가지: 청소·세탁·이사·절약',
    seoDesc: '결로와 빨래 쉰내, 냉동실 정리, 이사 준비, 버리는 법, 통신비와 관리비까지 살림 문제를 어디부터 확인할지 순서대로 담았어요.',
    intro: '지금 겪는 살림 문제를 어디부터 확인할지, 오늘 바로 해 볼 순서와 함께 담았어요.',
  },
  form: {
    label: '양식·서식', short: '서식', path: '/forms', photo: '62',
    title: '양식·서식', seo: '생활 서식·증명서 발급 모음 {n}가지(무료 엑셀·PDF)',
    seoDesc: '가계부 엑셀, 출산 체크리스트, 식단표 같은 무료 서식과 가족관계증명서, 취학통지서 등 증명서 발급 방법을 예시와 함께 정리했어요.',
    intro: '공식 서류는 어디서 발급하는지, 집에서 쓰는 기록표는 어떻게 채우는지 예시와 함께 담았어요.',
  },
};
export const KIND_KEYS = Object.keys(KINDS);

export const SITUATIONS = {
  birth: { label: '임신·출산·육아', photo: '48', line: '임신 확인부터 부모급여, 돌봄 신청까지', intro: '임신 확인과 진료비, 출생신고와 행복출산 신청, 부모급여와 어린이집 전환, 돌봄 서비스처럼 아이를 맞고 키우며 챙길 일을 모았어요.' },
  school: { label: '입학·학교생활', photo: '51', line: '취학통지서, 방과후 돌봄, 교육비와 장학금', intro: '유치원·초등학교 입학부터 학교 서류, 방과후 돌봄, 교육급여와 장학금처럼 학교생활에서 챙길 일을 모았어요.' },
  home: { label: '이사·주거·집 관리', photo: '49', line: '전월세 계약과 갱신, 이사, 겨울 집 점검', intro: '전월세 계약과 보증, 이사 전후 행정, 주거 지원, 계절별 집 점검과 분리배출처럼 집에서 생기는 일을 모았어요.' },
  money: { label: '생활비·살림', photo: '62', line: '고정비와 장보기, 장려금, 가계부', intro: '고정비와 구독료, 장보기와 단위가격, 근로·자녀장려금과 지역 지원금처럼 매달 나가고 들어오는 돈을 살피는 글을 모았어요.' },
  care: { label: '건강·부모님 돌봄', photo: '77', line: '병원비 지원, 장기요양, 부모님 돌봄', intro: '병원비와 의료비 지원, 장기요양과 돌봄 서비스, 부모님 병원 동행과 휴대전화처럼 가족 건강과 돌봄에 필요한 일을 모았어요.' },
  work: { label: '일·휴직·재취업', photo: '53', line: '육아휴직, 출산휴가, 재취업과 훈련', intro: '출산휴가와 육아휴직, 근로시간 단축, 재취업과 직업훈련, 회사에 낼 서류처럼 일과 돌봄을 함께 꾸리는 데 필요한 글을 모았어요.' },
  trip: { label: '여행·나들이', photo: '93', line: '아이와 외출, 가족여행, 분실물', intro: '아이와 외출할 때 챙길 곳, 가족여행 예약과 짐, 여권과 분실물처럼 집 밖에서 필요한 정보를 모았어요.' },
};
export const SITUATION_KEYS = Object.keys(SITUATIONS);

// 첫 화면에 먼저 보여 줄 글
const HOME_TOPICS = ['new-year-2027', 'birth-support', 'year-end-tax', 'school-entry', 'parental-leave', 'certificates', 'winter-home', 'housing-support', 'parents-care', 'moving', 'household-budget', 'stains-mold', 'food-storage', 'hidden-money', 'holiday-season', 'document-forms', 'leaving-work', 'free-forms'];
// 맨 앞 링크가 공식 기관이면 '공식 자료로 확인'이라고 적어요. 링크가 없거나 보도 기사뿐인 글은 확인일만 적어요.
const NEWS = /segye\.com|ibabynews\.com/;
const isOfficial = (g) => { const l = Array.isArray(g.links) ? g.links : JSON.parse(g.links || '[]'); return l.length ? !NEWS.test(l[0].url) : !!(g.cta && g.cta.url); };
const HOME_TOOLS = ['benefit-finder', 'age', 'hourly-pay', 'median-income', 'baby-dates', 'car-tax', 'percent', 'kitchen-measure', 'payday-budget'];
const HOME_PICKS = { benefit: ['S86', 'S90', 'S94'], life: ['H108', 'H81', 'H97'], form: ['F84', 'F87', 'F77'] };
const SEASON = ['S86', 'S87', 'S94', 'H109', 'F37', 'S40', 'S39', 'S28', 'F30', 'H50', 'H01', 'H52'];

const SHARE_ICON = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 13v6.5h14V13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const LINK_ICON = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const CAL_ICON = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 10h17M8 3v4M16 3v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const PRINT_ICON = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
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
  g.tagList = String(g.tags || '').split(/[\s,]+/).filter(Boolean);
  return g;
}

export const guidePath = (g) => `${KINDS[g.kind] ? KINDS[g.kind].path : '/benefits'}/${g.slug}`;

const COLS = 'id, code, kind, slug, title, lead, description, photo, situations, deadline, checked_at, files, sort, created_at, updated_at, tags, income, region, topic, keywords';

export async function listGuides(env, { kind = '', sit = '', limit = 1000, codes = null } = {}) {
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
  const q = compact ? '' : ` data-q="${esc([g.title, g.topic, g.keywords, g.description].filter(Boolean).join(' ').toLowerCase())}"`;
  return `<article class="gc${compact ? ' gc-c' : ''}"${q}>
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
  const seenFile = new Set();
  const files = all.filter((g) => g.kind === 'form' && g.files.length && !seenFile.has(g.files[0].href) && seenFile.add(g.files[0].href)).slice(0, 8);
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
        <p class="hero2-k">지원금·생활꿀팁·서식, 깐깐하게 확인한 생활정보</p>
        <h1>우리 집에 맞는 정보만<br>골라 보기</h1>
        <p class="hero2-sub">받을 수 있는 지원 ${counts.benefit}가지, 오늘 해 볼 살림 팁 ${counts.life}가지, 바로 쓰는 서식 ${counts.form}가지. 필요한 항목과 확인할 곳을 함께 담았어요.</p>
        ${searchBox('', true)}
        <a class="hero2-find" href="/tools/benefit-finder"><span class="hf-ic" aria-hidden="true">찾</span><span><b>우리 집 혜택 찾기</b><em>아이 나이와 집 상황만 고르면 확인할 지원을 골라 줘요</em></span><span class="arr" aria-hidden="true">→</span></a>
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

    <section class="sec tps-sec">
      <div class="sec-hd"><h2>많이 찾는 주제</h2><a href="/topics">주제 모두 보기${ARROW}</a></div>
      <div class="tps">${HOME_TOPICS.map((k) => `<a class="tp" href="/topics/${k}"><b>${esc(TOPICS[k].label)}</b><span>${topicCodes(k).length}편</span></a>`).join('')}</div>
    </section>

    ${kindSec('benefit')}

    <section class="sec tools-sec">
      <div class="sec-hd"><h2>계산해 보기</h2><a href="/tools">계산기 모두 보기${ARROW}</a></div>
      <p class="sec-sub">만 나이부터 주휴수당, 평수, 요리 계량까지 자주 쓰는 계산기예요. 넣은 값은 서버로 보내지 않아요.</p>
      <div class="tools">${HOME_TOOLS.map((k) => toolCard(k)).join('')}</div>
    </section>

    ${kindSec('life')}
    ${homeMallBand()}
    ${kindSec('form')}

    <section class="sec">
      <div class="sec-hd"><h2>상황으로 찾기</h2></div>
      <div class="sits">${SITUATION_KEYS.map((k) => {
        const S = SITUATIONS[k];
        const n = all.filter((g) => g.sits.includes(k)).length;
        return `<a class="sit" href="/situations/${k}"><div class="sit-ph">${photoImg(S.photo, '', { sizes: '(max-width: 700px) 50vw, 25vw' })}</div><div class="sit-tx"><b>${esc(S.label)}</b><span>${esc(S.line)}</span><em>${n}편</em></div></a>`;
      }).join('')}<a class="sit sit-find" href="/tools/benefit-finder"><div class="sit-tx"><b>잘 모르겠다면</b><span>우리 집 상황을 고르면 확인해 볼 지원을 골라 줘요</span><em>혜택 찾기 →</em></div></a></div>
    </section>

    ${files.length ? `<section class="sec">
      <div class="sec-hd"><h2>바로 쓰는 서식 파일</h2><a href="/forms">서식 모두 보기${ARROW}</a></div>
      <div class="dls">${files.map((g) => `<a class="dlc" href="${esc(guidePath(g))}"><span class="dlc-ic" aria-hidden="true">${g.files.some((f) => f.type === 'PDF') ? 'PDF' : g.files.some((f) => f.type === '엑셀') ? 'XLS' : 'DOC'}</span><span class="dlc-tx"><b>${esc(g.title.split(',')[0])}</b><span>${esc(g.files.map((f) => f.type).join(' · '))} · 무료</span></span></a>`).join('')}</div>
    </section>` : ''}

    <section class="sec trust">
      <div class="trust-in">
        <h2>픽키맘은 이렇게 확인해요</h2>
        <ol class="trust-list">
          <li><b>공식 원문으로 확인해요</b><span>기관 공고와 법령, 서비스 안내를 보고 써요. 블로그나 카페 글은 출처로 쓰지 않아요.</span></li>
          <li><b>확인한 날짜를 적어요</b><span>모든 글에 확인일을 붙이고, 제도가 바뀌면 고친 날짜와 함께 바꿔요.</span></li>
          <li><b>신청은 공식 창구에서</b><span>픽키맘은 신청을 대신하지 않고, 개인정보나 인증번호를 묻지 않아요.</span></li>
        </ol>
        <a class="btn btn-line" href="/about">픽키맘 소개 보기</a> <a class="btn btn-line" href="/faq">자주 묻는 질문 모음</a>
      </div>
    </section>

    ${extra || ''}
    ${partnerBand('home')}
  </div>`;

  return page(request, {
    lang: 'ko', path: '/', body, bodyClass: 'home-ko',
    title: '',
    description: `지원금·지원사업 ${counts.benefit}가지, 생활꿀팁 ${counts.life}가지, 양식·서식 ${counts.form}가지를 공식 원문으로 확인해 쉬운 말로 정리했어요. 우리 집 혜택 찾기와 계산기로 상황에 맞게 골라 보세요.`,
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
    ${sit ? '' : `<nav class="tp-row" aria-label="주제별 모음"><span>주제별로</span>${TOPIC_KEYS.filter((k) => topicCodes(k).some((c) => c[0] === { benefit: 'S', life: 'H', form: 'F' }[kind])).slice(0, 14).map((k) => `<a href="/topics/${k}">${esc(TOPICS[k].label)}</a>`).join('')}</nav>`}
    <div class="lf"><input type="search" class="lf-in" placeholder="이 목록에서 찾기 (예: ${kind === 'benefit' ? '임신, 월세, 부모님' : kind === 'life' ? '세탁, 이사, 겨울' : '학교, 전세, 여행'})" aria-label="이 목록에서 찾기" data-filter=".ggrid-list"><span class="lf-n" aria-live="polite">${list.length}편</span></div>
    ${kind === 'benefit' ? `<a class="find-cta" href="/tools/benefit-finder"><b>어떤 지원부터 볼지 모르겠다면</b><span>아이 나이와 집 상황을 고르면 확인해 볼 지원만 골라 줘요</span><em>우리 집 혜택 찾기 →</em></a>` : ''}
    ${list.length ? `<div class="ggrid ggrid-list">${list.map((g) => guideCard(g)).join('')}</div><p class="lf-empty" hidden>찾는 글이 없어요. 다른 낱말로 찾아보거나 <a href="/search">전체 검색</a>을 써 보세요.</p>` : '<div class="empty"><p>이 상황에 맞는 글을 준비하고 있어요.</p></div>'}
    <p class="note-ai">글 속 사진은 내용을 보여 주려고 AI로 연출한 이미지예요.</p>
  </div>`;
  return page(request, {
    lang: 'ko', path: K.path, query: sit ? `?s=${sit}` : '', alternates: ['ko'], nav: K.path,
    title: sit ? `${K.title} · ${SITUATIONS[sit].label}` : K.seo.replace('{n}', list.length), noindex: !!sit,
    description: K.seoDesc, image: `/photos/og/${K.photo}.jpg`, body,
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
    ${(() => { const n = {}; for (const g of list) for (const t of topicsOf(g.code)) n[t] = (n[t] || 0) + 1; const ks = Object.entries(n).filter((x) => x[1] >= 3).sort((a, b) => b[1] - a[1]).slice(0, 10).map((x) => x[0]); return ks.length ? `<nav class="tp-row" aria-label="주제별 모음"><span>주제별로</span>${ks.map((k) => `<a href="/topics/${k}">${esc(TOPICS[k].label)}</a>`).join('')}</nav>` : ''; })()}
    ${groups || '<div class="empty"><p>글을 준비하고 있어요.</p></div>'}
  </div>`;
  return page(request, {
    lang: 'ko', path: `/situations/${sit}`, alternates: ['ko'], title: `${S.label} 정보 모음 ${list.length}편`, description: S.intro, body,
    image: `/photos/og/${S.photo}.jpg`,
    jsonld: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', name: `${S.label} 정보 모음`, url: `${base}/situations/${sit}`, inLanguage: 'ko-KR', description: S.intro },
      { '@type': 'ItemList', numberOfItems: list.length, itemListElement: list.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: base + guidePath(g), name: g.title })) },
      crumbLd(base, [['픽키맘', '/'], [S.label, `/situations/${sit}`]]),
    ] },
  });
}

// ───────── 글 한 편 ─────────
// 초기 원고의 똑같은 소제목(이 순서대로 확인합니다, 한눈에 보는 체크표, 이렇게 적용해 보세요)에
// 글마다 다른 핵심 검색어를 넣어요. 소제목만 읽어도 무엇에 관한 글인지 알 수 있게요.
export const guideKeyword = (g) => (GUIDE_SEO[g.code] ? GUIDE_SEO[g.code][0] : '');
export function bodyOf(g) {
  const k = guideKeyword(g);
  if (!k) return g.body || '';
  const step = /(순서|할 일)$/.test(k) ? `${k}, 이렇게 해요` : /(확인|점검)$/.test(k) ? `${k} 순서` : `${k} 확인 순서`;
  return String(g.body || '')
    .replace(/^## 이 순서대로 확인합니다$/m, `## ${step}`)
    .replace(/^## 한눈에 보는 체크표$/m, `## ${k} 한눈에 보기`)
    .replace(/^## 이렇게 적용해 보세요$/m, `## ${k} 적용 예시`);
}
// 소제목에 자리 이름을 붙이고, 긴 글에는 목차를 만들어요
function withToc(html) {
  const toc = [];
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, t) => { const id = `s${toc.length + 1}`; toc.push([id, t.replace(/<[^>]+>/g, '')]); return `<h2 id="${id}">${t}</h2>`; });
  const nav = toc.length >= 5 ? `<nav class="toc" aria-label="목차"><p>이 글에서 볼 것</p><ol>${toc.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></nav>` : '';
  return nav + out;
}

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
  // 같은 주제의 다른 글: 대표 주제에서 함께 볼 글과 겹치지 않게 골라요
  const topics = topicsOf(g.code);
  const mainTopic = topics[0] || '';
  // 초기 원고의 '함께 볼 글'에는 주제가 먼 글이 섞여 있어, 주제가 하나라도 겹치는 글만 쓰고 모자라면 같은 주제에서 채워요
  const near = (c) => topicsOf(c).some((t) => t !== 'free-forms' && topics.includes(t));
  const all4 = mainTopic ? topicCodes(mainTopic) : [];
  const relCodes = [...new Set([...g.related.filter((c) => c !== g.code && near(c)), ...all4.filter((c) => c !== g.code)])].slice(0, 3);
  const at = Math.max(0, all4.indexOf(g.code));
  const mates = [...all4.slice(at + 1), ...all4.slice(0, at)].filter((c) => c !== g.code && !relCodes.includes(c)).slice(0, 8);
  const pool = relCodes.length || mates.length ? await listGuides(env, { codes: [...relCodes, ...mates] }) : [];
  const related = pool.filter((x) => relCodes.includes(x.code));
  const mateList = mates.map((c) => pool.find((x) => x.code === c)).filter(Boolean);
  const keyword = guideKeyword(g);
  related.sort((a, b) => g.related.indexOf(a.code) - g.related.indexOf(b.code));
  const dl = deadlineState(g);
  const stale = g.kind === 'benefit' ? ago(g.checked_at) > 60 : ago(g.checked_at) > 180;
  const faq = faqOf(g.body);
  // 생활꿀팁 글에만 픽키몰 물건을 붙여요. 지원금·서식 글에는 넣지 않아요.
  const mallItems = kind === 'life' ? await mallForGuide(env, g.code) : [];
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
  const incomeBox = Number(g.income) ? `<aside class="inc-box"><p><b>소득 기준</b> 기준중위소득 ${Number(g.income)}% 이하가 안내 기준이에요. 우리 집이 몇 %쯤인지 먼저 어림해 보세요.</p><a class="btn btn-sm" href="/tools/median-income">기준중위소득 계산기 →</a></aside>` : '';
  const tk = TOOL_FOR_GUIDE[g.code];
  const toolBox = tk ? `<aside class="tool-box"><p class="tool-box-h">이 글과 함께 쓰는 계산기</p>${toolCard(tk)}</aside>` : '';
  const linksBox = g.links.length ? `<aside class="links">
    <p class="links-h">${isOfficial(g) ? '공식 안내' : '참고한 자료'}</p>
    <ul>${g.links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener" data-ev="out" data-k="${esc(l.url)}">${esc(l.label)} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul>
  </aside>` : '';

  const body = `<div class="wrap wrap-r">
  <nav class="crumbs" aria-label="위치"><a href="/">픽키맘</a><span aria-hidden="true">›</span><a href="${K.path}">${esc(K.label)}</a>${mainTopic ? `<span aria-hidden="true">›</span><a href="/topics/${mainTopic}">${esc(TOPICS[mainTopic].label)}</a>` : ''}</nav>
  <article class="post guide guide-${kind}">
    <header class="g-hd">
      ${mallItems.length ? guideMallTop() : ''}
      <div class="g-tags">${kindBadge(kind)}${g.sits.map((s) => `<a class="chip chip-sm" href="/situations/${s}">${esc(SITUATIONS[s].label)}</a>`).join('')}</div>
      <h1 class="post-title">${esc(g.title)}</h1>
      <p class="g-lead">${esc(g.lead)}</p>
      <div class="g-meta">
        <span class="g-chk">${CHECK_SVG}${esc(fmtKo(g.checked_at))} ${isOfficial(g) ? '공식 자료로 확인' : '확인'}</span>
        ${scope ? `<span class="g-scope">${esc(scope)}</span>` : ''}
        ${dl ? `<span class="dl ${dl.cls}">${dl.days < 0 ? '신청 기간 지남' : `${esc(fmtDot(g.deadline))}까지 · ${esc(dl.text)}`}</span>` : ''}
      </div>
      ${go ? `<a class="g-go" href="${esc(go.url)}" target="_blank" rel="noopener" data-ev="out" data-k="${esc(go.url)}"><span class="g-go-l">공식 창구</span><b>${esc(go.label)}</b><span aria-hidden="true">↗</span></a>` : ''}
      <div class="g-acts">
        <button type="button" class="g-save" data-save="${esc(path)}" aria-pressed="false"><span class="hrt" aria-hidden="true">♡</span><span class="g-save-t">저장</span></button>
        <button type="button" class="g-act" data-sh="native">${SHARE_ICON}<span>공유</span></button>
        <button type="button" class="g-act" data-sh="copy">${LINK_ICON}<span>링크 복사</span></button>
        ${dl && dl.days >= 0 ? `<a class="g-act" href="${esc(path)}.ics" data-ev="ics" data-k="${esc(path)}">${CAL_ICON}<span>마감일 달력에</span></a>` : ''}
        <button type="button" class="g-act" data-sh="print">${PRINT_ICON}<span>인쇄</span></button>
      </div>
      ${stale ? '<p class="g-stale">확인한 지 시간이 지난 글이에요. 금액과 기간은 꼭 공식 안내에서 다시 확인해 주세요.</p>' : ''}
    </header>
    ${g.photo ? `<figure class="g-ph">${photoImg(g.photo, '', { eager: true, sizes: '(max-width: 760px) 100vw, 720px' })}<figcaption>AI로 연출한 이미지</figcaption></figure>` : ''}
    ${incomeBox}
    ${filesBox}
    <div class="prose g-body">${withToc(renderMarkdown(bodyOf(g)))}</div>
    ${toolBox}
    ${ctaBox}
    ${linksBox}
    ${guideMallBox(mallItems)}
    <aside class="g-note">
      <p><b>픽키맘은 공식 기관이 아니에요.</b> 이 글은 ${esc(fmtKo(g.checked_at))}에 ${isOfficial(g) ? '공식 자료로 확인해 쉬운 말로 정리한 것이에요.' : '내용을 확인해 정리한 생활 정보예요.'} 받을 수 있는지와 금액, 기한은 담당 기관의 원문과 창구에서 최종 확인해 주세요.</p>
      <p>픽키맘은 신청을 대신하지 않고, 주민등록번호·계좌번호·인증번호를 묻지 않아요.</p>
    </aside>
    ${shareBar('이 글 공유하기')}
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
  ${mateList.length ? `<section class="sec mates"><div class="sec-hd"><h2>${esc(TOPICS[mainTopic].label)} 더 보기</h2><a href="/topics/${mainTopic}">모두 보기${ARROW}</a></div><ul>${mateList.map((x) => `<li><a href="${esc(guidePath(x))}">${esc(x.title)}</a></li>`).join('')}</ul>${topics.length > 1 ? `<p class="mates-t">다른 주제로 보기: ${topics.slice(1).map((t) => `<a href="/topics/${t}">${esc(TOPICS[t].label)}</a>`).join(', ')}</p>` : ''}</section>` : ''}
  ${related.length ? `<section class="sec rel"><div class="sec-hd"><h2>함께 보면 좋은 글</h2></div><div class="ggrid">${related.map((r) => guideCard(r, { compact: true, ev: 'rel' })).join('')}</div></section>` : ''}
  </div>`;

  const image = g.photo ? `/photos/og/${g.photo}.jpg` : '';
  const crumbs = [['픽키맘', '/'], [K.label, K.path], ...(mainTopic ? [[TOPICS[mainTopic].label, `/topics/${mainTopic}`]] : []), [g.title, path]];
  const seoTitle = GUIDE_SEO[g.code] ? GUIDE_SEO[g.code][1] : g.title;
  const graph = [
    {
      '@type': 'Article', '@id': `${base}${path}#article`, headline: g.title, alternativeHeadline: seoTitle, description: g.description || g.lead,
      datePublished: g.created_at || `${g.checked_at}T00:00:00.000Z`, dateModified: `${g.checked_at}T00:00:00+09:00`,
      author: { '@id': `${base}/#author` }, publisher: { '@id': `${base}/#publisher` },
      mainEntityOfPage: base + path, inLanguage: 'ko-KR', articleSection: K.label,
      ...(image ? { image: [base + image] } : {}),
      keywords: [keyword, ...topics.map((t) => TOPICS[t].label), g.keywords].filter(Boolean).join(', '),
      ...(keyword ? { about: { '@type': 'Thing', name: keyword } } : {}),
      isAccessibleForFree: true, isPartOf: { '@id': `${base}/#website` },
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.post-title', '.g-lead'] },
      ...(g.files.length ? { hasPart: g.files.map((f) => ({ '@type': 'DigitalDocument', name: f.label, url: base + f.href, isAccessibleForFree: true })) } : {}),
      ...(g.links.length ? { citation: g.links.map((l) => ({ '@type': 'CreativeWork', name: l.label, url: l.url })) } : {}),
    },
    crumbLd(base, crumbs), person(base), publisher(base),
  ];
  const f = faqLd(faq);
  if (f) graph.push(f);
  return page(request, {
    lang: 'ko', path, alternates: ['ko'], type: 'article', nav: K.path,
    title: seoTitle, ogTitle: g.title, description: g.description || plainText(g.lead, 150), image, body,
    keywords: [keyword, ...topics.map((t) => TOPICS[t].label), K.label, ...g.sits.map((s) => SITUATIONS[s].label), g.keywords].filter(Boolean).join(', '),
    article: { published: g.created_at, modified: `${g.checked_at}T00:00:00.000Z`, section: K.label, tags: g.sits.map((s) => SITUATIONS[s].label) },
    head: `<link rel="alternate" type="text/markdown" href="${esc(path)}.md" title="마크다운 판">`,
    jsonld: { '@context': 'https://schema.org', '@graph': graph },
  });
}

// 마감일을 달력에 넣는 파일 (.ics). 사흘 전에 알림이 와요.
export async function guideIcs(request, env, kind, slug) {
  const g = await loadGuide(env, kind, slug);
  if (!g || !g.deadline) return null;
  const base = siteUrl(request);
  const ymd = g.deadline.replace(/-/g, '');
  const next = new Date(Date.parse(g.deadline + 'T00:00:00Z') + 86400e3).toISOString().slice(0, 10).replace(/-/g, '');
  const e = (s) => String(s).replace(/[\\;,]/g, (c) => '\\' + c).replace(/\n/g, '\\n');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//pickymom//ko', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
    `UID:${g.code}-${ymd}@pickymom`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${ymd}`, `DTEND;VALUE=DATE:${next}`,
    `SUMMARY:${e('[마감] ' + g.title)}`, `DESCRIPTION:${e(`${fmtKo(g.checked_at)} 확인 기준이에요. 실제 기한은 공식 안내에서 확인해 주세요. ${base}${guidePath(g)}`)}`,
    `URL:${base}${guidePath(g)}`, 'BEGIN:VALARM', 'TRIGGER:-P3D', 'ACTION:DISPLAY', `DESCRIPTION:${e(g.title)}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
}

// 글의 마크다운 판 (AI 답변 엔진이 읽기 쉬운 글)
export async function guideMarkdown(request, env, kind, slug) {
  const g = await loadGuide(env, kind, slug);
  return g ? guideMarkdownOf(request, g) : null;
}
export async function allGuidesFull(env) {
  const { results } = await env.DB.prepare(`SELECT * FROM guides WHERE status = 'published' ORDER BY kind, sort DESC, id DESC`).all();
  return results.map(decorate);
}
export function guideMarkdownOf(request, g) {
  const base = siteUrl(request);
  const out = [
    `# ${g.title}`, '',
    `- 분류: ${KINDS[g.kind].label}`,
    `- 확인일: ${g.checked_at}${isOfficial(g) ? ' (공식 자료 기준)' : ''}`,
    g.deadline ? `- 신청 마감: ${g.deadline}` : '',
    `- 주소: ${base}${guidePath(g)}`,
    `- 출처: 픽키맘(${base}) — 공식 기관이 아니며, 최종 확인은 담당 기관 원문에서 해야 합니다.`, '',
    g.lead, '',
    bodyOf(g), '',
    g.cta && g.cta.text ? `## ${g.cta.head || '지금 할 일'}\n\n${g.cta.text}${g.cta.url ? ` [${g.cta.label || '공식 안내'}](${g.cta.url})` : ''}\n` : '',
    g.links.length ? `## ${isOfficial(g) ? '공식 안내' : '참고한 자료'}\n\n${g.links.map((l) => `- [${l.label}](${l.url})`).join('\n')}\n` : '',
    g.files.length ? `## 내려받기\n\n${g.files.map((f) => `- [${f.label}](${base}${f.href})${f.desc ? `: ${f.desc}` : ''}`).join('\n')}\n` : '',
  ].filter((x) => x !== '');
  return out.join('\n') + '\n';
}

export { fmtKo, fmtDot };

// ───────── 자주 묻는 질문 모음 (/faq, /faq/benefits …) ─────────
// 글마다 있는 '자주 묻는 질문'을 한곳에 모아, 질문으로 찾는 사람과 AI 답변 엔진이 바로 답과 근거 글을 찾게 해요.
const FAQ_PATHS = { benefits: 'benefit', life: 'life', forms: 'form' };
export async function faqHubPage(request, env, sub = '') {
  const kind = FAQ_PATHS[sub] || '';
  if (sub && !kind) return null;
  const base = siteUrl(request);
  const all = await allGuidesFull(env);
  const rows = [];
  for (const g of all) for (const f of faqOf(g.body)) rows.push({ g, q: f.q, a: f.a });
  const count = { benefit: 0, life: 0, form: 0 };
  for (const r of rows) count[r.g.kind] += 1;
  const path = kind ? `/faq/${sub}` : '/faq';
  const tabs = `<nav class="chips faq-tabs" aria-label="종류"><a class="chip${kind ? '' : ' on'}" href="/faq">전체 ${rows.length}</a>${Object.entries(FAQ_PATHS).map(([p, k]) => `<a class="chip${k === kind ? ' on' : ''}" href="/faq/${p}">${esc(KINDS[k].short || KINDS[k].label)} ${count[k]}</a>`).join('')}</nav>`;
  const item = (r) => `<article class="fq" data-q="${esc((r.q + ' ' + r.g.title + ' ' + (r.g.topic || '')).toLowerCase())}"><h3>${esc(r.q)}</h3><p>${esc(r.a.length > 260 ? r.a.slice(0, 258).replace(/\s+\S*$/, '') + '…' : r.a)}</p><a href="${esc(guidePath(r.g))}"><span class="kb kb-${r.g.kind}">${esc(KINDS[r.g.kind].short || KINDS[r.g.kind].label)}</span>${esc(r.g.title)}<span class="arr" aria-hidden="true">→</span></a></article>`;
  let listHtml; let ldRows;
  if (kind) {
    const mine = rows.filter((r) => r.g.kind === kind);
    ldRows = mine;
    listHtml = `<div class="fqs">${mine.map(item).join('')}</div>`;
  } else {
    // 전체 화면은 상황별로 묶어서 몇 개씩 보여 주고, 종류별 화면에서 모두 보여 줘요.
    ldRows = [];
    listHtml = SITUATION_KEYS.map((k) => {
      const mine = rows.filter((r) => r.g.sits[0] === k).slice(0, 8);
      if (!mine.length) return '';
      ldRows.push(...mine.slice(0, 4));
      return `<section class="fq-sec"><div class="sec-hd"><h2>${esc(SITUATIONS[k].label)}</h2><a href="/situations/${k}">관련 글 보기${ARROW}</a></div><div class="fqs">${mine.map(item).join('')}</div></section>`;
    }).join('');
  }
  const title = kind ? `${KINDS[kind].label} 자주 묻는 질문` : '자주 묻는 질문 모음';
  const desc = kind
    ? `${KINDS[kind].label} 글에서 독자가 자주 묻는 질문 ${count[kind]}가지와 짧은 답을 모았어요. 답마다 근거가 되는 글로 이어져요.`
    : `지원금, 생활꿀팁, 서식에 대해 자주 묻는 질문 ${rows.length}가지와 짧은 답을 모았어요. 답마다 공식 자료로 확인한 글로 이어져요.`;
  const body = `<div class="wrap">
    <header class="pg-hd">
      <p class="pg-k"><span class="kb kb-tool">질문으로 찾기</span></p>
      <h1>${esc(title)}</h1>
      <p>${esc(desc)} 답은 ${fmtKo(all.length ? all.map((g) => g.checked_at).sort().pop() : kstDay())} 확인 기준이에요.</p>
    </header>
    ${tabs}
    <div class="lf"><input type="search" class="lf-in" placeholder="질문에서 찾기 (예: 60일, 세대주, 환불)" aria-label="질문에서 찾기" data-filter=".faq-list" data-unit="개"><span class="lf-n" aria-live="polite">${kind ? count[kind] : ''}${kind ? '개' : ''}</span></div>
    <div class="faq-list">${listHtml}</div>
    <p class="lf-empty" hidden>찾는 질문이 없어요. <a href="/search">전체 검색</a>을 써 보세요.</p>
    <aside class="g-note"><p><b>픽키맘은 공식 기관이 아니에요.</b> 받을 수 있는지와 금액, 기한은 글마다 적힌 공식 창구에서 최종 확인해 주세요.</p></aside>
  </div>`;
  return page(request, {
    lang: 'ko', path, alternates: ['ko'], title, description: desc, body,
    keywords: '자주 묻는 질문, 지원금 질문, 부모급여 질문, 출생신고 질문, 전월세 서류 질문, 픽키맘',
    jsonld: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'FAQPage', '@id': `${base}${path}#faq`, url: base + path, name: title, inLanguage: 'ko-KR', isPartOf: { '@id': `${base}/#website` },
        mainEntity: ldRows.slice(0, 120).map((r) => ({ '@type': 'Question', name: r.q, acceptedAnswer: { '@type': 'Answer', text: r.a, url: base + guidePath(r.g) } })) },
      crumbLd(base, [['픽키맘', '/'], ['자주 묻는 질문', '/faq'], ...(kind ? [[KINDS[kind].label, path]] : [])]),
    ] },
  });
}
