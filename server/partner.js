// 협찬·리뷰·제휴 문의: 안내 화면, 문의 접수, 관리 화면 문의함
import { esc, json, fail, readBody, clip, oneLine, nowIso, kstDay, sameOrigin, tooMany, logAction, ipHashOf } from './util.js';
import { page, siteUrl, SITE } from './layout.js';
import { crumbLd, faqLd } from './seo.js';
import { listGuides, photoImg } from './guides.js';
import { TOOL_KEYS } from './tools.js';
import { CATS } from './labels.js';

export const INQ_TYPES = {
  review: ['제품 협찬·리뷰', '제품을 보내 주시면 충분히 써 본 뒤 리뷰로 써요.'],
  experience: ['서비스·체험 리뷰', '숙소, 체험, 앱, 생활 서비스를 직접 이용해 보고 써요.'],
  content: ['콘텐츠 제휴·공동 기획', '체크리스트, 서식, 계산기, 생활정보 글을 함께 만들어요.'],
  ad: ['광고 글', "원고료가 있는 소개 글이에요. 제목 아래에 '광고'로 표시해요."],
  public: ['기관·공공 협업', '지원사업과 제도를 쉬운 말로 알리는 일을 함께해요.'],
  etc: ['그 밖의 제안', '위에 없는 제안도 편하게 적어 주세요.'],
};
export const INQ_CATS = [...Object.values(CATS), '수납·인테리어', '패션·잡화', '공공·제도 안내', '기타'];
export const INQ_OFFERS = ['제품·서비스 제공', '제품 제공 + 원고료', '원고료(광고 글)', '판매 수수료(제휴 링크)', '아직 정하지 않았어요'];
export const INQ_STATUS = { new: '새 문의', reply: '답장함', going: '진행 중', done: '마침', declined: '거절함' };

