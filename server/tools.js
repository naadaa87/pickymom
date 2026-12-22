// 계산기와 내 목록 — 한국어 화면에만 있어요. 계산은 모두 방문자 브라우저에서 하고, 입력값을 서버에 보내지 않아요.
import { esc } from './util.js';
import { page, siteUrl } from './layout.js';
import { crumbLd, faqLd } from './seo.js';
import { listGuides, guidePath, photoImg, KINDS } from './guides.js';

export const TOOLS = {
  'benefit-finder': {
    title: '우리 집 혜택 찾기', short: '혜택 찾기', icon: '찾', photo: '46',
    line: '아이 나이와 집 상황을 고르면 확인해 볼 지원금과 서식을 모아 줘요.',
    desc: '아이 나이, 주거, 일, 부모님 돌봄 같은 우리 집 상황을 고르면 픽키맘 정보 글 가운데 확인해 볼 지원금·지원사업과 함께 쓸 서식, 생활꿀팁을 골라 보여 줘요.',
    guides: ['S01', 'S02', 'S03'],
  },
  'median-income': {
    title: '기준중위소득 계산기', short: '중위소득 몇 %', icon: '%', photo: '62',
    line: '가구원 수와 월 소득으로 기준중위소득의 몇 %인지 어림해 봐요.',
    desc: '가구원 수와 한 달 소득을 넣으면 2026년·2027년 기준중위소득 대비 몇 %인지 어림하고, 소득 기준이 있는 지원을 함께 보여 줘요.',
    guides: ['S88', 'S22', 'S29', 'S33'],
  },
  'baby-dates': {
    title: '아기 생일로 보는 신청 날짜', short: '출산 후 날짜', icon: '날', photo: '48',
    line: '출생일을 넣으면 출생신고, 60일, 120일 같은 챙길 날짜를 계산해요.',
    desc: '아기 출생일과 출생 순서를 넣으면 출생신고 기한, 부모급여·아동수당 60일, 배우자 출산휴가 120일, 첫만남이용권 사용기한, 6+6 육아휴직 18개월 같은 날짜를 한 번에 보여 줘요.',
    guides: ['F08', 'S03', 'S85'],
  },
  'fixed-costs': {
    title: '고정비·구독료 계산기', short: '고정비 계산', icon: '원', photo: '85',
    line: '매달·매년 나가는 돈을 넣으면 한 달·일 년 합계를 계산해요.',
    desc: '통신비, 보험료, 구독 서비스처럼 정해진 날 나가는 돈을 주기와 함께 넣으면 한 달 환산액과 일 년 합계를 계산하고 큰 순서로 보여 줘요.',
    guides: ['F02', 'H11', 'F05'],
  },
  'unit-price': {
    title: '단위가격 비교 계산기', short: '단위가격 비교', icon: 'g', photo: '18',
    line: '용량과 개수가 다른 상품을 100g·100ml·1개 값으로 맞춰 비교해요.',
    desc: '가격, 용량, 묶음 개수를 넣으면 100g·100ml·1개당 값으로 바꿔 가장 싼 상품을 알려 줘요. 쿠폰과 배송비를 넣은 실제 결제액으로도 비교할 수 있어요.',
    guides: ['H07', 'F04', 'H25'],
  },
  'payday-budget': {
    title: '월급날 예산 나누기', short: '하루 생활비', icon: '일', photo: '47',
    line: '다음 월급날까지 하루에 쓸 수 있는 돈을 계산해요.',
    desc: '이번 달 들어온 돈에서 고정비와 저축, 이미 쓴 돈을 빼고 다음 월급날까지 남은 날로 나눠 하루·한 주에 쓸 수 있는 생활비를 계산해요.',
    guides: ['F01', 'H11', 'F02'],
  },
};
export const TOOL_KEYS = Object.keys(TOOLS);

