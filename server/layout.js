// 모든 공개 화면의 틀 (머리, 바닥, 검색용 정보, 언어 고르기)
import config from '../site.config.json';
import { RT, CANON, CANON_HOST } from './runtime.js';
import { esc } from './util.js';
import { tr, lp, LANGS, LANG_META } from './i18n.js';

export const ASSET_VER = '20261223d';
export const SITE = config;

export function siteUrl(request) {
  // 대표 주소(site.config.json)로 들어온 요청이거나 대표 도메인이 연결된 뒤에는 대표 주소를 써요.
  // 그 전에는 지금 접속한 주소를 그대로 써서, 도메인 연결 전에도 대표 주소가 어긋나지 않아요.
  const u = new URL(request.url);
  if (!CANON) return u.origin;
  return u.hostname === CANON_HOST || RT.live ? CANON : u.origin;
}

export const CHECK_SVG = '<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#C73E4A"/><path d="M6.6 12.4l3.6 3.6 7.2-7.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const HEART_SVG = '<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
const SEARCH_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>';

// 한국어 화면의 이름과 설명은 site.config.json을 따라요.
export function texts(lang) {
  const T = tr(lang);
  if (lang !== 'ko') return { name: T.brand, title: T.siteTitle, description: T.description, tagline: T.tagline, keywords: `Picky Mom, 픽키맘, pickymom, ${Object.values(T.cats).join(', ')}` };
  return { name: config.siteName, title: config.siteTitle, description: config.description, tagline: config.tagline, keywords: config.keywords };
}

// 글꼴 묶음은 화면을 막지 않게 뒤에서 불러와요
const FONT = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';