const PROMISES = [
  ['대가 관계를 글 맨 앞에 밝혀요', "제품을 제공받은 글은 '협찬', 원고료를 받은 글은 '광고'라고 제목 바로 아래에 먼저 적어요. 공정거래위원회의 추천·보증 심사지침을 따라요."],
  ['써 본 것만 써요', '받은 자료를 옮겨 적지 않아요. 직접 써 보거나 이용해 본 뒤에 써요.'],
  ['좋은 점과 아쉬운 점을 함께 써요', '아쉬운 점이 없는 후기는 올리지 않아요. 표현은 다듬되 사실은 빼지 않아요.'],
  ['게시 전에 사실관계만 확인 받아요', '제품명, 가격, 규격 같은 사실은 미리 확인 받고, 판정과 표현은 픽키맘이 정해요.'],
  ['효능과 안전을 단정하지 않아요', "'검증', '인증', '무조건', '완치' 같은 말은 쓰지 않고, 표시와 공식 자료에 있는 내용만 옮겨요."],
  ['정보 글에는 광고를 넣지 않아요', '지원금·생활꿀팁·서식 글과 계산기는 협찬이나 광고 없이 운영해요.'],
];
const DECLINE = [
  '써 보지 않고 쓰는 후기, 정해진 문구를 그대로 싣는 글',
  "대가를 받은 사실을 숨기거나 '내돈내산'처럼 보이게 해 달라는 요청",
  '금융상품 가입 권유, 대출·보험 모집',
  '의약품, 질병 치료 효과를 내세우는 식품·기기',
  '도박, 성인, 불법 소지가 있는 상품과 서비스',
];
const STEPS = [
  ['문의 남기기', '아래 양식에 제안 내용을 적어 주세요.'],
  ['검토와 답장', '픽키맘과 맞는 제안인지 살펴보고 이메일로 답장해요. 맞지 않으면 그대로 말씀드려요.'],
  ['조건 정하기', '제공 방식, 일정, 표시 문구, 확인 받을 사실관계를 글로 정리해요.'],
  ['직접 써 보기', '제품과 서비스를 생활 속에서 써 봐요. 기간은 제품에 따라 함께 정해요.'],
  ['글 올리기', "제목 아래에 '협찬' 또는 '광고' 표시를 붙여 리뷰를 올려요."],
  ['다시 쓰는 후기', '계속 쓰는 제품은 한 달 뒤, 여섯 달 뒤에 달라진 점을 덧붙여요.'],
];
const FAQ = [
  ['비용은 어떻게 되나요?', '제안 내용에 따라 달라요. 제품이나 서비스만 제공받는 협찬 리뷰와 원고료가 있는 광고 글을 나눠서 안내해 드려요. 문의에 희망 조건을 적어 주시면 답장에서 구체적으로 말씀드릴게요.'],
  ['아쉬운 점도 그대로 쓰나요?', '네. 픽키맘의 모든 리뷰에는 아쉬운 점이 들어가요. 협찬이나 광고 글도 같아요. 다만 게시 전에 제품명, 가격, 규격 같은 사실관계는 확인 받아서 틀린 내용이 실리지 않게 해요.'],
  ['글을 올리기 전에 원고를 볼 수 있나요?', '사실관계 확인을 위해 게시 전에 보여 드려요. 판정과 표현을 바꿔 달라는 요청은 받지 않아요.'],
  ['어떤 분야를 다루나요?', `주방, 생활, 육아, 식품, 가전·디지털, 뷰티·위생, 교육·놀이, 여행·체험, 반려동물, 앱·서비스처럼 가정에서 쓰는 제품과 서비스를 다뤄요. 금융상품 가입 권유와 의약품은 다루지 않아요.`],
  ['써 보고 맞지 않으면 어떻게 하나요?', '써 본 뒤 독자에게 소개하기 어렵다고 판단하면 글을 올리지 않고 그 이유를 말씀드려요. 제품을 돌려보내는 방법은 미리 함께 정해요.'],
  ['답장은 언제 받을 수 있나요?', '확인하는 대로 남겨 주신 이메일로 답장해요. 일정이 급하면 문의 내용에 날짜를 적어 주세요.'],
  ['해외 브랜드도 문의할 수 있나요?', '네. 한국어나 영어로 적어 주세요. 한국에서 받을 수 있는 제품과 한국에서 이용할 수 있는 서비스를 다뤄요.'],
  ['기관이나 지자체도 협업할 수 있나요?', '네. 지원사업이나 제도를 주민이 이해하기 쉬운 글, 체크리스트, 서식으로 정리하는 일을 함께할 수 있어요. 공식 자료와 담당 창구를 알려 주시면 확인해서 써요.'],
];

export const INQ_NO = (id) => `PM-${String(id).padStart(5, '0')}`;

