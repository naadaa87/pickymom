// 픽키몰 첫 진열 (쿠팡 파트너스 링크)
// 2026-12-17 쿠팡 파트너스 상품 검색에서 품목마다 같은 물건인지 확인하고, 후기가 많은 상품을 예시로 골랐어요.
// link: 예시 상품 링크, slink: 같은 검색어의 쿠팡 검색 결과 링크(다른 상품 비교용). 둘 다 파트너스 링크예요.
// 관리 화면에서 고친 품목은 판이 올라도 덮어쓰지 않아요.
export const MALL_SEED_VER = '1';
export const MALL_PICKED = '2026-12-17';
export const SHELVES = [
 {
  "key": "winter",
  "label": "겨울 집 점검·안전",
  "line": "외풍, 결로, 동파, 정전에 미리 챙길 것",
  "intro": "외풍이 드는 자리, 창에 맺히는 물, 한파 전 계량기, 정전과 화재처럼 겨울 집에서 생기는 일에 맞춰 골랐어요. 먼저 관련 꿀팁으로 원인을 확인하고, 필요한 것만 사세요.",
  "sit": "home"
 },
 {
  "key": "birth",
  "label": "출산·신생아 준비",
  "line": "처음 몇 달 손이 자주 가는 물건",
  "intro": "아기를 맞고 처음 몇 달 동안 매일 손이 가는 물건이에요. 지원금으로 받는 바우처로 살 수 있는지, 이미 선물로 받은 게 있는지 먼저 확인해 보세요.",
  "sit": "birth"
 },
 {
  "key": "school",
  "label": "입학·학교 준비",
  "line": "안내장을 받은 뒤 사도 늦지 않은 것",
  "intro": "학교마다 정해진 준비물이 달라요. 안내장을 받기 전에는 집에 있는 물건부터 써 보고, 꼭 필요한 것만 사세요.",
  "sit": "school"
 },
 {
  "key": "kitchen",
  "label": "주방·식재료 보관",
  "line": "냉동실 정리와 도마·행주 구분",
  "intro": "냉동실을 한눈에 보이게 하고, 날재료와 바로 먹는 음식을 나눠 쓰는 데 필요한 물건이에요.",
  "sit": "money"
 },
 {
  "key": "laundry",
  "label": "빨래·옷 관리",
  "line": "쉰내, 세탁 표시, 철 지난 이불 보관",
  "intro": "빨래 냄새와 옷 보관에서 자주 생기는 문제에 맞췄어요. 세제나 표백제는 옷 안쪽 세탁 표시와 제품 안내를 먼저 보세요.",
  "sit": "home"
 },
 {
  "key": "clean",
  "label": "청소·욕실",
  "line": "욕실을 세 구역으로 나눠 닦을 때",
  "intro": "욕실을 거울·세면대·바닥 순서로 나눠 닦을 때 쓰는 도구예요. 세정제는 한 번에 한 가지만 쓰고 섞지 마세요.",
  "sit": "home"
 },
 {
  "key": "storage",
  "label": "정리·수납",
  "line": "사기 전에 재고, 아이가 직접 넣고 빼게",
  "intro": "수납함은 사기 전에 가장 좁은 곳부터 재는 게 먼저예요. 겉치수와 안치수를 나눠 보세요.",
  "sit": "home"
 },
 {
  "key": "outing",
  "label": "아이와 외출·여행",
  "line": "유모차 외출, 첫 자전거, 가족 여행 짐",
  "intro": "아이와 나갈 때, 가족 여행을 갈 때, 반려견과 대중교통을 탈 때 챙길 물건이에요.",
  "sit": "trip"
 },
 {
  "key": "parents",
  "label": "부모님 댁 안전",
  "line": "욕실과 밤길 낙상 줄이기",
  "intro": "부모님 댁에서 자주 다니는 길, 특히 욕실과 밤에 화장실 가는 길에 맞춰 골랐어요.",
  "sit": "care"
 }
];
export const MALL_SEED = [
 {
  "code": "W1",
  "shelf": "winter",
  "name": "문풍지",
  "line": "바람이 드는 곳을 먼저 찾은 뒤, 그 자리만 막아 보세요.",
  "checks": [
   "창틀·문틈 모양에 맞는 형태인지",
   "여닫을 때 걸리지 않는 두께인지",
   "전셋집이라면 떼어 낼 때 자국이 남는지"
  ],
  "guides": [
   "H02"
  ],
  "kw": "문풍지",
  "link": "https://link.coupang.com/a/jydg565cjs",
  "slink": "https://link.coupang.com/a/jydilapqiO",
  "ptitle": "생활더하기 5중날 투명문풍지 1+1 세트, 2세트",
  "pimg": "https://thumbnail4.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/da20/9cfeb8b0bdde870b3134d51e415ea851b329bd6067c363f1cb5755ecd168.png",
  "sort": 10
 },
 {
  "code": "W2",
  "shelf": "winter",
  "name": "단열 뽁뽁이",
  "line": "유리 앞이 차갑게 느껴질 때 붙여 보는 단열 시트예요.",
  "checks": [
   "물로 붙이는지, 접착식인지",
   "창 크기에 맞는 폭과 길이",
   "창틀 배수구와 환기구는 막지 않기"
  ],
  "guides": [
   "H02",
   "H03"
  ],
  "kw": "창문 단열 뽁뽁이",
  "link": "https://link.coupang.com/a/jydkECGJAO",
  "slink": "https://link.coupang.com/a/jydk1H7AXI",
  "ptitle": "탐사 국내생산 3중 단열뽁뽁이 에어캡 무지, 1개",
  "pimg": "https://thumbnail1.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/340798285937505-4c663821-8554-4ba9-ae32-54b4f581c502.jpg",
  "sort": 20
 },
 {
  "code": "W3",
  "shelf": "winter",
  "name": "온습도계",
  "line": "결로가 반복된다면 방마다 온도와 습도를 며칠 적어 보세요.",
  "checks": [
   "숫자가 멀리서도 보이는 크기인지",
   "건전지 종류",
   "방마다 둘지, 한 곳에 둘지"
  ],
  "guides": [
   "H03"
  ],
  "kw": "디지털 온습도계",
  "link": "https://link.coupang.com/a/jydluqD62S",
  "slink": "https://link.coupang.com/a/jydlRWvU6e",
  "ptitle": "카스 디지털 온습도계 T023, 화이트, 1개",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/38697928953915-170521ca-6275-4f9b-8b9b-45f905e96395.jpg",
  "sort": 30
 },
 {
  "code": "W4",
  "shelf": "winter",
  "name": "수도계량기 보온 커버",
  "line": "복도식 아파트라면 한파 전에 계량기함 보온 상태를 살펴보세요.",
  "checks": [
   "계량기함 크기에 맞는지",
   "검침과 점검을 가리지 않는지",
   "공용 설비는 관리사무소에 먼저 물어보기"
  ],
  "guides": [
   "H50"
  ],
  "kw": "수도계량기 보온재",
  "link": "https://link.coupang.com/a/jydqHKvy8I",
  "slink": "https://link.coupang.com/a/jydnztgveu",
  "ptitle": "싱글레이드 동파 방지 수도 계량기 보온 커버, 1개",
  "pimg": "https://thumbnail5.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/cf94/523fddc8b802c2ea7382563b7cb149121fe731ab2afd98d5834c0a08aec6.jpg",
  "sort": 40
 },
 {
  "code": "W5",
  "shelf": "winter",
  "name": "가정용 소화기",
  "line": "주방에서 가깝고 꺼내기 쉬운 곳에 두는 소화기예요.",
  "checks": [
   "소방 형식승인 표시가 있는지",
   "압력 게이지가 정상 범위인지",
   "둘 자리와 쓰는 법을 가족이 함께 확인"
  ],
  "guides": [
   "H53"
  ],
  "kw": "가정용 소화기",
  "link": "https://link.coupang.com/a/jydn2mZ0iy",
  "slink": "https://link.coupang.com/a/jydopLTiyi",
  "ptitle": "단골소방 한국소방 ABC 분말소화기 3.3kg, 1개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/f8eb/f7271101bd9c5eecaecb9f756f96d996f835d1d3a62556ba459f28359a22.png",
  "sort": 50
 },
 {
  "code": "W6",
  "shelf": "winter",
  "name": "LED 랜턴",
  "line": "정전 때 휴대전화 손전등 대신 쓸 불빛을 하나 정해 두세요.",
  "checks": [
   "충전식인지, 건전지식인지",
   "세워 두거나 걸 수 있는지",
   "둔 곳을 가족이 모두 아는지"
  ],
  "guides": [
   "H57"
  ],
  "kw": "LED 랜턴",
  "link": "https://link.coupang.com/a/jydoS1t8ua",
  "slink": "https://link.coupang.com/a/jydpgwydSS",
  "ptitle": "브리사 LED 후레쉬 고휘도 1300루멘 랜턴+하드케이스, 1개",
  "pimg": "https://thumbnail4.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/da14/95e2eee6433815a5541958e4cbc984c32a98c837a6842f6890ecd3b191d4.jpg",
  "sort": 60
 },
 {
  "code": "W7",
  "shelf": "winter",
  "name": "개별 스위치 멀티탭",
  "line": "쓰지 않는 기기를 스위치로 끄기 쉬워요. 전열기는 한 멀티탭에 여러 개 꽂지 마세요.",
  "checks": [
   "허용 전력(W)과 KC 표시",
   "과부하 차단 기능이 있는지",
   "전기장판·히터는 한 멀티탭에 함께 꽂지 않기"
  ],
  "guides": [
   "H52"
  ],
  "kw": "개별 스위치 멀티탭",
  "link": "https://link.coupang.com/a/jydracAUDY",
  "slink": "https://link.coupang.com/a/jydryaCEto",
  "ptitle": "써지오 개별 멀티탭 3구 + 안전커버, 1.5m, 1개",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/286d/effe8d1d558ac7664628020329c5a1dc352cae47c5cc4414c212d2c978ad.jpg",
  "sort": 70
 },
 {
  "code": "W8",
  "shelf": "winter",
  "name": "건전지 보관함",
  "line": "새 건전지와 다 쓴 건전지를 나눠 두고, 단자가 서로 닿지 않게 보관해요.",
  "checks": [
   "AA·AAA 칸 구성",
   "뚜껑이 있는지",
   "다 쓴 건전지는 전용 수거함으로"
  ],
  "guides": [
   "H49"
  ],
  "kw": "건전지 보관함",
  "link": "https://link.coupang.com/a/jydr0UpQFU",
  "slink": "https://link.coupang.com/a/jydsooz3WS",
  "ptitle": "커버 있는 건전지 보관함 + 테스트기, 1세트",
  "pimg": "https://thumbnail5.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2021/03/11/10/3/027d151d-25ed-45b1-8740-c3607b6b86fc.jpg",
  "sort": 80
 },
 {
  "code": "B1",
  "shelf": "birth",
  "name": "신생아 손톱가위",
  "line": "아기 손톱은 얇고 빨리 자라서 날 끝이 둥근 전용 가위를 따로 두면 편해요.",
  "checks": [
   "날 끝이 둥글게 마감됐는지",
   "손잡이가 미끄럽지 않은지",
   "보관 뚜껑이나 케이스가 있는지"
  ],
  "guides": [
   "F08"
  ],
  "kw": "신생아 손톱가위",
  "link": "https://link.coupang.com/a/jydtLzntO8",
  "slink": "https://link.coupang.com/a/jydt87KBjw",
  "ptitle": "더블하트 신생아용 손톱가위, 1개",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/e3ee/019d3636b7e3166541a47111603449ef3dca63dfff702657b6e440dccf3d.jpg",
  "sort": 90
 },
 {
  "code": "B2",
  "shelf": "birth",
  "name": "유아 세탁세제",
  "line": "아기 옷을 따로 빨 때 쓰는 세제예요. 많이 넣는다고 더 깨끗해지지 않아요.",
  "checks": [
   "우리 집 세탁기(드럼·일반)에 쓸 수 있는지",
   "포장에 적힌 사용량과 헹굼 안내",
   "향이 있는지, 무향인지"
  ],
  "guides": [
   "F08",
   "H16"
  ],
  "kw": "유아 세탁세제",
  "link": "https://link.coupang.com/a/jyduCgHnsy",
  "slink": "https://link.coupang.com/a/jyduZDi8Q0",
  "ptitle": "비앤비 유아 섬유 세제 알러젠프리향 캡리필형, 1.5L, 1개",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2024/12/16/11/2/6e9e0c98-7124-4f53-84e9-973f16573c63.png",
  "sort": 100
 },
 {
  "code": "B3",
  "shelf": "birth",
  "name": "젖병 건조대",
  "line": "씻은 젖병과 꼭지를 세워 말려 두는 자리예요.",
  "checks": [
   "물받이를 떼어 씻을 수 있는지",
   "놓을 자리의 폭과 깊이(먼저 재 보기)",
   "젖병 개수에 맞는 칸 수"
  ],
  "guides": [
   "F08"
  ],
  "kw": "젖병 건조대",
  "link": "https://link.coupang.com/a/jydvsFg0GW",
  "slink": "https://link.coupang.com/a/jydvP7aqVo",
  "ptitle": "마더케이 젖병 건조대, 단품, 크림",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/377360215634252-c4b5a9ce-04be-4137-9906-2f8bd3f027cc.jpg",
  "sort": 110
 },
 {
  "code": "B4",
  "shelf": "birth",
  "name": "신생아 속싸개",
  "line": "아기를 감싸 재울 때 쓰는 천이에요. 여러 장을 번갈아 빨아 쓰게 돼요.",
  "checks": [
   "옷 안쪽 세탁 표시",
   "계절에 맞는 소재와 크기",
   "여밈 방식(지퍼·벨크로·묶음)"
  ],
  "guides": [
   "H17",
   "F08"
  ],
  "kw": "신생아 속싸개",
  "link": "https://link.coupang.com/a/jydxyrf8Xk",
  "slink": "https://link.coupang.com/a/jydxWdShGu",
  "ptitle": "오우아스튜디오 신생아 속싸개 모로반사방지 사계절 나비잠 아기 스와들",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/c49b/ffb4fd2f8d597c6af6224c7cb3bcbb87aa1932bb5131603d48a5d5da004d.png",
  "sort": 120
 },
 {
  "code": "B5",
  "shelf": "birth",
  "name": "수유쿠션",
  "line": "수유할 때 아기 높이를 맞춰 팔과 허리 부담을 덜어 줘요.",
  "checks": [
   "커버를 벗겨 빨 수 있는지",
   "앉는 자세에 맞는 높이와 모양(C자·D자)",
   "쓰지 않을 때 둘 자리"
  ],
  "guides": [
   "F08"
  ],
  "kw": "수유쿠션",
  "link": "https://link.coupang.com/a/jydyoGiSdw",
  "slink": "https://link.coupang.com/a/jydyMaYDQW",
  "ptitle": "알짜맘 D형 수유쿠션 / 모유수유/분유수유/ 짱구베개 / 양면사용, D자형-부비",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5264/4ed6c8040df7c70faf2a2bb68ed56d0dc7714d58a032b731217455182428.jpg",
  "sort": 130
 },
 {
  "code": "B6",
  "shelf": "birth",
  "name": "아기 물티슈",
  "line": "자주 사는 소모품이라 한 장당 가격으로 비교해 보면 차이가 보여요.",
  "checks": [
   "캡형인지, 리필형인지",
   "전성분 표시",
   "한 장(또는 100g)당 가격"
  ],
  "guides": [
   "H07"
  ],
  "kw": "아기 물티슈",
  "link": "https://link.coupang.com/a/jydzfdCqAe",
  "slink": "https://link.coupang.com/a/jydzCHCva8",
  "ptitle": "코멧 오리지널 유아용 아기물티슈 캡형, 50g, 100매, 10개",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/44344613265746-312dd5ae-8844-4536-80c8-4110a24dd8c8.jpg",
  "sort": 140
 },
 {
  "code": "B7",
  "shelf": "birth",
  "name": "아기 욕조",
  "line": "목을 가누기 전 아기를 씻길 때 쓰는 욕조예요.",
  "checks": [
   "바닥 미끄럼 방지",
   "물 빼는 마개 위치",
   "쓰고 난 뒤 세워 말릴 자리"
  ],
  "guides": [
   "F08"
  ],
  "kw": "신생아 욕조",
  "link": "https://link.coupang.com/a/jydz6kqNSC",
  "slink": "https://link.coupang.com/a/jydAsR5oLQ",
  "ptitle": "센스2030 베이비 다용도 욕조, 아이보리, 1개",
  "pimg": "https://thumbnail12.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/340299011759912-5cc19ce3-b534-4f05-8ca9-9494db633e24.jpg",
  "sort": 150
 },
 {
  "code": "E1",
  "shelf": "school",
  "name": "방수 네임스티커",
  "line": "학용품과 물통에 이름을 붙일 때 써요.",
  "checks": [
   "학교에 꼭 필요한 정보(이름)만 넣기",
   "물건 안쪽에 붙일 수 있는 크기",
   "물·식기세척에 견딘다는 표시"
  ],
  "guides": [
   "H36"
  ],
  "kw": "방수 네임스티커",
  "link": "https://link.coupang.com/a/jydCdMHdE4",
  "slink": "https://link.coupang.com/a/jydCD4GFaK",
  "ptitle": "미르네임 방수네임스티커, 1세트, 화이트 심플 소형",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5b92/6bc01f8154843be03ada988067eb32d185a51c9ce80c78d985b81756d3ba.jpg",
  "sort": 160
 },
 {
  "code": "E2",
  "shelf": "school",
  "name": "보냉 도시락 가방",
  "line": "현장학습이나 방과후 간식을 시원하게 들고 갈 때 써요.",
  "checks": [
   "도시락 통과 아이스팩이 함께 들어가는 크기",
   "안쪽을 닦기 쉬운 소재",
   "아이가 혼자 여닫을 수 있는 지퍼"
  ],
  "guides": [
   "H42"
  ],
  "kw": "보냉 도시락 가방",
  "link": "https://link.coupang.com/a/jydC6ToALc",
  "slink": "https://link.coupang.com/a/jydDuyI3AO",
  "ptitle": "코어무역 휴대용 도시락 보온보냉 가방, 네이비, 4개",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/5f9e88e2-7a02-44ef-a25b-aebe53db70a312280988438835449015.png",
  "sort": 170
 },
 {
  "code": "E3",
  "shelf": "school",
  "name": "도시락 아이스팩",
  "line": "보냉 가방에 같이 넣어 도시락을 차갑게 유지해요.",
  "checks": [
   "도시락 가방에 들어가는 크기",
   "겉면이 새지 않는지",
   "다시 얼려 쓸 수 있는지"
  ],
  "guides": [
   "H42"
  ],
  "kw": "도시락 아이스팩",
  "link": "https://link.coupang.com/a/jydDYDl22C",
  "slink": "https://link.coupang.com/a/jydEkOkY68",
  "ptitle": "우림 프리미엄 젤 아이스팩 소형 12 x 17 cm, 20개",
  "pimg": "https://t2c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/d628bfde-e660-4c83-870f-8f7b9d19800a3579625942308420344.png",
  "sort": 180
 },
 {
  "code": "E4",
  "shelf": "school",
  "name": "실내화 가방",
  "line": "실내화나 체육복을 따로 담는 가방이에요.",
  "checks": [
   "학교 안내장에 정해진 규격이 있는지 먼저",
   "이름 쓸 자리",
   "물빨래가 되는지"
  ],
  "guides": [
   "H36",
   "H09"
  ],
  "kw": "실내화 가방",
  "link": "https://link.coupang.com/a/jydENWA6x2",
  "slink": "https://link.coupang.com/a/jydFbFbrps",
  "ptitle": "니드잇 신발 주머니 파우치 실내화 가방 2종 세트",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/d7e2/a1fa76ad2699984a40c275ce9eccc6abb4858c5a922a18d4d4338d0af46e.jpg",
  "sort": 190
 },
 {
  "code": "E5",
  "shelf": "school",
  "name": "가방 걸이 후크",
  "line": "현관이나 방에 아이 가방 자리를 정해 줄 때 써요.",
  "checks": [
   "아이 손이 닿는 높이에 달 수 있는지",
   "견디는 무게 표시",
   "전셋집이라면 벽에 자국이 남는지"
  ],
  "guides": [
   "H09"
  ],
  "kw": "현관 가방걸이 후크",
  "link": "https://link.coupang.com/a/jydGXsjpJs",
  "slink": "https://link.coupang.com/a/jydHlu6GSi",
  "ptitle": "코멧 홈 강력 벽걸이 후크, 5개",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/210403621084322-2025918e-4b82-440e-866a-e2e61b3b698e.jpg",
  "sort": 200
 },
 {
  "code": "E6",
  "shelf": "school",
  "name": "클리어 파일",
  "line": "가정통신문과 안내장을 날짜순으로 모아 두는 파일이에요.",
  "checks": [
   "A4가 접히지 않고 들어가는지",
   "속지 장수",
   "아이별·용도별로 색을 나눌지"
  ],
  "guides": [
   "H78",
   "H36"
  ],
  "kw": "A4 클리어파일",
  "link": "https://link.coupang.com/a/jydHOo4m1A",
  "slink": "https://link.coupang.com/a/jydIcyhVnw",
  "ptitle": "희망사무포인트 리클 클리어 파일 40매, 하늘, 4개",
  "pimg": "https://thumbnail1.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/948678368225758-5caba00e-0c19-4be2-a665-fbd75de2bca5.jpg",
  "sort": 210
 },
 {
  "code": "E7",
  "shelf": "school",
  "name": "공부·생활 타이머",
  "line": "방학 일과표대로 시간을 나눌 때 눈에 보이는 타이머가 도움이 돼요.",
  "checks": [
   "소리 크기 조절이나 무음 기능",
   "아이가 혼자 맞출 수 있는 버튼",
   "건전지 종류"
  ],
  "guides": [
   "H10"
  ],
  "kw": "아이 시각 타이머",
  "link": "https://link.coupang.com/a/jydIEOeabI",
  "slink": "https://link.coupang.com/a/jydI2fWt4v",
  "ptitle": "타이머쌤 듀얼 스톱워치 무소음 공부 타이머, 화이트계열, 1개",
  "pimg": "https://thumbnail9.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/11e5/5199d09a587ec60321da90be755ab2c395a9e263b5c022419904efc065a7.jpg",
  "sort": 220
 },
 {
  "code": "K1",
  "shelf": "kitchen",
  "name": "밥·반찬 소분 용기",
  "line": "밥과 반찬을 한 번 먹을 만큼 나눠 얼려 둘 때 써요.",
  "checks": [
   "냉동·전자레인지 사용 가능 표시",
   "뚜껑까지 전자레인지에 넣어도 되는지",
   "냉동실 칸에 맞는 크기"
  ],
  "guides": [
   "H04"
  ],
  "kw": "냉동 밥 소분용기",
  "link": "https://link.coupang.com/a/jydJuOr6MS",
  "slink": "https://link.coupang.com/a/jydJSjfadE",
  "ptitle": "코멧 키친 전자레인지용 보관용기 450ml, 1세트, 그레이6개+화이트6개",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/2c38/5633f8e553dfd9b6dfe1b13b735581b8c85388ccb44f75c94ff9a88c4b8e.jpg",
  "sort": 230
 },
 {
  "code": "K2",
  "shelf": "kitchen",
  "name": "냉동 지퍼백",
  "line": "고기와 채소를 납작하게 나눠 얼리면 찾기도, 녹이기도 쉬워요.",
  "checks": [
   "냉동용 표시가 있는지",
   "지퍼가 이중인지",
   "이름과 날짜를 쓸 칸"
  ],
  "guides": [
   "H04"
  ],
  "kw": "냉동 지퍼백",
  "link": "https://link.coupang.com/a/jydLZXxefc",
  "slink": "https://link.coupang.com/a/jydMnnhjS8",
  "ptitle": "EZn이지엔 스탠다드 더블지퍼백 냉장 냉동 겸용, 중형플러스, 90개입, 1개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1139152107509887-802cb25f-3ab2-4b03-81fa-b9c14fa907c8.jpg",
  "sort": 240
 },
 {
  "code": "K3",
  "shelf": "kitchen",
  "name": "냉장고 라벨",
  "line": "이름, 냉동한 날, 분량을 적어 붙여요.",
  "checks": [
   "물에 젖어도 글씨가 남는지",
   "떼어 낼 때 자국",
   "펜으로 쓰기 쉬운 면"
  ],
  "guides": [
   "H04",
   "H08"
  ],
  "kw": "냉동실 라벨 스티커",
  "link": "https://link.coupang.com/a/jydMP39cs0",
  "slink": "https://link.coupang.com/a/jydNdJRLc4",
  "ptitle": "쁘띠팬시 냉장고 라벨 20-B213, 7개입, 4개",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/rs_quotation_api/j72cmwms/de6a679346e64cd8945135e9f4fcb3f1.jpg",
  "sort": 250
 },
 {
  "code": "K4",
  "shelf": "kitchen",
  "name": "색깔 도마 세트",
  "line": "날고기·생선용과 바로 먹는 음식용을 나눠 쓰기 쉬워요.",
  "checks": [
   "색이나 표시로 용도를 구분할 수 있는지",
   "식기세척기에 넣어도 되는지",
   "세워 말릴 거치대"
  ],
  "guides": [
   "H46",
   "H45"
  ],
  "kw": "색깔 도마 세트",
  "link": "https://link.coupang.com/a/jydQFzMhwq",
  "slink": "https://link.coupang.com/a/jydN4bGrka",
  "ptitle": "조셉조셉 인덱스 뉴 케이스 그라파이트 양면 도마 세트, 도마 4종 + 케이스",
  "pimg": "https://thumbnail1.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2022/05/17/9/8/59545383-d68a-4ff5-b331-c454791a8317.jpg",
  "sort": 260
 },
 {
  "code": "K5",
  "shelf": "kitchen",
  "name": "면 행주",
  "line": "조리대용과 그릇 물기용을 나눠 쓰려면 넉넉히 있어야 해요.",
  "checks": [
   "삶거나 세탁기에 넣을 수 있는지",
   "크기와 두께",
   "용도별로 색을 나눌지"
  ],
  "guides": [
   "H46"
  ],
  "kw": "면 행주",
  "link": "https://link.coupang.com/a/jydOxkOjOS",
  "slink": "https://link.coupang.com/a/jydOUPPkt2",
  "ptitle": "송월타월 주방 면 수입행주30 30 x 46 cm, 10개",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2020/05/13/14/5/2ab35119-4d50-4945-b777-72f7f11199a6.jpg",
  "sort": 270
 },
 {
  "code": "K6",
  "shelf": "kitchen",
  "name": "냉장고 정리함",
  "line": "자주 꺼내는 것과 먼저 먹을 것을 칸별로 모아 둬요.",
  "checks": [
   "냉장고 칸의 안쪽 폭과 깊이(먼저 재기)",
   "통째로 꺼낼 손잡이",
   "물로 씻기 쉬운지"
  ],
  "guides": [
   "H06",
   "H39"
  ],
  "kw": "냉장고 정리 바구니",
  "link": "https://link.coupang.com/a/jydQ8RRRJc",
  "slink": "https://link.coupang.com/a/jydRwg6o0G",
  "ptitle": "한누네 국내생산 다용도 냉장고 정리함, 8개, 반투명",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/d694/d33301a6f675f0201fdaf48606ee91efd943e033baccb2fb46086bb78a75.png",
  "sort": 280
 },
 {
  "code": "L1",
  "shelf": "laundry",
  "name": "빨래 건조대",
  "line": "빨래 사이를 띄워 널 수 있어야 냄새가 덜 남아요.",
  "checks": [
   "펼쳤을 때 크기와 놓을 자리",
   "접었을 때 둘 곳",
   "이불을 걸 수 있는지"
  ],
  "guides": [
   "H16",
   "H15"
  ],
  "kw": "빨래 건조대",
  "link": "https://link.coupang.com/a/jydRZvj6aW",
  "slink": "https://link.coupang.com/a/jydSm7TMzs",
  "ptitle": "코멧 이동접이식 빨래건조대 특대형, 혼합색상, 1개",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/100727588212479-5674a7fe-e93a-46f9-b335-c33e08ed80c6.jpg",
  "sort": 290
 },
 {
  "code": "L2",
  "shelf": "laundry",
  "name": "세탁망",
  "line": "모양이 쉽게 망가지는 옷이나 작은 빨래를 따로 넣어요.",
  "checks": [
   "옷 세탁 표시에 맞는 코스인지",
   "크기 구성",
   "지퍼 끝 덮개"
  ],
  "guides": [
   "H17"
  ],
  "kw": "세탁망 세트",
  "link": "https://link.coupang.com/a/jydSPNzCJo",
  "slink": "https://link.coupang.com/a/jydTdqzECO",
  "ptitle": "코멧 홈 메쉬 사각 세탁망 대·중·소 세트, 3개입, 1개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/675801008477402-fe79be03-bdc9-4065-b9b5-d3cd73f1cba4.jpg",
  "sort": 300
 },
 {
  "code": "L3",
  "shelf": "laundry",
  "name": "산소계 표백제(과탄산소다)",
  "line": "흰 빨래의 누런 때나 수건 냄새를 손볼 때 쓰는 제품이에요.",
  "checks": [
   "옷 세탁 표시에서 표백이 되는지",
   "다른 세정제와 섞지 않기",
   "물 온도와 양은 포장 안내대로"
  ],
  "guides": [
   "H16",
   "H17"
  ],
  "kw": "과탄산소다",
  "link": "https://link.coupang.com/a/jydUUqhjdA",
  "slink": "https://link.coupang.com/a/jydVhSvKCW",
  "ptitle": "레인보우샵 과탄산소다 프리미엄 산소계 표백제, 3kg, 1개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/14035660179141-9a222ab6-f658-4553-abbe-090652626599.png",
  "sort": 310
 },
 {
  "code": "L4",
  "shelf": "laundry",
  "name": "이불 압축팩",
  "line": "철 지난 이불의 부피를 줄여 보관해요. 넣기 전에 완전히 말리는 게 먼저예요.",
  "checks": [
   "이불 크기에 맞는 규격",
   "패딩·충전재 제품은 제조사 보관 안내부터",
   "지퍼가 단단히 닫히는지"
  ],
  "guides": [
   "H15"
  ],
  "kw": "이불 압축팩",
  "link": "https://link.coupang.com/a/jydVLfvIUm",
  "slink": "https://link.coupang.com/a/jydV8x4Dq8",
  "ptitle": "코멧 이불 압축팩, 5개입, 1개",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/997610570099452-1bf5e072-945e-44ee-882c-59cb3ebdf3fb.jpg",
  "sort": 320
 },
 {
  "code": "L5",
  "shelf": "laundry",
  "name": "옷장 제습제",
  "line": "옷장과 서랍의 습기를 줄일 때 써요.",
  "checks": [
   "걸이형인지, 놓는 형인지",
   "물이 찼을 때 버리는 방법",
   "아이와 반려동물 손이 닿지 않는 자리"
  ],
  "guides": [
   "H15"
  ],
  "kw": "옷장 제습제",
  "link": "https://link.coupang.com/a/jydZx34wNM",
  "slink": "https://link.coupang.com/a/jydWY0svOm",
  "ptitle": "물먹는하마 습기제거제 옷장용, 300g, 8개",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/519026365634088-e55d67a0-5f28-4a04-b3ea-d3f032f37cd3.png",
  "sort": 330
 },
 {
  "code": "L6",
  "shelf": "laundry",
  "name": "세탁조 세정제",
  "line": "빨래를 바로 꺼냈는데도 냄새가 나면 세탁조 청소 시기를 확인해 보세요.",
  "checks": [
   "세탁기 설명서가 허용하는 세정제인지",
   "드럼·일반 겸용인지",
   "다른 세제와 섞지 않기"
  ],
  "guides": [
   "H16"
  ],
  "kw": "세탁조 클리너",
  "link": "https://link.coupang.com/a/jydXrSc2OO",
  "slink": "https://link.coupang.com/a/jydXPbwRfE",
  "ptitle": "유한락스 세탁조 세정제, 1개, 500ml",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/16136966369640-73e6d8df-e0cc-4f40-8a2a-a1d782a63530.jpg",
  "sort": 340
 },
 {
  "code": "C1",
  "shelf": "clean",
  "name": "욕실 바닥솔",
  "line": "바닥은 마지막에 닦는 곳이라 손잡이가 긴 솔이 편해요.",
  "checks": [
   "손잡이 길이",
   "솔이 타일 줄눈에 닿는 모양",
   "걸어서 말릴 고리"
  ],
  "guides": [
   "H18"
  ],
  "kw": "욕실 청소솔",
  "link": "https://link.coupang.com/a/jydZ1k1Iui",
  "slink": "https://link.coupang.com/a/jyd0pcRmbQ",
  "ptitle": "코멧 국내생산 롱 스탠드 바닥솔, 혼합색상, 1개",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/268164844929722-78db9425-d695-4686-b632-2212383a1b24.jpg",
  "sort": 350
 },
 {
  "code": "C2",
  "shelf": "clean",
  "name": "물기 스퀴지",
  "line": "샤워 뒤 벽과 유리의 물기를 걷어 내면 다음 청소가 가벼워져요.",
  "checks": [
   "닦을 면에 맞는 날 폭",
   "걸어 둘 수 있는지",
   "고무날을 바꿀 수 있는지"
  ],
  "guides": [
   "H18",
   "H03"
  ],
  "kw": "욕실 스퀴지",
  "link": "https://link.coupang.com/a/jyd3QKS9i8",
  "slink": "https://link.coupang.com/a/jyd4efzt6G",
  "ptitle": "하루의공간 물기제거 스퀴지, 1개, 혼합색상",
  "pimg": "https://thumbnail4.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/983a/5a1832a2afdb932aad6039540c7baab121254492336aa174ce10c4ab9899.jpg",
  "sort": 360
 },
 {
  "code": "C3",
  "shelf": "clean",
  "name": "극세사 걸레",
  "line": "구역마다 걸레를 나눠 쓰면 헷갈리지 않아요.",
  "checks": [
   "세탁기에 넣어도 되는지",
   "색으로 구역 나누기",
   "크기와 장수"
  ],
  "guides": [
   "H18",
   "H38"
  ],
  "kw": "극세사 걸레",
  "link": "https://link.coupang.com/a/jyd1HXATka",
  "slink": "https://link.coupang.com/a/jyd15VnhBY",
  "ptitle": "청소해결사 다목적 초극세사 경편 바둑 손걸레 40 x 60cm, 5개, 그레이",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/698613568691100-942b69fc-db63-42c0-8119-c94875fb540d.png",
  "sort": 370
 },
 {
  "code": "C4",
  "shelf": "clean",
  "name": "고무장갑",
  "line": "세정제를 쓰는 청소에는 장갑부터 끼세요.",
  "checks": [
   "손 크기에 맞는 치수",
   "팔목 길이",
   "주방용·욕실용 색 나누기"
  ],
  "guides": [
   "H18"
  ],
  "kw": "고무장갑",
  "link": "https://link.coupang.com/a/jyd4Hgr19U",
  "slink": "https://link.coupang.com/a/jyd44MS2to",
  "ptitle": "프로그 라텍스 컴포트 고무장갑, 베이비핑크, 중(M), 3세트",
  "pimg": "https://thumbnail4.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/539979556325160-c8676c39-7e52-46ba-a7d4-3f1612a03cab.jpg",
  "sort": 380
 },
 {
  "code": "C5",
  "shelf": "clean",
  "name": "배수구 거름망",
  "line": "머리카락이 배수구 안으로 들어가기 전에 걸러 줘요.",
  "checks": [
   "우리 집 배수구 지름 재기",
   "일회용인지, 씻어 쓰는지",
   "물 빠짐을 막지 않는지"
  ],
  "guides": [
   "H18"
  ],
  "kw": "욕실 배수구 거름망",
  "link": "https://link.coupang.com/a/jyd5xsnaZo",
  "slink": "https://link.coupang.com/a/jyd5UZ1MGG",
  "ptitle": "리빙트리 배수구 거름망 하수구 화장실, 20개, 블랙",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/e300/2f02722ee99f7b0b2096363637fe7a81ec9fea79d3378f8ce3f8d3dfcbfb.png",
  "sort": 390
 },
 {
  "code": "C6",
  "shelf": "clean",
  "name": "분무기",
  "line": "세정제를 덜어 쓸 때는 통에 내용물 이름을 꼭 적어 두세요.",
  "checks": [
   "담을 세정제가 용기 재질에 맞는지",
   "이름 라벨 붙이기",
   "여러 세정제를 한 통에 섞지 않기"
  ],
  "guides": [
   "H18"
  ],
  "kw": "분무기 공병",
  "link": "https://link.coupang.com/a/jyd6nUSvOC",
  "slink": "https://link.coupang.com/a/jyd6LRFXDE",
  "ptitle": "코멧 분무기 500ml, 블랙, 1개",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/725065773520527-bc4ef796-59cb-4b23-a4a7-00d2232c1eba.png",
  "sort": 400
 },
 {
  "code": "S1",
  "shelf": "storage",
  "name": "줄자",
  "line": "수납함을 사기 전에 가장 좁은 곳부터 재 보세요.",
  "checks": [
   "집 안을 재기에 넉넉한 길이(5m 안팎)",
   "자동으로 멈추는 잠금",
   "눈금이 잘 보이는지"
  ],
  "guides": [
   "H39"
  ],
  "kw": "줄자",
  "link": "https://link.coupang.com/a/jyd8n60Lcq",
  "slink": "https://link.coupang.com/a/jyd8LBmF7k",
  "ptitle": "탐사 고급 오토락 자동 줄자 5m, 1개",
  "pimg": "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/89370712796219-f1ec1139-b6b2-4cc7-92e8-bed8d87791a5.jpg",
  "sort": 410
 },
 {
  "code": "S2",
  "shelf": "storage",
  "name": "서랍 칸막이",
  "line": "서랍 안 물건이 섞이지 않게 칸을 나눠요.",
  "checks": [
   "서랍 안쪽 폭과 높이",
   "길이를 조절할 수 있는 범위",
   "서랍을 닫을 때 걸리지 않는 높이"
  ],
  "guides": [
   "H39"
  ],
  "kw": "서랍 정리함 칸막이",
  "link": "https://link.coupang.com/a/jyd9ekxBka",
  "slink": "https://link.coupang.com/a/jyd9BWmY6S",
  "ptitle": "라이프업 튼튼한 서랍 길이조절 칸막이 파티션, 화이트, 6개",
  "pimg": "https://thumbnail14.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/93bf/ad9bddb19426bac1f3d4b48e5f56f46df0bbeb370e43012c53b3c167708f.jpg",
  "sort": 420
 },
 {
  "code": "S3",
  "shelf": "storage",
  "name": "폴딩 리빙박스",
  "line": "안 쓸 때 접어 둘 수 있는 상자예요.",
  "checks": [
   "겉치수와 안치수를 나눠 보기",
   "쌓았을 때 견디는지",
   "앞문이 열리는 형태인지"
  ],
  "guides": [
   "H39",
   "H33"
  ],
  "kw": "폴딩 수납박스",
  "link": "https://link.coupang.com/a/jyecY7wfg4",
  "slink": "https://link.coupang.com/a/jyear7xd2i",
  "ptitle": "코멧 멀티 폴딩 리빙박스 대형, 아이보리, 2개",
  "pimg": "https://t4c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/4623392545100865-3715e6b5-5bb4-42f9-a774-47878f2b9152.jpg",
  "sort": 430
 },
 {
  "code": "S4",
  "shelf": "storage",
  "name": "장난감 정리함",
  "line": "아이가 스스로 꺼내고 넣을 수 있는 높이와 칸이 중요해요.",
  "checks": [
   "아이 눈높이에 맞는 칸",
   "넘어지지 않게 고정할 수 있는지",
   "모서리 마감"
  ],
  "guides": [
   "H33"
  ],
  "kw": "장난감 정리함",
  "link": "https://link.coupang.com/a/jyeaVfDcM8",
  "slink": "https://link.coupang.com/a/jyebiDeoua",
  "ptitle": "키들 장난감 정리함 인형 교구장",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/stage/manual/c7fdbb3f-ab5f-4906-a666-e5ff21c90646_1790903509594.jpeg",
  "sort": 440
 },
 {
  "code": "S5",
  "shelf": "storage",
  "name": "투명 리빙박스",
  "line": "속이 보여서 열지 않고도 무엇이 들었는지 알 수 있어요.",
  "checks": [
   "놓을 자리의 가장 좁은 폭",
   "뚜껑까지 포함한 높이",
   "쌓아 쓸 수 있는지"
  ],
  "guides": [
   "H39",
   "H15"
  ],
  "kw": "투명 리빙박스",
  "link": "https://link.coupang.com/a/jyedrEzCKG",
  "slink": "https://link.coupang.com/a/jyedPfVHLo",
  "ptitle": "아이리스 국내생산 리빙박스 DDTB 66L, 투명, 3개",
  "pimg": "https://t3c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/612339771633425-8fbbacd7-3c85-4da2-8c02-db6d4b9e5f67.jpg",
  "sort": 450
 },
 {
  "code": "S6",
  "shelf": "storage",
  "name": "논슬립 옷걸이",
  "line": "옷걸이를 한 종류로 맞추면 옷장 폭을 덜 차지해요.",
  "checks": [
   "옷 어깨 폭에 맞는 크기",
   "미끄럼 방지 마감",
   "한 번에 필요한 개수"
  ],
  "guides": [
   "H15"
  ],
  "kw": "논슬립 옷걸이",
  "link": "https://link.coupang.com/a/jyeehXGDjU",
  "slink": "https://link.coupang.com/a/jyeeFk8YfI",
  "ptitle": "코멧 코팅 논슬립 옷걸이, 그레이, 30개",
  "pimg": "https://thumbnail11.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/6159495177099-4a9d32ed-2c24-4d1b-9f9f-36fbbfc7ed3b.jpg",
  "sort": 460
 },
 {
  "code": "O1",
  "shelf": "outing",
  "name": "유모차 정리함",
  "line": "물티슈, 물병, 휴대전화를 유모차 손잡이에 걸어 둬요.",
  "checks": [
   "유모차 손잡이에 맞는 고정 방식",
   "무거운 짐은 걸지 않기(유모차가 뒤로 넘어질 수 있어요)",
   "물빨래가 되는지"
  ],
  "guides": [
   "H66",
   "H67"
  ],
  "kw": "유모차 오거나이저",
  "link": "https://link.coupang.com/a/jyee8e6Eo0",
  "slink": "https://link.coupang.com/a/jyefvFwEWi",
  "ptitle": "노르디코 버기백 밴드형 유모차 정리함 국내산, 아이보리, 1개",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2025/04/11/14/7/77dd7a25-8613-454b-a3cf-a7053d790f8f.jpg",
  "sort": 470
 },
 {
  "code": "O2",
  "shelf": "outing",
  "name": "어린이 헬멧",
  "line": "아이 자전거나 킥보드 첫 외출 전에 머리에 맞는 헬멧부터 맞춰요.",
  "checks": [
   "KC 인증 표시",
   "머리 둘레와 조절 다이얼",
   "자전거용으로 쓸 수 있다는 표시"
  ],
  "guides": [
   "H77"
  ],
  "kw": "어린이 자전거 헬멧",
  "link": "https://link.coupang.com/a/jyehiRvS32",
  "slink": "https://link.coupang.com/a/jyehGd58GO",
  "ptitle": "킹카스포츠 아동용 몬스터 인라인 헬멧 BH306, 블랙, 1개",
  "pimg": "https://thumbnail11.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/b02b/8ffe9ad20c849252bec74380e483e09121d10db87b3384c8d070a899e36a.jpg",
  "sort": 480
 },
 {
  "code": "O3",
  "shelf": "outing",
  "name": "여행 파우치 세트",
  "line": "가족 짐을 사람별, 종류별로 나눠 담아요.",
  "checks": [
   "캐리어 크기에 맞는 구성",
   "속이 보이는 망사 면",
   "빨 수 있는지"
  ],
  "guides": [
   "H68",
   "H24"
  ],
  "kw": "여행 파우치 세트",
  "link": "https://link.coupang.com/a/jyeh9ceAVw",
  "slink": "https://link.coupang.com/a/jyeiwJY56W",
  "ptitle": "글램리즈 여행용 캐리어 정리 파우치 9종 세트",
  "pimg": "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/4255/3cbe324d3e97c77681f3b5490e4837a3af143e4cfe485622395556d25d19.jpg",
  "sort": 490
 },
 {
  "code": "O4",
  "shelf": "outing",
  "name": "캐리어 네임택",
  "line": "가방을 잃어버렸을 때 찾기 쉽게 연락처를 달아 둬요.",
  "checks": [
   "정보를 가리는 덮개가 있는지",
   "주소 대신 연락처 위주로 쓰기",
   "끈이 튼튼한지"
  ],
  "guides": [
   "H68"
  ],
  "kw": "캐리어 네임택",
  "link": "https://link.coupang.com/a/jyeiZuipP2",
  "slink": "https://link.coupang.com/a/jyejm3T5jM",
  "ptitle": "트래블큐브 여행가방 플래그 네임택 2개",
  "pimg": "https://thumbnail4.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/d752/9d69c545365f5a071d1845cfb51104bce55df44b1c124e8353cbf85c80d1.jpg",
  "sort": 500
 },
 {
  "code": "O5",
  "shelf": "outing",
  "name": "휴대용 기저귀 교환 매트",
  "line": "수유실이 없거나 붐빌 때 깔고 쓰는 매트예요.",
  "checks": [
   "방수 면",
   "접었을 때 크기",
   "빨 수 있는지"
  ],
  "guides": [
   "H67"
  ],
  "kw": "휴대용 기저귀 교환 매트",
  "link": "https://link.coupang.com/a/jyejPRegQm",
  "slink": "https://link.coupang.com/a/jyekdrYT0u",
  "ptitle": "코니아일랜드 휴대용 기저귀 교체 매트, 모던숲, 1개",
  "pimg": "https://t3c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2020/04/11/14/0/4464a7ef-bb63-4254-9f7e-9afa8cd60c84.jpg",
  "sort": 510
 },
 {
  "code": "O6",
  "shelf": "outing",
  "name": "여행용 멀티 어댑터",
  "line": "해외에서 충전기를 꽂을 때 쓰는 변환 어댑터예요.",
  "checks": [
   "가는 나라의 콘센트 모양",
   "헤어드라이어 같은 고출력 기기는 전압부터 확인",
   "USB 포트 수"
  ],
  "guides": [
   "H70"
  ],
  "kw": "여행용 멀티 어댑터",
  "link": "https://link.coupang.com/a/jyemdHsG3o",
  "slink": "https://link.coupang.com/a/jyemBbzgqG",
  "ptitle": "플라이토 여행용 USB 2포트 멀티어댑터 JS-1004 + 파우치, 1세트",
  "pimg": "https://t2c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/72577627935281-be906e6f-f0bf-41f6-a77a-824bf33f270d.jpg",
  "sort": 520
 },
 {
  "code": "O7",
  "shelf": "outing",
  "name": "반려동물 이동장",
  "line": "기차와 지하철은 이동장 크기·무게 기준이 있어요. 타기 전에 확인하세요.",
  "checks": [
   "타려는 교통수단의 이동장 규정",
   "반려견 몸집에 맞는 크기",
   "문 잠금과 환기 구멍"
  ],
  "guides": [
   "H72"
  ],
  "kw": "강아지 이동장",
  "link": "https://link.coupang.com/a/jyem4e83pI",
  "slink": "https://link.coupang.com/a/jyenr3Qhxs",
  "ptitle": "푸르미 반려동물 전용 하드형 이동장, 인디핑크, 1개",
  "pimg": "https://t3c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/0f96/ddb74618ad04c719921a70538d3582c268ad761c8792335caf61c4525919.jpg",
  "sort": 530
 },
 {
  "code": "P1",
  "shelf": "parents",
  "name": "욕실 미끄럼방지 매트",
  "line": "부모님 댁 욕실 바닥에 깔아 미끄러짐을 줄여요.",
  "checks": [
   "바닥에 붙는 방식",
   "물 빠짐 구멍",
   "자주 씻어 말리기 쉬운지"
  ],
  "guides": [
   "H79"
  ],
  "kw": "욕실 미끄럼방지 매트",
  "link": "https://link.coupang.com/a/jyenUUvgUm",
  "slink": "https://link.coupang.com/a/jyeoilnK4y",
  "ptitle": "월광 미끄럼방지 욕실매트 튜브형, 회색, 1개",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/925432167865773-3a0a6703-f1c8-43fd-b932-daa4a596cfac.jpg",
  "sort": 540
 },
 {
  "code": "P2",
  "shelf": "parents",
  "name": "동작감지 센서등",
  "line": "밤에 화장실 가는 길을 자동으로 밝혀요.",
  "checks": [
   "충전식인지, 건전지식인지",
   "붙이는 방식(자석·접착)",
   "눈부시지 않은 빛 색"
  ],
  "guides": [
   "H79"
  ],
  "kw": "동작감지 센서등",
  "link": "https://link.coupang.com/a/jyeoLLb9GK",
  "slink": "https://link.coupang.com/a/jyepa9xZQW",
  "ptitle": "히즈엔 무선 충전식 동작 감지 센서등, 웜옐로우, 1개",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/909642764174180-3f2c2317-47cf-419d-a0b9-7031aee0ed04.png",
  "sort": 550
 },
 {
  "code": "P3",
  "shelf": "parents",
  "name": "욕실 안전 손잡이",
  "line": "변기나 욕조 옆에 짚고 일어설 곳을 만들어요.",
  "checks": [
   "벽 재질에 맞는 설치 방식",
   "흡착식이라면 견디는 무게",
   "전셋집이면 설치 전에 집주인과 상의"
  ],
  "guides": [
   "H79"
  ],
  "kw": "욕실 안전손잡이",
  "link": "https://link.coupang.com/a/jyeqXh1VkW",
  "slink": "https://link.coupang.com/a/jyerkTxso8",
  "ptitle": "Daybyday 바른생활이야기 스탠안전손잡이 직경 3.2cm, 2개, 스테인리스",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/264149135067622-b43d46ef-4161-4ff7-8413-0231f29b3910.jpg",
  "sort": 560
 },
 {
  "code": "P4",
  "shelf": "parents",
  "name": "요일별 약통",
  "line": "드실 약을 요일별로 나눠 두면 빠뜨린 날이 한눈에 보여요.",
  "checks": [
   "칸 크기(한 번에 드시는 알약 수)",
   "뚜껑을 열기 쉬운지",
   "약 보관 방법은 약사 안내대로"
  ],
  "guides": [],
  "kw": "요일별 약통",
  "link": "https://link.coupang.com/a/jyerOBP13Y",
  "slink": "https://link.coupang.com/a/jyesb0TsZM",
  "ptitle": "생기당 원터치 7일 알약케이스 일주일 알약통, 1세트",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/1df6/cd399346469b99d645bc7fb9f16036f4f5df55c2d62681f80820d353f9ba.jpg",
  "sort": 570
 },
 {
  "code": "P5",
  "shelf": "parents",
  "name": "날짜·요일 시계",
  "line": "날짜와 요일이 크게 보이는 시계예요.",
  "checks": [
   "글씨 크기",
   "전원 방식",
   "알람과 시간 맞추기가 쉬운지"
  ],
  "guides": [],
  "kw": "날짜 요일 디지털 시계",
  "link": "https://link.coupang.com/a/jyesEQ4sX6",
  "slink": "https://link.coupang.com/a/jyes2yTF4C",
  "ptitle": "오아 무선 모던 LED 시계 R 요일 온습도 원형 벽시계",
  "pimg": "https://t4c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/90494780766810-5add5415-3bab-41de-8d46-7af44257ca6a.jpg",
  "sort": 580
 },
 {
  "code": "P6",
  "shelf": "parents",
  "name": "미끄럼 방지 실내화",
  "line": "집 안에서도 미끄러운 바닥이 있다면 신을 만해요.",
  "checks": [
   "밑창 미끄럼 방지",
   "발에 맞는 크기와 뒤꿈치 고정",
   "젖었을 때 잘 마르는지"
  ],
  "guides": [
   "H79"
  ],
  "kw": "미끄럼방지 실내화",
  "link": "https://link.coupang.com/a/jyeuOLLtBc",
  "slink": "https://link.coupang.com/a/jyetTXOy8O",
  "ptitle": "라이프서치 미끄럼 방지 경량 슬리퍼",
  "pimg": "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2024/08/07/18/8/56e69d6d-d37f-4c23-b6f6-6b47d03525fb.jpg",
  "sort": 590
 }
];