// 글 화면에서 '관련 계산기'로 이어 줄 글
export const TOOL_SEO = {
  'benefit-finder': '우리 집 지원금 찾기: 아이 나이·상황별 맞춤 혜택',
  'median-income': '2027년 기준중위소득 계산기(우리 집은 몇 %?)',
  'baby-dates': '출산 후 신청 날짜 계산기(출생신고·60일·120일)',
  'fixed-costs': '고정비·구독료 계산기: 한 달·일 년 합계',
  'unit-price': '단위가격 계산기: 100g·100ml당 가격 비교',
  'payday-budget': '하루 생활비 계산기(다음 월급날까지)',
};
export const TOOL_FOR_GUIDE = {
  S88: 'median-income', S85: 'baby-dates', S86: 'benefit-finder', S29: 'median-income', S22: 'median-income', S33: 'median-income',
  F08: 'baby-dates', S03: 'baby-dates', S04: 'baby-dates', S05: 'baby-dates', S06: 'baby-dates', S10: 'baby-dates', S13: 'baby-dates',
  S15: 'baby-dates', S45: 'baby-dates', S27: 'baby-dates', S19: 'baby-dates', F37: 'baby-dates', S80: 'baby-dates', S49: 'baby-dates',
  F02: 'fixed-costs', F05: 'fixed-costs', H11: 'fixed-costs', H12: 'fixed-costs', H59: 'fixed-costs', H58: 'fixed-costs',
  H07: 'unit-price', F04: 'unit-price', H25: 'unit-price', F03: 'unit-price',
  F01: 'payday-budget', H05: 'payday-budget', F75: 'payday-budget',
  S01: 'benefit-finder', S02: 'benefit-finder', S23: 'benefit-finder', S38: 'benefit-finder',
};

// 2026·2027년 기준중위소득(월, 원). 보건복지부 고시. 1~7인
export const MEDIAN = {
  2026: [2564238, 4199292, 5359036, 6494738, 7556719, 8555952, 9515150],
  2027: [2736042, 4480645, 5718091, 6929885, 8063019, 9129201, 10152665],
};

const TAG_LABELS = {
  preg: '임신 중이거나 준비 중', baby: '0~2세 아이', kid: '3~6세 미취학 아이', elem: '초등학생', teen: '중·고등학생', univ: '대학생',
  rent: '월세·전세로 살아요', move: '이사 예정이거나 막 이사했어요', dual: '맞벌이이거나 직장에 다녀요', jobless: '일을 쉬거나 찾고 있어요',
  multi: '자녀가 둘 이상이에요', single: '한부모·청소년부모 가정', parents: '65세 이상 부모님을 챙겨요', disab: '장애가 있는 가족이 있어요',
  multicul: '다문화가족이에요', lowinc: '소득이 적거나 갑자기 줄었어요', youth: '만 19~39세 청년이 있어요',
};