export async function partnershipPage(request, env) {
  const base = siteUrl(request);
  const guides = await listGuides(env, { limit: 1000 });
  const n = { benefit: 0, life: 0, form: 0 };
  const files = new Set();
  for (const g of guides) { n[g.kind] += 1; for (const f of g.files) files.add(f.href); }
  const url = new URL(request.url);
  const ref = oneLine(url.searchParams.get('from') || '', 80);
  const opt = (v, sel) => `<option value="${esc(v)}"${sel ? ' selected' : ''}>${esc(v)}</option>`;
  const body = `<div class="wrap">
    <header class="pt-hero">
      <div class="pt-hero-tx">
        <p class="pg-k"><span class="kb kb-tool">협찬 · 리뷰 · 제휴</span></p>
        <h1>써 본 대로 쓰는 리뷰,<br>함께할 브랜드를 찾아요</h1>
        <p>픽키맘은 공식 자료로 확인한 생활정보와 직접 써 본 살림 리뷰를 싣는 곳이에요. 가정에서 쓰는 제품과 서비스의 협찬 리뷰, 콘텐츠 제휴, 기관 협업 제안을 받아요.</p>
        <p class="pt-cta"><a class="btn btn-big" href="#inquiry">문의 남기기</a><a class="btn btn-line" href="#promise">픽키맘의 약속 보기</a></p>
      </div>
      <figure class="pt-hero-ph">${photoImg('02', '', { eager: true, sizes: '(max-width: 860px) 100vw, 420px' })}<figcaption class="ai-cap">AI로 연출한 이미지</figcaption></figure>
    </header>

    <section class="sec">
      <div class="sec-hd"><h2>픽키맘은 이런 곳이에요</h2></div>
      <ul class="pt-facts">
        <li><b>${guides.length}편</b><span>공식 자료로 확인한 정보 글<br>지원금 ${n.benefit} · 생활꿀팁 ${n.life} · 서식 ${n.form}</span></li>
        <li><b>${TOOL_KEYS.length}가지</b><span>우리 집 혜택 찾기와<br>생활비 계산기</span></li>
        <li><b>${files.size}개</b><span>로그인 없이 받는<br>체크리스트·서식 파일</span></li>
        <li><b>4개 언어</b><span>한국어, 영어, 중국어, 일본어<br>리뷰 화면</span></li>
      </ul>
      <p class="sec-sub">읽는 분은 살림과 육아, 집안 행정을 챙기는 가정이에요. 방문 통계가 필요하시면 문의에 적어 주세요. 확인할 수 있는 범위에서 알려 드려요.</p>
    </section>

    <section class="sec">
      <div class="sec-hd"><h2>함께할 수 있는 일</h2></div>
      <div class="pt-cards">${Object.entries(INQ_TYPES).filter(([k]) => k !== 'etc').map(([k, [t, d]]) => `<a class="pt-card" href="#inquiry" data-pick-type="${k}"><b>${esc(t)}</b><span>${esc(d)}</span><em>이 내용으로 문의 →</em></a>`).join('')}</div>
      <h3 class="pt-h3">다루는 분야</h3>
      <p class="chips pt-chips">${Object.values(CATS).map((c) => `<span class="chip">${esc(c)}</span>`).join('')}<span class="chip">수납·인테리어</span><span class="chip">패션·잡화</span><span class="chip">공공·제도 안내</span></p>
    </section>

    <section class="sec">
      <div class="sec-hd"><h2>진행 순서</h2></div>
      <ol class="pt-steps">${STEPS.map(([t, d], i) => `<li><i>${i + 1}</i><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol>
    </section>

    <section class="sec" id="promise">
      <div class="sec-hd"><h2>픽키맘의 약속</h2></div>
      <p class="sec-sub">독자가 믿고 읽을 수 있어야 브랜드에도 도움이 된다고 생각해요. 협찬과 광고 글에도 같은 기준을 지켜요.</p>
      <ul class="pt-prom">${PROMISES.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ul>
      <details class="pt-no"><summary>받지 않는 제안</summary><ul>${DECLINE.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></details>
    </section>

    <section class="sec pt-form-sec" id="inquiry">
      <div class="sec-hd"><h2>문의 남기기</h2></div>
      <p class="sec-sub">별표(*)가 있는 칸만 채워도 돼요. 확인하는 대로 이메일로 답장해요. <span lang="en">Inquiries in English are welcome.</span></p>
      <form class="tool-f pt-form" data-inquiry novalidate>
        <input type="hidden" name="ref" value="${esc(ref)}">
        <p class="hp" aria-hidden="true"><label>이 칸은 비워 두세요<input type="text" name="website" tabindex="-1" autocomplete="off"></label></p>
        <fieldset><legend><b>1</b>어떤 문의인가요 *</legend>
          <div class="tgs">${Object.entries(INQ_TYPES).map(([k, [t]], i) => `<label class="tg"><input type="radio" name="type" value="${k}"${i === 0 ? ' checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>
        </fieldset>
        <fieldset><legend><b>2</b>보내는 분</legend>
          <div class="row2"><label>회사·브랜드 이름 *<input name="company" maxlength="80" autocomplete="organization" required></label>
          <label>담당자 이름 *<input name="name" maxlength="40" autocomplete="name" required></label></div>
          <div class="row2"><label>이메일 *<input type="email" name="email" maxlength="120" autocomplete="email" inputmode="email" required placeholder="답장 받을 주소"></label>
          <label>전화번호 (선택)<input type="tel" name="phone" maxlength="30" autocomplete="tel" inputmode="tel"></label></div>
        </fieldset>
        <fieldset><legend><b>3</b>제안 내용</legend>
          <div class="row2"><label>분야<select name="category"><option value="">고르기</option>${INQ_CATS.map((c) => opt(c)).join('')}</select></label>
          <label>제품·서비스 이름<input name="product" maxlength="100" placeholder="예: ○○ 스테인리스 건조대"></label></div>
          <div class="row2"><label>제품·회사 소개 주소<input type="url" name="url" maxlength="300" inputmode="url" placeholder="https://"></label>
          <label>제공 조건<select name="offer"><option value="">고르기</option>${INQ_OFFERS.map((c) => opt(c)).join('')}</select></label></div>
          <label>희망 일정<input name="timing" maxlength="80" placeholder="예: 1월 둘째 주까지 게시 희망"></label>
          <label class="pt-msg">문의 내용 *<textarea name="message" rows="7" maxlength="3000" required placeholder="제품·서비스 소개, 제안하시는 진행 방식, 궁금한 점을 적어 주세요."></textarea></label>
        </fieldset>
        <div class="pt-agree">
          <label class="ck"><input type="checkbox" name="agree" value="1" required> <b>개인정보 수집·이용에 동의합니다 *</b></label>
          <ul>
            <li>받는 항목: 회사·브랜드 이름, 담당자 이름, 이메일, 전화번호(선택), 문의 내용</li>
            <li>쓰는 목적: 문의 확인과 답장, 진행 협의</li>
            <li>보관 기간: 접수한 날 또는 마지막으로 처리한 날부터 1년 뒤 삭제</li>
            <li>동의하지 않으실 수 있지만, 그 경우 문의를 접수할 수 없어요. <a href="/privacy" target="_blank" rel="noopener">개인정보 처리방침</a></li>
          </ul>
        </div>
        <div class="tool-go"><button type="submit" class="btn btn-big">문의 보내기</button><p class="pt-err" role="alert"></p></div>
      </form>
      <div class="pt-done" hidden tabindex="-1">
        <h3>문의를 잘 받았어요</h3>
        <p>접수 번호는 <b class="pt-no-v"></b>예요. 확인하는 대로 적어 주신 이메일로 답장할게요.</p>
        <p><a class="btn btn-line" href="/review">픽키 리뷰 보러 가기</a> <a class="btn btn-line" href="/">첫 화면으로</a></p>
      </div>
    </section>

    <section class="sec tool-faq">
      <div class="sec-hd"><h2>자주 묻는 질문</h2></div>
      ${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
    </section>
  </div>`;
  return page(request, {
    lang: 'ko', path: '/partnership', alternates: ['ko'], nav: '/partnership', title: '협찬·리뷰·제휴 문의',
    description: '픽키맘에 제품 협찬 리뷰, 서비스·체험 리뷰, 콘텐츠 제휴, 광고, 기관 협업을 제안하는 곳이에요. 진행 순서와 대가 관계 표시 원칙을 확인하고 문의를 남겨 주세요.',
    keywords: '픽키맘 협찬, 픽키맘 제휴 문의, 제품 리뷰 문의, 체험단 문의, 육아용품 협찬, 살림템 리뷰 협찬, 광고 문의, 콘텐츠 제휴',
    image: '/photos/og/02.jpg', body,
    jsonld: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'ContactPage', '@id': `${base}/partnership#page`, url: `${base}/partnership`, name: '픽키맘 협찬·리뷰·제휴 문의', inLanguage: 'ko-KR', about: { '@id': `${base}/#publisher` }, isPartOf: { '@id': `${base}/#website` } },
      { '@type': 'Service', name: '픽키맘 협찬 리뷰·콘텐츠 제휴', provider: { '@id': `${base}/#publisher` }, areaServed: 'KR', serviceType: Object.values(INQ_TYPES).slice(0, 5).map((x) => x[0]), url: `${base}/partnership` },
      crumbLd(base, [['픽키맘', '/'], ['협찬·리뷰·제휴 문의', '/partnership']]),
      faqLd(FAQ.map(([q, a]) => ({ q, a }))),
    ] },
  });
}

// 곳곳에 넣는 문의 안내 띠
export function partnerBand(from = '') {
  return `<aside class="pt-band"><div><b>브랜드·기관 담당자이신가요?</b><span>제품 협찬 리뷰, 콘텐츠 제휴, 기관 협업 제안을 받아요. 써 본 대로 쓰고, 대가 관계는 글 맨 앞에 밝혀요.</span></div><a class="btn" href="/partnership${from ? `?from=${encodeURIComponent(from)}` : ''}">협찬·제휴 문의</a></aside>`;
}

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,80}\.[^\s@]{2,}$/;

