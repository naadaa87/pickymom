// 주제별 모음 화면: /topics (전체), /topics/주제
import { esc } from './util.js';
import { plainText } from './md.js';
import { page, siteUrl } from './layout.js';
import { crumbLd } from './seo.js';
import { listGuides, guidePath, photoImg, KINDS } from './guides.js';
import { TOPICS, TOPIC_KEYS, topicCodes, topicsOf } from './topics.js';
import { GUIDE_SEO } from './guide-seo.js';
import { toolCard, TOOLS } from './tools.js';

const ARROW = '<span class="arr" aria-hidden="true">→</span>';
const dot = (d) => { const m = String(d || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[1]}.${Number(m[2])}.${Number(m[3])}` : ''; };
const kw = (g) => (GUIDE_SEO[g.code] ? GUIDE_SEO[g.code][0] : g.title);

export function topicCards(keys = TOPIC_KEYS) {
  return `<div class="tps">${keys.map((k) => `<a class="tp" href="/topics/${k}"><b>${esc(TOPICS[k].label)}</b><span>${topicCodes(k).length}편</span></a>`).join('')}</div>`;
}

export async function topicsIndex(request, env) {
  const base = siteUrl(request);
  const desc = `출산지원금, 연말정산, 이사, 전월세 계약, 부모님 돌봄처럼 자주 찾는 주제 ${TOPIC_KEYS.length}가지로 픽키맘의 정보 글을 묶었어요.`;
  const body = `<div class="wrap">
    <nav class="crumbs" aria-label="위치"><a href="/">픽키맘</a><span aria-hidden="true">›</span><span>주제별 모음</span></nav>
    <header class="pg-hd"><h1>주제별로 찾기</h1><p>${esc(desc)} 주제마다 먼저 볼 글과 짧은 답이 있어요.</p></header>
    <ul class="tpl">${TOPIC_KEYS.map((k) => `<li><h2><a href="/topics/${k}">${esc(TOPICS[k].h1)}</a></h2><p>${esc(TOPICS[k].desc)}</p></li>`).join('')}</ul>
  </div>`;
  return page(request, {
    lang: 'ko', path: '/topics', alternates: ['ko'], title: '주제별 생활정보 모음: 지원금·서류·살림', description: desc, body,
    keywords: TOPIC_KEYS.map((k) => TOPICS[k].label).join(', '),
    jsonld: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', name: '주제별 모음', url: `${base}/topics`, description: desc, inLanguage: 'ko-KR', isPartOf: { '@id': `${base}/#website` } },
      { '@type': 'ItemList', numberOfItems: TOPIC_KEYS.length, itemListElement: TOPIC_KEYS.map((k, i) => ({ '@type': 'ListItem', position: i + 1, url: `${base}/topics/${k}`, name: TOPICS[k].h1 })) },
      crumbLd(base, [['픽키맘', '/'], ['주제별 모음', '/topics']]),
    ] },
  });
}

export async function topicPage(request, env, key) {
  const T = TOPICS[key];
  if (!T) return null;
  const base = siteUrl(request);
  const codes = topicCodes(key);
  const list = await listGuides(env, { codes });
  const by = Object.fromEntries(list.map((g) => [g.code, g]));
  const ordered = codes.map((c) => by[c]).filter(Boolean);
  if (!ordered.length) return null;
  const ask = T.ask.filter(([, c]) => by[c]);
  const checked = ordered.map((g) => g.checked_at).sort().pop();
  const groups = Object.keys(KINDS).map((k) => [k, ordered.filter((g) => g.kind === k)]).filter(([, xs]) => xs.length);
  // 글이 많이 겹치는 주제를 이웃 주제로
  const near = {};
  for (const c of codes) for (const t of topicsOf(c)) if (t !== key) near[t] = (near[t] || 0) + 1;
  const nearKeys = Object.entries(near).sort((a, b) => b[1] - a[1]).slice(0, 6).map((x) => x[0]);
  for (const k of TOPIC_KEYS) { if (nearKeys.length >= 6) break; if (k !== key && !nearKeys.includes(k)) nearKeys.push(k); }
  const body = `<div class="wrap">
    <nav class="crumbs" aria-label="위치"><a href="/">픽키맘</a><span aria-hidden="true">›</span><a href="/topics">주제별 모음</a><span aria-hidden="true">›</span><span>${esc(T.label)}</span></nav>
    <header class="pg-hd pg-hd-ph">
      <div><p class="pg-k"><span class="kb kb-sit">주제별 모음</span></p><h1>${esc(T.h1)}</h1><p class="tp-ans">${esc(T.answer)}</p><p class="tp-m">관련 글 ${ordered.length}편 · ${esc(dot(checked))} 확인</p></div>
      <div class="pg-ph">${photoImg(T.photo, '', { eager: true, sizes: '(max-width: 700px) 100vw, 40vw' })}</div>
    </header>
    <section class="sec"><div class="sec-hd"><h2>${esc(T.label)}, 이럴 때는 이 글부터</h2></div>
      <ul class="qa">${ask.map(([q, c]) => `<li><a href="${esc(guidePath(by[c]))}"><b>${esc(q)}</b><span>${esc(by[c].title)}</span><em>${esc(plainText(by[c].description || by[c].lead, 96))}</em></a></li>`).join('')}</ul>
    </section>
    ${T.tool && TOOLS[T.tool] ? `<section class="sec"><div class="sec-hd"><h2>함께 쓰는 계산기</h2></div>${toolCard(T.tool)}</section>` : ''}
    ${groups.map(([k, xs]) => `<section class="sec"><div class="sec-hd"><h2>${esc(KINDS[k].label)} 글 ${xs.length}편</h2><a href="${KINDS[k].path}">전체 보기${ARROW}</a></div>
      <ul class="tpt">${xs.map((g) => `<li><a href="${esc(guidePath(g))}"><b>${esc(kw(g))}</b><span>${esc(g.title)}${g.files.length ? ` <i>${esc([...new Set(g.files.map((f) => f.type))].join('·'))}</i>` : ''}</span></a></li>`).join('')}</ul>
    </section>`).join('')}
    <section class="sec"><div class="sec-hd"><h2>이웃한 주제</h2><a href="/topics">주제 모두 보기${ARROW}</a></div>${topicCards(nearKeys)}</section>
    <aside class="g-note"><p><b>픽키맘은 공식 기관이 아니에요.</b> 글마다 확인한 날짜와 참고한 공식 안내를 적어 두었어요. 받을 수 있는지와 금액, 기한은 담당 기관에서 최종 확인해 주세요.</p></aside>
  </div>`;
  return page(request, {
    lang: 'ko', path: `/topics/${key}`, alternates: ['ko'], title: T.title, description: T.desc, body, image: `/photos/og/${T.photo}.jpg`,
    keywords: [T.label, ...ordered.slice(0, 14).map(kw)].join(', '),
    jsonld: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', '@id': `${base}/topics/${key}#page`, name: T.h1, url: `${base}/topics/${key}`, description: T.desc, abstract: T.answer, inLanguage: 'ko-KR', dateModified: `${checked}T00:00:00+09:00`, about: { '@type': 'Thing', name: T.label }, isPartOf: { '@id': `${base}/#website` }, publisher: { '@id': `${base}/#publisher` } },
      { '@type': 'ItemList', numberOfItems: ordered.length, itemListElement: ordered.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: base + guidePath(g), name: g.title })) },
      crumbLd(base, [['픽키맘', '/'], ['주제별 모음', '/topics'], [T.label, `/topics/${key}`]]),
    ] },
  });
}