async function guideIndex(env) {
  const all = await listGuides(env, { limit: 1000 });
  return all.map((g) => ({
    c: g.code, k: g.kind, t: g.title, p: guidePath(g), g: g.tagList, i: Number(g.income) || 0, r: g.region || '', d: g.deadline || '', s: g.sits, ph: g.photo,
  }));
}
const jsonScript = (id, data) => `<script type="application/json" id="${id}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

function shareBar(label = '이 계산기 공유') {
  return `<div class="share" data-share>
    <button type="button" class="sh-b" data-sh="native">${SHARE_SVG}<span>${esc(label)}</span></button>
    <button type="button" class="sh-b" data-sh="copy">${LINK_SVG}<span>링크 복사</span></button>
    <button type="button" class="sh-b" data-sh="sms">${SMS_SVG}<span>문자로 보내기</span></button>
    <button type="button" class="sh-b" data-sh="print">${PRINT_SVG}<span>인쇄·PDF</span></button>
    <p class="sh-msg" role="status"></p>
  </div>`;
}
export const SHARE_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 13v6.5h14V13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export const LINK_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
export const SMS_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
export const PRINT_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
export { shareBar };

const FAQ = {
  'benefit-finder': [
    ['여기 나온 지원을 모두 받을 수 있나요?', '아니에요. 고른 상황과 관련 있는 글을 모아 보여 주는 것이고, 실제로 받을 수 있는지는 소득·재산·거주 기간 같은 조건과 심사로 정해져요. 글마다 적힌 공식 창구에서 확인해 주세요.'],
    ['고른 내용이 어디에 저장되나요?', '서버로 보내지 않아요. 계산은 이 화면 안에서만 하고, \'이 결과 저장\'을 누르면 이 기기 브라우저에만 남아요.'],
    ['우리 지역 지원도 나오나요?', '서울·경기 사업 일부와 지자체마다 다른 사업은 표시를 붙여 보여 줘요. 주소지 지자체의 지원은 정부24 혜택알리미와 복지로 복지멤버십에서 함께 확인해 보세요.'],
  ],
  'median-income': [
    ['월급만 넣으면 정확한가요?', '어림값이에요. 실제 선정에 쓰는 소득인정액은 근로·사업소득에서 정해진 공제를 하고 재산을 소득으로 바꾼 금액을 더해 계산해요. 정확한 판단은 주민센터나 복지로 모의계산으로 확인해 주세요.'],
    ['가구원 수는 어떻게 세나요?', '사업마다 기준이 조금씩 달라요. 보통 같은 주민등록표에 올라 있는 가족을 기준으로 하지만, 따로 사는 배우자나 미혼 자녀를 포함하는 경우도 있어요.'],
    ['2027년 기준은 언제부터 쓰나요?', '2027년 1월부터 적용하는 사업이 많아요. 사업마다 적용 시점이 다를 수 있으니 공고의 기준 연도를 확인해 주세요.'],
  ],
  'baby-dates': [
    ['계산된 날짜가 법정 기한인가요?', '확인용 날짜예요. 출생신고는 \'1개월 이내\', 부모급여와 아동수당은 \'출생일 포함 60일 이내 신청\'처럼 기준이 달라서, 날짜마다 근거 글을 함께 붙였어요. 실제 기한은 주민센터와 담당 기관에서 확인해 주세요.'],
    ['달력에 넣을 수 있나요?', '\'내 달력에 넣기\'를 누르면 날짜 파일(.ics)을 받을 수 있어요. 휴대전화나 구글 캘린더에서 열면 일정으로 들어가요.'],
  ],
  'fixed-costs': [['입력한 내용은 어디에 저장되나요?', '\'이 기기에 저장\'을 누르면 이 브라우저에만 남아요. 서버로 보내지 않아요.']],
  'unit-price': [['단위가 다르면 비교할 수 없나요?', 'g과 kg, ml와 L는 자동으로 맞춰요. g과 ml처럼 단위가 다른 상품은 따로 묶어 보여 줘요.']],
  'payday-budget': [['고정비는 어디까지 넣나요?', '월세·관리비, 통신비, 보험료, 대출 상환, 구독료처럼 금액과 날짜가 정해진 돈을 넣어요. 고정비 계산기에서 합계를 먼저 구해 와도 좋아요.']],
};

const TAG_ORDER_KIDS = ['preg', 'baby', 'kid', 'elem', 'teen', 'univ'];
const TAG_ORDER_HOME = ['rent', 'move', 'dual', 'jobless', 'multi', 'single', 'parents', 'disab', 'multicul', 'lowinc', 'youth'];

function toolBody(key) {
  const sizeOpts = [1, 2, 3, 4, 5, 6, 7].map((n) => `<option value="${n}"${n === 4 ? ' selected' : ''}>${n}명</option>`).join('');
  if (key === 'benefit-finder') {
    const box = (t) => `<label class="tg"><input type="checkbox" name="tag" value="${t}"><span>${esc(TAG_LABELS[t])}</span></label>`;
    return `<form class="tool-f" data-tool="benefit-finder" novalidate>
      <fieldset><legend><b>1</b>우리 집 아이는요 <small>여러 개 골라도 돼요</small></legend><div class="tgs">${TAG_ORDER_KIDS.map(box).join('')}</div></fieldset>
      <fieldset><legend><b>2</b>우리 집 상황은요</legend><div class="tgs">${TAG_ORDER_HOME.map(box).join('')}</div></fieldset>
      <fieldset><legend><b>3</b>사는 곳</legend><div class="tgs tgs-r">
        <label class="tg"><input type="radio" name="region" value="seoul"><span>서울</span></label>
        <label class="tg"><input type="radio" name="region" value="gyeonggi"><span>경기</span></label>
        <label class="tg"><input type="radio" name="region" value="other" checked><span>그 밖의 지역</span></label>
      </div></fieldset>
      <fieldset><legend><b>4</b>소득으로 한 번 더 걸러 보기 <small>선택</small></legend>
        <div class="row2"><label>가구원 수<select name="size">${sizeOpts}</select></label>
        <label>가구 월 소득 (세전, 만 원)<input type="number" name="income" inputmode="numeric" min="0" max="10000" step="1" placeholder="예: 420"></label></div>
        <p class="hint">넣으면 소득 기준이 있는 지원 옆에 우리 집이 기준중위소득의 몇 %쯤인지 보여 줘요. 서버로 보내지 않아요.</p>
      </fieldset>
      <div class="tool-go"><button type="submit" class="btn btn-big">확인해 볼 지원 보기</button><button type="reset" class="btn btn-line">다시 고르기</button></div>
    </form>
    <div class="tool-out" id="out" hidden></div>`;
  }
  if (key === 'median-income') {
    return `<form class="tool-f" data-tool="median-income" novalidate>
      <div class="row2"><label>가구원 수<select name="size">${sizeOpts}</select></label>
      <label>가구 월 소득 (세전, 만 원)<input type="number" name="income" inputmode="numeric" min="0" max="10000" placeholder="예: 420" required></label></div>
      <div class="tool-go"><button type="submit" class="btn btn-big">몇 %인지 보기</button></div>
    </form>
    <div class="tool-out" id="out" hidden></div>
    <section class="sec"><h2 class="h2s">2026·2027년 기준중위소득 (월)</h2>
      <div class="tbl tbl-c3"><table><thead><tr><th scope="col">가구원 수</th><th scope="col">2026년</th><th scope="col">2027년</th></tr></thead>
      <tbody>${MEDIAN[2026].map((v, i) => `<tr><th scope="row">${i + 1}인</th><td data-h="2026년">${v.toLocaleString('ko-KR')}원</td><td data-h="2027년">${MEDIAN[2027][i].toLocaleString('ko-KR')}원</td></tr>`).join('')}</tbody></table></div>
      <p class="hint">보건복지부 고시 금액이에요. 생계급여는 32%, 의료급여 40%, 주거급여 48%, 교육급여 50% 이하가 선정 기준이에요.</p>
    </section>`;
  }
  if (key === 'baby-dates') {
    return `<form class="tool-f" data-tool="baby-dates" novalidate>
      <div class="row2"><label>아기 출생일 (예정일도 돼요)<input type="date" name="birth" required></label>
      <label>몇째 아이인가요<select name="order"><option value="1">첫째</option><option value="2">둘째 이상</option></select></label></div>
      <div class="tool-go"><button type="submit" class="btn btn-big">챙길 날짜 보기</button></div>
    </form>
    <div class="tool-out" id="out" hidden></div>`;
  }
  if (key === 'fixed-costs') {
    return `<form class="tool-f" data-tool="fixed-costs" novalidate>
      <div class="rows" id="rows"></div>
      <div class="tool-go"><button type="button" class="btn btn-line" data-add>＋ 한 줄 더하기</button><button type="button" class="btn btn-line" data-sample>예시로 채우기</button><button type="submit" class="btn btn-big">합계 보기</button></div>
    </form>
    <div class="tool-out" id="out" hidden></div>`;
  }
  if (key === 'unit-price') {
    return `<form class="tool-f" data-tool="unit-price" novalidate>
      <div class="rows" id="rows"></div>
      <div class="tool-go"><button type="button" class="btn btn-line" data-add>＋ 상품 더하기</button><button type="submit" class="btn btn-big">어느 쪽이 싼지 보기</button></div>
    </form>
    <div class="tool-out" id="out" hidden></div>`;
  }
  if (key === 'payday-budget') {
    return `<form class="tool-f" data-tool="payday-budget" novalidate>
      <div class="row2"><label>이번 달 들어온 돈 (만 원)<input type="number" name="income" inputmode="numeric" min="0" placeholder="예: 380" required></label>
      <label>다음 월급날<input type="date" name="payday" required></label></div>
      <div class="row2"><label>고정비 합계 (만 원)<input type="number" name="fixed" inputmode="numeric" min="0" placeholder="예: 160"></label>
      <label>저축·비상금 (만 원)<input type="number" name="save" inputmode="numeric" min="0" placeholder="예: 50"></label></div>
      <div class="row2"><label>월급 뒤 이미 쓴 돈 (만 원)<input type="number" name="spent" inputmode="numeric" min="0" placeholder="예: 40"></label>
      <label>따로 떼어 둘 돈 (경조사·병원 등, 만 원)<input type="number" name="extra" inputmode="numeric" min="0" placeholder="예: 20"></label></div>
      <div class="tool-go"><button type="submit" class="btn btn-big">하루 생활비 보기</button></div>
    </form>
    <div class="tool-out" id="out" hidden></div>`;
  }
  return '';
}

export async function toolsHub(request, env) {
  const base = siteUrl(request);
  const body = `<div class="wrap">
    <header class="pg-hd">
      <p class="pg-k"><span class="kb kb-tool">계산기</span></p>
      <h1>우리 집 상황에 맞춰 계산해 보기</h1>
      <p>받을 수 있는 지원을 고르고, 신청 날짜와 생활비를 어림해 보세요. 넣은 값은 서버로 보내지 않고 이 화면 안에서만 계산해요.</p>
    </header>
    <div class="tools">${TOOL_KEYS.map((k) => toolCard(k)).join('')}</div>
    <p class="note-ai">계산 결과는 확인을 돕는 어림값이에요. 받을 수 있는지와 금액, 기한은 담당 기관에서 최종 확인해 주세요.</p>
  </div>`;
  return page(request, {
    lang: 'ko', path: '/tools', alternates: ['ko'], nav: '/tools', title: '생활 계산기 모음: 중위소득·출산 날짜·생활비',
    description: '우리 집 혜택 찾기, 기준중위소득 계산기, 아기 생일로 보는 신청 날짜, 고정비·단위가격·하루 생활비 계산기를 한곳에 모았어요.',
    image: '/photos/og/46.jpg', body,
    jsonld: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', name: '픽키맘 계산기', url: base + '/tools', inLanguage: 'ko-KR' },
      { '@type': 'ItemList', itemListElement: TOOL_KEYS.map((k, i) => ({ '@type': 'ListItem', position: i + 1, url: `${base}/tools/${k}`, name: TOOLS[k].title })) },
      crumbLd(base, [['픽키맘', '/'], ['계산기', '/tools']]),
    ] },
  });
}

export function toolCard(k, { small = false } = {}) {
  const T = TOOLS[k];
  return `<a class="tool-c${small ? ' tool-c-s' : ''}" href="/tools/${k}"><span class="tool-ic" aria-hidden="true">${esc(T.icon)}</span><span class="tool-tx"><b>${esc(T.title)}</b><span>${esc(T.line)}</span></span><span class="arr" aria-hidden="true">→</span></a>`;
}

export async function toolPage(request, env, key) {
  const T = TOOLS[key];
  if (!T) return null;
  const base = siteUrl(request);
  const needsIndex = key === 'benefit-finder' || key === 'median-income';
  const index = needsIndex ? await guideIndex(env) : null;
  const rel = await listGuides(env, { codes: T.guides });
  rel.sort((a, b) => T.guides.indexOf(a.code) - T.guides.indexOf(b.code));
  const faq = FAQ[key] || [];
  const body = `<div class="wrap wrap-r">
    <nav class="crumbs" aria-label="위치"><a href="/">픽키맘</a><span aria-hidden="true">›</span><a href="/tools">계산기</a></nav>
    <article class="tool-pg" data-key="${key}">
      <header class="g-hd">
        <p class="g-tags"><span class="kb kb-tool">계산기</span></p>
        <h1 class="post-title">${esc(T.title)}</h1>
        <p class="g-lead">${esc(T.desc)}</p>
        <p class="tool-safe">${LOCK_SVG}넣은 값은 서버로 보내지 않고 이 화면 안에서만 계산해요.</p>
      </header>
      ${toolBody(key)}
      ${shareBar('결과 공유')}
      ${faq.length ? `<section class="sec tool-faq"><h2 class="h2s">자주 묻는 질문</h2>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>` : ''}
      <aside class="g-note"><p><b>계산 결과는 어림값이에요.</b> 픽키맘은 공식 기관이 아니며, 받을 수 있는지와 금액·기한은 담당 기관의 원문과 창구에서 최종 확인해 주세요.</p></aside>
    </article>
    ${rel.length ? `<section class="sec rel"><div class="sec-hd"><h2>함께 보면 좋은 글</h2></div><div class="ggrid">${rel.map((g) => relCard(g)).join('')}</div></section>` : ''}
    <section class="sec"><div class="sec-hd"><h2>다른 계산기</h2><a href="/tools">모두 보기<span class="arr" aria-hidden="true">→</span></a></div>
      <div class="tools tools-s">${TOOL_KEYS.filter((k) => k !== key).slice(0, 4).map((k) => toolCard(k, { small: true })).join('')}</div></section>
    ${index ? jsonScript('guide-index', index) : ''}
    ${key === 'median-income' || key === 'benefit-finder' ? jsonScript('median', MEDIAN) : ''}
    ${key === 'benefit-finder' ? jsonScript('tag-labels', TAG_LABELS) : ''}
  </div>
  <script src="/assets/tools.js?v=20261215" defer></script>`;
  const graph = [
    { '@type': 'WebApplication', name: T.title, url: `${base}/tools/${key}`, description: T.desc, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: 'ko-KR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' } },
    crumbLd(base, [['픽키맘', '/'], ['계산기', '/tools'], [T.title, `/tools/${key}`]]),
  ];
  const f = faqLd(faq.map(([q, a]) => ({ q, a })));
  if (f) graph.push(f);
  return page(request, {
    lang: 'ko', path: `/tools/${key}`, alternates: ['ko'], nav: '/tools', title: TOOL_SEO[key] || T.title, ogTitle: T.title, description: T.desc,
    image: `/photos/og/${T.photo}.jpg`, body, jsonld: { '@context': 'https://schema.org', '@graph': graph },
  });
}

const LOCK_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

function relCard(g) {
  return `<article class="gc gc-c"><a href="${esc(guidePath(g))}"><div class="gc-ph">${photoImg(g.photo, '', { sizes: '(max-width: 700px) 50vw, 33vw' })}</div><div class="gc-tx"><div class="gc-k"><span class="kb kb-${g.kind}">${esc(KINDS[g.kind].label)}</span></div><h3>${esc(g.title)}</h3></div></a></article>`;
}

// ───────── 내 목록: 저장한 글, 최근 본 글, 저장한 계산 결과 (이 기기에만) ─────────
export async function myPage(request, env) {
  const index = await guideIndex(env);
  const body = `<div class="wrap wrap-r">
    <header class="pg-hd">
      <p class="pg-k"><span class="kb kb-tool">내 목록</span></p>
      <h1>저장한 글과 최근 본 글</h1>
      <p>로그인 없이 이 기기 브라우저에만 저장돼요. 다른 기기에서 보려면 아래 '목록 링크 만들기'로 링크를 만들어 보내 주세요.</p>
    </header>
    <div id="my" class="my">
      <section class="sec"><div class="sec-hd"><h2>저장한 글</h2><span class="muted" data-count="saved"></span></div><div class="my-list" data-list="saved"></div></section>
      <section class="sec"><div class="sec-hd"><h2>저장한 계산 결과</h2></div><div class="my-list" data-list="results"></div></section>
      <section class="sec"><div class="sec-hd"><h2>최근 본 글</h2><button type="button" class="linkbtn" data-clear="recent">지우기</button></div><div class="my-list" data-list="recent"></div></section>
      <div class="my-acts">
        <button type="button" class="btn btn-line" data-my="link">목록 링크 만들기</button>
        <button type="button" class="btn btn-line" data-my="print">인쇄·PDF</button>
        <p class="sh-msg" role="status"></p>
      </div>
    </div>
    ${jsonScript('guide-index', index)}
  </div>
  <script src="/assets/tools.js?v=20261215" defer></script>`;
  return page(request, {
    lang: 'ko', path: '/my', alternates: ['ko'], noindex: true, nav: '/my', title: '내 목록',
    description: '저장한 글과 최근 본 글, 저장한 계산 결과를 모아 봐요.', body,
  });
}