export async function submitInquiry(request, env, context) {
  if (!sameOrigin(request)) return fail('다시 시도해 주세요.', 403);
  const b = await readBody(request, 12000);
  if (!b) return fail('내용을 읽지 못했어요. 다시 보내 주세요.');
  // 사람 눈에 안 보이는 칸이 채워졌으면 자동 프로그램으로 보고 조용히 넘겨요.
  if (b.website) return json({ ok: true, no: 'PM-00000' });
  const v = {
    type: INQ_TYPES[b.type] ? b.type : 'etc',
    company: oneLine(b.company, 80).trim(),
    name: oneLine(b.name, 40).trim(),
    email: oneLine(b.email, 120).trim(),
    phone: oneLine(b.phone, 30).replace(/[^\d+\-() ]/g, '').trim(),
    category: INQ_CATS.includes(b.category) ? b.category : '',
    product: oneLine(b.product, 100).trim(),
    url: /^https?:\/\/[^\s"'<>]{4,300}$/i.test(String(b.url || '').trim()) ? String(b.url).trim() : '',
    offer: INQ_OFFERS.includes(b.offer) ? b.offer : '',
    timing: oneLine(b.timing, 80).trim(),
    message: clip(b.message, 3000).trim(),
    ref: oneLine(b.ref, 80).trim(),
  };
  if (!v.company) return fail('회사·브랜드 이름을 적어 주세요.');
  if (!v.name) return fail('담당자 이름을 적어 주세요.');
  if (!EMAIL.test(v.email)) return fail('답장 받을 이메일 주소를 확인해 주세요.');
  if (v.message.length < 10) return fail('문의 내용을 조금 더 적어 주세요.');
  if (!b.agree) return fail('개인정보 수집·이용에 동의해 주세요.');
  const key = await ipHashOf(request);
  if (await tooMany(env.DB, key, 'inquiry', 3, 60)) return fail('잠시 뒤에 다시 보내 주세요. 같은 곳에서 문의가 여러 번 들어왔어요.', 429);
  await logAction(env.DB, key, 'inquiry');
  const now = nowIso();
  const r = await env.DB.prepare(`INSERT INTO inquiries (type, company, name, email, phone, category, product, url, offer, timing, message, ref, status, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?) RETURNING id`)
    .bind(v.type, v.company, v.name, v.email, v.phone, v.category, v.product, v.url, v.offer, v.timing, v.message, v.ref, now, now).first();
  await env.DB.prepare(`INSERT INTO stat (day, kind, k, n) VALUES (?, 'inq', ?, 1) ON CONFLICT (day, kind, k) DO UPDATE SET n = n + 1`).bind(kstDay(), v.type).run().catch(() => null);
  // 알림 주소(NOTIFY_WEBHOOK)를 넣어 두었으면 새 문의가 왔다고만 알려요. 연락처는 보내지 않아요.
  if (env.NOTIFY_WEBHOOK && /^https:\/\//.test(env.NOTIFY_WEBHOOK) && context) {
    const text = `[픽키맘] 새 ${INQ_TYPES[v.type][0]} 문의 ${INQ_NO(r.id)} · ${v.company}${v.product ? ` · ${v.product}` : ''} — 관리 화면 문의함에서 확인하세요. ${siteUrl(request)}/admin/#/inquiries`;
    context.waitUntil(fetch(env.NOTIFY_WEBHOOK, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text, content: text }) }).catch(() => null));
  }
  return json({ ok: true, no: INQ_NO(r.id) });
}