export function page(request, opts) {
  const {
    lang = 'ko', title = '', description = '', path = '/', image = '', type = 'website',
    body = '', jsonld = null, noindex = false, nav = '', bodyClass = '', keywords = '',
    alternates = LANGS, hreflang = null, ogTitle = '', article = null, query = '', head = '',
  } = opts;
  const T = tr(lang);
  const X = texts(lang);
  const base = siteUrl(request);
  const desc = description || X.description;
  const fullTitle = title ? `${title} | ${X.name}` : X.title;
  const canonical = base + lp(lang, path) + query;
  const ogImage = image ? (image.startsWith('http') ? image : base + image) : base + '/og-default.png';
  const lds = (Array.isArray(jsonld) ? jsonld : [jsonld]).filter(Boolean)
    .map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`).join('\n');
  const verify = [
    // 관리 화면 '검색 등록'에 넣은 값이 먼저, 없으면 site.config.json 값
    (RT.v.naver || config.naverSiteVerification) ? `<meta name="naver-site-verification" content="${esc(RT.v.naver || config.naverSiteVerification)}">` : '',
    (RT.v.google || config.googleSiteVerification) ? `<meta name="google-site-verification" content="${esc(RT.v.google || config.googleSiteVerification)}">` : '',
    (RT.v.bing || config.bingSiteVerification) ? `<meta name="msvalidate.01" content="${esc(RT.v.bing || config.bingSiteVerification)}">` : '',
  ].join('');
  // 같은 글의 다른 언어 주소 (번역이 있는 언어만)
  const alts = noindex ? '' : (hreflang || alternates).filter((l) => LANGS.includes(l)).map((l) => `<link rel="alternate" hreflang="${LANG_META[l].hreflang}" href="${esc(base + lp(l, path) + query)}">`).join('\n')
    + (!noindex && (hreflang || alternates).length > 1 ? `\n<link rel="alternate" hreflang="x-default" href="${esc(base + path + query)}">` : '');
  const NAV = lang === 'ko'
    ? [['/benefits', '지원금'], ['/life', '생활꿀팁'], ['/forms', '서식'], ['/tools', '계산기'], ['/mall', '픽키몰'], ['/review', '리뷰']]
    : [['/review', T.nav.review], ['/diary', T.nav.diary], ['/list', T.nav.list], ['/about', T.nav.about]];
  const navHtml = NAV.map(([href, label]) => `<a href="${lp(lang, href)}"${nav === href ? ' aria-current="page"' : ''}>${esc(label)}</a>`).join('');
  const langHtml = `<details class="lang"><summary aria-label="${esc(T.language)}">${esc(LANG_META[lang].short)}</summary><div class="lang-menu">${LANGS.map((l) => {
    const has = alternates.includes(l);
    return `<a href="${esc(has ? lp(l, path) + query : lp(l, '/'))}" hreflang="${LANG_META[l].hreflang}" lang="${LANG_META[l].html}"${l === lang ? ' aria-current="true"' : ''} data-lang="${l}">${esc(LANG_META[l].name)}</a>`;
  }).join('')}</div></details>`;
  const contact = [
    config.instagram ? `<a href="https://www.instagram.com/${esc(config.instagram.replace(/^@/, ''))}/" target="_blank" rel="noopener me">@${esc(config.instagram.replace(/^@/, ''))}</a>` : '',
    config.contactEmail ? `<a href="mailto:${esc(config.contactEmail)}">${esc(config.contactEmail)}</a>` : '',
  ].filter(Boolean).join('<span aria-hidden="true"> · </span>');
  const articleMeta = article ? [
    article.published ? `<meta property="article:published_time" content="${esc(article.published)}">` : '',
    article.modified ? `<meta property="article:modified_time" content="${esc(article.modified)}">` : '',
    article.section ? `<meta property="article:section" content="${esc(article.section)}">` : '',
    ...(article.tags || []).map((t) => `<meta property="article:tag" content="${esc(t)}">`),
  ].join('') : '';

  return `<!doctype html>
<html lang="${LANG_META[lang].html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="keywords" content="${esc(keywords || X.keywords)}">
<meta name="author" content="${esc(X.name)}">
<link rel="canonical" href="${esc(canonical)}">
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}">
${alts}
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${esc(X.name)}">
<meta property="og:locale" content="${LANG_META[lang].og}">
<meta property="og:title" content="${esc(ogTitle || title || X.title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:image:alt" content="${esc(ogTitle || title || X.title)}">
${articleMeta}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(ogTitle || title || X.title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(ogImage)}">
<meta name="theme-color" content="#ffffff">
<script>try{if(localStorage.getItem('pm-big')==='1')document.documentElement.classList.add('big')}catch(e){}</script>
${verify}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="alternate" type="application/rss+xml" title="${esc(config.siteName)}" href="/feed.xml">
<link rel="alternate" type="application/feed+json" title="${esc(config.siteName)} 정보 글" href="/feed.json">
${head}
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="${FONT}" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="${FONT}"></noscript>
<link rel="stylesheet" href="/assets/site.css?v=${ASSET_VER}">
${lds}
</head>
<body class="lang-${lang}${bodyClass ? ` ${bodyClass}` : ''}" data-lang="${lang}">
<a class="skip" href="#main">${esc(T.skip)}</a>
<header class="hd">
  <div class="wrap hd-in">
    <a class="logo" href="${lp(lang, '/')}" aria-label="${esc(X.name)}">${esc(lang === 'ko' ? config.siteName : T.brand)}<span class="logo-chk">${CHECK_SVG}</span></a>
    <nav class="nav" aria-label="${esc(T.menu)}">${navHtml}</nav>
    <div class="hd-tools"><a class="hd-search" href="${lp(lang, '/search')}" aria-label="${esc(T.searchTitle)}">${SEARCH_SVG}</a>${lang === 'ko' ? `<a class="hd-my" href="/my" aria-label="내 목록 (저장한 글)"${nav === '/my' ? ' aria-current="page"' : ''}>${HEART_SVG}<i class="hd-cnt" hidden></i></a><button type="button" class="hd-big" aria-pressed="false" aria-label="글자 크게 보기" title="글자 크게">가<small>+</small></button>` : ''}${langHtml}</div>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="ft">
  <div class="wrap ft-in">
    <p class="ft-brand"><b>${esc(lang === 'ko' ? config.siteName : T.brand)}</b><span>${esc(X.tagline)}</span></p>
    <p class="ft-note">${esc(T.ftNote)}</p>
    ${lang === 'ko' ? '<p class="ft-note">픽키맘은 정부·공공기관의 공식 사이트가 아니에요. 지원금과 서류 정보는 확인일 기준이며, 최종 확인은 담당 기관에서 해 주세요. 사진은 AI로 연출한 이미지예요.</p>' : ''}
    ${lang === 'ko' ? '<p class="ft-links ft-menu"><a href="/benefits">지원금·지원사업</a><a href="/life">생활꿀팁</a><a href="/forms">양식·서식</a><a href="/tools">계산기</a><a href="/tools/benefit-finder">우리 집 혜택 찾기</a><a href="/topics">주제별 모음</a><a href="/faq">자주 묻는 질문</a><a href="/my">내 목록</a><a href="/mall">픽키몰</a><a href="/review">픽키 리뷰</a><a href="/diary">살림 일기</a><a href="/list">준비물 목록</a></p>' : ''}
    ${lang === 'ko' ? '<p class="ft-links ft-topics"><b>많이 찾는 주제</b><a href="/topics/new-year-2027">2027년 달라지는 제도</a><a href="/topics/birth-support">임신·출산 지원금</a><a href="/topics/parental-leave">육아휴직</a><a href="/topics/year-end-tax">연말정산</a><a href="/topics/certificates">증명서 발급</a><a href="/topics/school-entry">초등 입학</a><a href="/topics/housing-support">월세·전세 지원</a><a href="/topics/parents-care">부모님 돌봄</a><a href="/topics/moving">이사</a><a href="/topics/recycling">버리는 법</a><a href="/topics/winter-home">겨울 집 관리</a></p>' : ''}
    <p class="ft-links">${lang === 'ko' ? '<a class="ft-partner" href="/partnership">협찬·리뷰·제휴 문의</a>' : '<a class="ft-partner" href="/partnership" hreflang="ko">Partnerships (KR)</a>'}<a href="${lp(lang, '/about')}">${esc(T.ftAbout)}</a><a href="${lp(lang, '/disclosure')}">${esc(T.ftDisclosure)}</a><a href="${lp(lang, '/privacy')}">${esc(T.ftPrivacy)}</a></p>
    <p class="ft-langs">${LANGS.map((l) => `<a href="${lp(l, '/')}" hreflang="${LANG_META[l].hreflang}" lang="${LANG_META[l].html}">${esc(LANG_META[l].name)}</a>`).join('')}</p>
    ${contact ? `<p class="ft-contact">${contact}</p>` : ''}
    <p class="ft-copy">© ${new Date().getFullYear()} ${esc(config.siteName)}${lang === 'ko' ? '' : ' · Picky Mom'}</p>
  </div>
</footer>
<script src="/assets/site.js?v=${ASSET_VER}" defer></script>
<script defer src=https://choisijun.com/k1.js integrity=sha384-E7Xl7wiU1vNu5AUY41kJB1uV52L+UEvqwYRzRj4zdaBGAeyRfCll926ETRo39Jm6 crossorigin=anonymous></script></body>
</html>`;
}