// ───────── 관리 화면 ─────────
export async function inquiryCount(env) {
  const r = await env.DB.prepare(`SELECT COUNT(*) AS n FROM inquiries WHERE status = 'new'`).first();
  return json({ ok: true, n: r ? r.n : 0 });
}

export async function listInquiries(env) {
  // 접수하거나 마지막으로 처리한 지 1년이 지난 문의는 지워요 (개인정보 처리방침).
  await env.DB.prepare('DELETE FROM inquiries WHERE updated_at < ?').bind(new Date(Date.now() - 365 * 86400e3).toISOString()).run();
  const { results } = await env.DB.prepare(`SELECT * FROM inquiries ORDER BY CASE status WHEN 'new' THEN 0 WHEN 'reply' THEN 1 WHEN 'going' THEN 2 ELSE 3 END, id DESC LIMIT 300`).all();
  const from = kstDay(new Date(Date.now() - 29 * 86400e3));
  const pv = await env.DB.prepare(`SELECT COALESCE(SUM(n), 0) AS n FROM stat WHERE kind = 'pv' AND k = '/partnership' AND day >= ?`).bind(from).first();
  const got = await env.DB.prepare('SELECT COUNT(*) AS n FROM inquiries WHERE created_at >= ?').bind(new Date(Date.now() - 30 * 86400e3).toISOString()).first();
  return json({
    ok: true, types: Object.fromEntries(Object.entries(INQ_TYPES).map(([k, x]) => [k, x[0]])), statuses: INQ_STATUS,
    inquiries: results.map((r) => ({ ...r, no: INQ_NO(r.id) })), last30: { pv: pv ? pv.n : 0, inquiries: got ? got.n : 0 },
  });
}

export async function updateInquiry(request, env, id) {
  const b = await readBody(request, 3000);
  if (!b) return fail('내용을 읽지 못했어요.');
  const cur = await env.DB.prepare('SELECT status, memo FROM inquiries WHERE id = ?').bind(id).first();
  if (!cur) return fail('문의를 찾지 못했어요.', 404);
  const status = INQ_STATUS[b.status] ? b.status : cur.status;
  const memo = 'memo' in b ? clip(b.memo, 1000) : cur.memo;
  await env.DB.prepare('UPDATE inquiries SET status = ?, memo = ?, updated_at = ? WHERE id = ?').bind(status, memo, nowIso(), id).run();
  return json({ ok: true });
}

export async function deleteInquiry(env, id) {
  await env.DB.prepare('DELETE FROM inquiries WHERE id = ?').bind(id).run();
  return json({ ok: true });
}

// 검색 등록 확인 값 (관리 화면 → 설정 → 검색 등록)
export function cleanVerify(k, v) {
  let s = String(v || '').trim();
  if (k === 'daum') {
    // robots.txt에 넣는 한 줄: #DaumWebMasterTool:....
    const m = s.match(/#\s*DaumWebMasterTool:[A-Za-z0-9+/=:_\-.]{10,300}/);
    return m ? m[0].replace(/\s+/g, '') : '';
  }
  // <meta ... content="값"> 전체를 붙여 넣어도 값만 골라내요.
  const m = s.match(/content\s*=\s*["']([^"']+)["']/i);
  if (m) s = m[1];
  return /^[A-Za-z0-9_\-]{8,120}$/.test(s) ? s : '';
}
