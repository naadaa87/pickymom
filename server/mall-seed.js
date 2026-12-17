// 픽키몰 첫 진열 (쿠팡 파트너스 링크)
// 2026-12-17 두 차례(1판 59가지, 2판 86가지 더함) 쿠팡 파트너스 상품 검색에서 품목마다 같은 물건인지 확인하고, 후기가 많은 상품을 예시로 골랐어요.
// link: 예시 상품 링크, slink: 같은 검색어의 쿠팡 검색 결과 링크(다른 상품 비교용). 둘 다 파트너스 링크예요.
// 관리 화면에서 고친 품목은 판이 올라도 덮어쓰지 않아요.
export const MALL_SEED_VER = '2';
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
 },
 {
  "key": "trend",
  "label": "요즘 많이 찾는 살림템",
  "line": "찾는 사람이 많은 살림 가전과 주방 소품",
  "intro": "요즘 많이 사는 살림 가전과 주방 소품이에요. 인기만 보고 사기보다 소모품 값, 수리, 놓을 자리를 먼저 확인하세요.",
  "sit": "home"
 },
 {
  "key": "daily",
  "label": "매일 쓰는 생필품",
  "line": "휴지, 세제, 랩처럼 자주 다시 사는 것",
  "intro": "자주 다시 사는 생필품은 한 번에 얼마인지보다 1장·1m·1회 쓰는 양당 가격으로 비교하면 차이가 보여요.",
  "sit": "money"
 },
 {
  "key": "kids",
  "label": "아이 놀이·식사",
  "line": "블록, 그림 도구, 이유식과 식사 도구",
  "intro": "아이 놀이와 식사에 쓰는 물건이에요. 사용 연령 표시와 KC 인증, 작은 부품부터 확인하세요.",
  "sit": "birth"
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
  "code": "W9",
  "shelf": "winter",
  "name": "전기요",
  "line": "잠자리를 데우는 얇은 전기요예요.",
  "checks": [
   "KC 표시와 온도 조절기",
   "접어서 쓰지 않기",
   "외출할 때 플러그 뽑기"
  ],
  "guides": [
   "H52"
  ],
  "kw": "전기요",
  "link": "https://link.coupang.com/a/jygJ9wG34u",
  "slink": "https://link.coupang.com/a/jygKpnvXmm",
  "ptitle": "한일 탄소열선 고급 전기요 HL-D205, 북극곰, M (100 x 180 cm)",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/213045621520415-179662fb-0af6-47d8-8b45-f87ce362a55b.jpg",
  "sort": 90
 },
 {
  "code": "W10",
  "shelf": "winter",
  "name": "수면양말",
  "line": "발이 찬 밤에 신고 자는 보온 양말이에요.",
  "checks": [
   "발 크기",
   "미끄럼 방지 바닥",
   "세탁 방법"
  ],
  "guides": [],
  "kw": "수면양말",
  "link": "https://link.coupang.com/a/jygLjTXDeS",
  "slink": "https://link.coupang.com/a/jygLzC9SEu",
  "ptitle": "이지하임 털빠짐없는 무압박 남녀공용 수면양말 4켤레",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/180d/4655c26dc8f95c573cfed1a50f2808fd81fed501c07d4271edf4c647dba6.png",
  "sort": 100
 },
 {
  "code": "W11",
  "shelf": "winter",
  "name": "충전식 손난로",
  "line": "주머니에 넣어 다시 충전해 쓰는 손난로예요.",
  "checks": [
   "KC 표시",
   "피부에 오래 대지 않기(저온 화상)",
   "충전 단자(USB-C)"
  ],
  "guides": [],
  "kw": "충전식 손난로",
  "link": "https://link.coupang.com/a/jygLUMyFAy",
  "slink": "https://link.coupang.com/a/jygMazl9wa",
  "ptitle": "티엘팩토리 충전식 손난로, RY-HW5000, 플랫블랙",
  "pimg": "https://t2c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/69555718841869-dfb75bf9-e0ac-49cd-bb29-9954d09397e1.jpg",
  "sort": 110
 },
 {
  "code": "W12",
  "shelf": "winter",
  "name": "단열 암막 커튼",
  "line": "유리 앞 찬 기운이 느껴질 때 커튼부터 비교해 보세요.",
  "checks": [
   "창 크기에 맞는 폭과 길이",
   "아일렛·고리 방식",
   "세탁 가능 여부"
  ],
  "guides": [
   "H02"
  ],
  "kw": "단열 암막 커튼",
  "link": "https://link.coupang.com/a/jygMvHCxVY",
  "slink": "https://link.coupang.com/a/jygMLvKrcW",
  "ptitle": "코멧 홈 단열 아일렛 암막 커튼",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/195f/43a5558dafeb9062d8f3d76b1e44d911ead3d7809603c2e12d7f6b424d29.jpg",
  "sort": 120
 },
 {
  "code": "W13",
  "shelf": "winter",
  "name": "핫팩",
  "line": "등하교, 야외 활동 때 주머니에 넣어 써요.",
  "checks": [
   "발열 시간",
   "주머니형인지 붙이는 형인지",
   "피부에 직접 대지 않기"
  ],
  "guides": [],
  "kw": "핫팩 대용량",
  "link": "https://link.coupang.com/a/jygM6xZHj2",
  "slink": "https://link.coupang.com/a/jygNmhXbW0",
  "ptitle": "해피데이 포켓형 대용량 핫팩 150g, 30개",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5941/0bc3e32adc49cf07d0b74792fbc6b9a00dc1cea2b9695c85b50eda7873c7.jpg",
  "sort": 130
 },
 {
  "code": "W14",
  "shelf": "winter",
  "name": "극세사 차렵이불",
  "line": "가볍고 포근한 겨울 이불이에요.",
  "checks": [
   "침대 크기(SS·Q)",
   "세탁기 용량에 들어가는지",
   "봄에 완전히 말려 보관"
  ],
  "guides": [
   "H15"
  ],
  "kw": "극세사 이불",
  "link": "https://link.coupang.com/a/jygOcoGRxI",
  "slink": "https://link.coupang.com/a/jygOr8ibBs",
  "ptitle": "코멧 홈 양면 극세사 솔리드 차렵이불",
  "pimg": "https://t4c.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/3df9/874620176a8999be37066049feb4949ff9c6ec09671b313896a2df55a864.jpg",
  "sort": 140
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
  "sort": 150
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
  "sort": 160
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
  "sort": 170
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
  "sort": 180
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
  "sort": 190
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
  "sort": 200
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
  "sort": 210
 },
 {
  "code": "B8",
  "shelf": "birth",
  "name": "신생아 기저귀",
  "line": "아기 몸무게에 맞는 단계를 골라요. 처음엔 적은 묶음으로 맞는지 보세요.",
  "checks": [
   "아기 몸무게에 맞는 단계",
   "1매당 가격",
   "기저귀 바우처로 살 수 있는 곳인지"
  ],
  "guides": [
   "S45"
  ],
  "kw": "신생아 기저귀",
  "link": "https://link.coupang.com/a/jygrdnzCxw",
  "slink": "https://link.coupang.com/a/jygrsZKAA8",
  "ptitle": "하기스 네이처메이드 밴드형 기저귀 남여공용, 1단계, 66매",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/252547846692601-7dfdc9e5-03ca-4e03-b43b-1e5a8730a3ac.png",
  "sort": 220
 },
 {
  "code": "B9",
  "shelf": "birth",
  "name": "젖병 세정제",
  "line": "젖병과 아기 식기를 씻는 세정제예요.",
  "checks": [
   "1종(식기·과일용) 표시",
   "헹굼이 쉬운지",
   "리필형인지"
  ],
  "guides": [],
  "kw": "젖병세정제",
  "link": "https://link.coupang.com/a/jygrN1QnAG",
  "slink": "https://link.coupang.com/a/jygr30cQpM",
  "ptitle": "비앤비 젖병세정제 거품형 리필, 400ml, 3개",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1254170840555116-d4005b6c-24a0-4473-821d-ae736e8cb217.jpg",
  "sort": 230
 },
 {
  "code": "B10",
  "shelf": "birth",
  "name": "아기 수면조끼",
  "line": "이불을 차내는 아기에게 덧입혀 재워요.",
  "checks": [
   "아기 키·몸무게 기준 크기",
   "실내 온도에 맞는 두께",
   "세탁 표시"
  ],
  "guides": [
   "H17"
  ],
  "kw": "아기 수면조끼",
  "link": "https://link.coupang.com/a/jygt037OVM",
  "slink": "https://link.coupang.com/a/jygugXBqvY",
  "ptitle": "그린베베 겨울용 아기조끼 이슬나라 보온 수면조끼",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/4f72/acac3ce1fceb8a759b8e98b56e98745e596243cc8a19fce62f49a5094690.jpg",
  "sort": 240
 },
 {
  "code": "B11",
  "shelf": "birth",
  "name": "기저귀 휴지통",
  "line": "냄새가 덜 새도록 뚜껑과 봉투 방식이 다른 휴지통이에요.",
  "checks": [
   "냄새 막는 뚜껑 방식",
   "전용 봉투가 따로 필요한지",
   "놓을 자리"
  ],
  "guides": [],
  "kw": "기저귀 휴지통",
  "link": "https://link.coupang.com/a/jygsZALgMC",
  "slink": "https://link.coupang.com/a/jygtfBHUA0",
  "ptitle": "매직캔 기저귀용 휴지통 M220NS, 화이트, 9L",
  "pimg": "https://thumbnail9.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/6e1a/305664bf445b692824b8c42d6a05d32fff6ccdc207b8abbfe93eb19b4e3b.jpg",
  "sort": 250
 },
 {
  "code": "B12",
  "shelf": "birth",
  "name": "아기 로션",
  "line": "목욕 뒤 바르는 보습 로션이에요.",
  "checks": [
   "전성분 표시",
   "용량과 펌프형인지",
   "처음엔 조금 발라 보고 쓰기"
  ],
  "guides": [],
  "kw": "아기 로션",
  "link": "https://link.coupang.com/a/jyguBYxVzU",
  "slink": "https://link.coupang.com/a/jyguRwq7RQ",
  "ptitle": "그린핑거 촉촉한 자연보습 베이비 로션, 500ml, 1개",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/93940872513499-706968dc-5e9a-488e-8960-cbd70287f9f7.jpg",
  "sort": 260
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
  "sort": 270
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
  "sort": 280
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
  "sort": 290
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
  "sort": 300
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
  "sort": 310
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
  "sort": 320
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
  "sort": 330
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
  "sort": 340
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
  "sort": 350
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
  "sort": 360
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
  "sort": 370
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
  "sort": 380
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
  "sort": 390
 },
 {
  "code": "K7",
  "shelf": "kitchen",
  "name": "유리 밀폐용기 세트",
  "line": "반찬을 보관하고 그대로 데우기 좋아요.",
  "checks": [
   "전자레인지·오븐 사용 시 뚜껑 빼기",
   "냉동한 뒤 바로 뜨겁게 데우지 않기",
   "크기 구성"
  ],
  "guides": [
   "H04"
  ],
  "kw": "유리 밀폐용기 세트",
  "link": "https://link.coupang.com/a/jygvcy1xGm",
  "slink": "https://link.coupang.com/a/jygvskB3Ey",
  "ptitle": "코멧 키친 유리 밀폐용기 세트, 8개, 450ml",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/ab1c/293f3b3c0478e7b068db1d52d72aee811e06f87720116fecc365c0e3195a.jpg",
  "sort": 400
 },
 {
  "code": "K8",
  "shelf": "kitchen",
  "name": "실리콘 조리도구",
  "line": "코팅 팬을 긁지 않는 뒤집개와 스푼이에요.",
  "checks": [
   "내열 온도",
   "손잡이와 머리가 한 몸인지(틈에 물이 고이지 않게)",
   "걸어 둘 고리"
  ],
  "guides": [
   "H45"
  ],
  "kw": "실리콘 주방도구 세트",
  "link": "https://link.coupang.com/a/jygvNiMmT6",
  "slink": "https://link.coupang.com/a/jygv24wS1Q",
  "ptitle": "바겐슈타이거 플렉시벨 실리콘 조리도구 2종세트, 블랙",
  "pimg": "https://thumbnail12.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2624495745965117-fe7a1b64-6769-4ad6-b51c-c062e3ddaa1c.jpg",
  "sort": 410
 },
 {
  "code": "K9",
  "shelf": "kitchen",
  "name": "주방 저울",
  "line": "레시피 양을 맞추고, 대용량 단위 가격을 따질 때도 써요.",
  "checks": [
   "최소 단위(1g)",
   "그릇 무게 빼기(영점)",
   "전원 방식"
  ],
  "guides": [
   "H07"
  ],
  "kw": "주방 전자저울",
  "link": "https://link.coupang.com/a/jygwNd27ie",
  "slink": "https://link.coupang.com/a/jygxchh83g",
  "ptitle": "홈플래닛 스테인레스 디지털 백라이팅 주방저울 1kg",
  "pimg": "https://t1a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/18729388757488-1b49d1fe-0678-4996-83e9-e9724f137255.jpg",
  "sort": 420
 },
 {
  "code": "K10",
  "shelf": "kitchen",
  "name": "칼갈이·숫돌",
  "line": "칼이 잘 안 들면 손에 힘이 들어가 더 위험해요.",
  "checks": [
   "가진 칼 재질에 맞는지(세라믹 칼 주의)",
   "미끄럼 방지 바닥",
   "처음이면 쓰는 법을 먼저 보기"
  ],
  "guides": [],
  "kw": "칼갈이",
  "link": "https://link.coupang.com/a/jygxzDOcGi",
  "slink": "https://link.coupang.com/a/jygxO2XovA",
  "ptitle": "코멧 키친 칼갈이 양면 숫돌 세트, 1세트",
  "pimg": "https://thumbnail11.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/0791/30747aeb7a7a18fc85950ffb69d47c39e4beaa4ac7dbece0a0f4832c53aa.jpg",
  "sort": 430
 },
 {
  "code": "K11",
  "shelf": "kitchen",
  "name": "식기건조대",
  "line": "씻은 그릇의 물이 잘 빠지고 마르는 자리예요.",
  "checks": [
   "싱크대 옆 자리 폭",
   "물받이 배수 방향",
   "수저·칼 꽂이"
  ],
  "guides": [
   "H46"
  ],
  "kw": "식기건조대",
  "link": "https://link.coupang.com/a/jygyaJ8rVk",
  "slink": "https://link.coupang.com/a/jygyro5K7U",
  "ptitle": "4BNK 프레임 식기건조대, 1단, 다크그레이, 1개",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/d2c4/84951a19501dc949cad291caa641929b4e35c78170b5480ac865c2de0fdd.jpg",
  "sort": 440
 },
 {
  "code": "K12",
  "shelf": "kitchen",
  "name": "계량컵·계량스푼",
  "line": "레시피 양을 정확히 맞출 때 써요.",
  "checks": [
   "눈금이 지워지지 않는지",
   "내열 재질인지",
   "구성(ml·스푼 크기)"
  ],
  "guides": [],
  "kw": "계량컵 계량스푼 세트",
  "link": "https://link.coupang.com/a/jygyMw8ert",
  "slink": "https://link.coupang.com/a/jygy2jMr2i",
  "ptitle": "칼백화점 국산 스텐 계량컵 200ml + 계량스푼, 1세트",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5b7d/6933163c50c6e663b3800d240da4cad385d0a1ec48e816b34872bfac03bf.jpg",
  "sort": 450
 },
 {
  "code": "K13",
  "shelf": "kitchen",
  "name": "쌀통",
  "line": "쌀을 밀폐해 습기와 벌레를 막아요.",
  "checks": [
   "용량(kg)",
   "뚜껑 밀폐",
   "계량 기능이 필요한지"
  ],
  "guides": [
   "H06"
  ],
  "kw": "쌀통 10kg",
  "link": "https://link.coupang.com/a/jygXzsqUZU",
  "slink": "https://link.coupang.com/a/jygXPnKuhU",
  "ptitle": "락앤락 쌀통, 혼합색상, 1개",
  "pimg": "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/351343806765279-ed7b5f69-03b7-47b5-a86c-5d452b190d1e.jpg",
  "sort": 460
 },
 {
  "code": "K14",
  "shelf": "kitchen",
  "name": "음식물 쓰레기통",
  "line": "냄새가 덜 새도록 꼭 닫히는 통이에요.",
  "checks": [
   "뚜껑 밀폐",
   "용량과 버리는 주기",
   "속통을 씻기 쉬운지"
  ],
  "guides": [
   "H47"
  ],
  "kw": "음식물쓰레기통 밀폐",
  "link": "https://link.coupang.com/a/jygYaeGkTY",
  "slink": "https://link.coupang.com/a/jygYp4feG4",
  "ptitle": "르메이드 스테인레스 음식물 쓰레기통, 화이트, 1개",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/abd7/02ae9328a78f774111885d2ec71c525dc4224a56e61306105dc68ce771cb.jpg",
  "sort": 470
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
  "sort": 480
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
  "sort": 490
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
  "sort": 500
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
  "sort": 510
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
  "sort": 520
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
  "sort": 530
 },
 {
  "code": "L7",
  "shelf": "laundry",
  "name": "보풀제거기",
  "line": "니트와 코트의 보풀을 정리해 오래 입어요.",
  "checks": [
   "충전식인지, 건전지식인지",
   "칼날 덮개",
   "옷감 안쪽에 먼저 조금 써 보기"
  ],
  "guides": [
   "H17"
  ],
  "kw": "보풀제거기",
  "link": "https://link.coupang.com/a/jygDWADB8u",
  "slink": "https://link.coupang.com/a/jygEcpqhYy",
  "ptitle": "필립스 보풀제거기, GC-026, 블루",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/489027555375394-c847365d-ce52-429b-8d27-e734d1a55990.jpg",
  "sort": 540
 },
 {
  "code": "L8",
  "shelf": "laundry",
  "name": "스팀다리미",
  "line": "옷을 건 채로 구김을 펴는 다리미예요.",
  "checks": [
   "옷 세탁 표시의 다림질 온도",
   "물통 크기",
   "KC 표시와 세워 둘 거치대"
  ],
  "guides": [
   "H17"
  ],
  "kw": "핸디 스팀다리미",
  "link": "https://link.coupang.com/a/jygExxGGom",
  "slink": "https://link.coupang.com/a/jygENd5I7M",
  "ptitle": "홈플래닛 핸디형 스탠드 스팀다리미, MW-801",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/56392909729820-4eac864e-b5a5-498a-bfa2-ff4ec0ab10e1.png",
  "sort": 550
 },
 {
  "code": "L9",
  "shelf": "laundry",
  "name": "빨래 바구니",
  "line": "벗은 옷을 모아 두는 바구니예요. 젖은 빨래는 오래 두지 마세요.",
  "checks": [
   "통풍 구멍",
   "크기",
   "접을 수 있는지"
  ],
  "guides": [
   "H16"
  ],
  "kw": "빨래 바구니",
  "link": "https://link.coupang.com/a/jygFyxgs8W",
  "slink": "https://link.coupang.com/a/jygFOj9nMW",
  "ptitle": "코멧 트임형 빨래바구니 2개입, 그레이",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1758897423633704-bd682a9f-f0f8-4483-b0d9-0a03918c822b.png",
  "sort": 560
 },
 {
  "code": "L10",
  "shelf": "laundry",
  "name": "섬유 탈취제",
  "line": "자주 빨기 어려운 소파·커튼 냄새를 손볼 때 써요.",
  "checks": [
   "천 안쪽에 먼저 뿌려 얼룩 확인",
   "향의 세기",
   "아이 손이 닿지 않는 곳에 보관"
  ],
  "guides": [],
  "kw": "섬유탈취제",
  "link": "https://link.coupang.com/a/jygF89oEuq",
  "slink": "https://link.coupang.com/a/jygGo5hp2y",
  "ptitle": "페브리즈 항균플러스 섬유탈취제 깨끗한향 본품, 360ml, 3개",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/149670249588034-59dbf49c-75e3-4135-bf0b-f1be386b07ba.jpg",
  "sort": 570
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
  "sort": 580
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
  "sort": 590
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
  "sort": 600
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
  "sort": 610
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
  "sort": 620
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
  "sort": 630
 },
 {
  "code": "C7",
  "shelf": "clean",
  "name": "매직블럭",
  "line": "물만 묻혀 찌든 때를 문지르는 스펀지예요.",
  "checks": [
   "코팅·광택 면에는 쓰지 않기",
   "크기",
   "개수"
  ],
  "guides": [
   "H18"
  ],
  "kw": "매직블럭",
  "link": "https://link.coupang.com/a/jygzSRj0PA",
  "slink": "https://link.coupang.com/a/jygz8dF02K",
  "ptitle": "코멧 매직블럭 중형 100개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/181879032300775-f638754f-abd3-41ad-ba97-164755d4ac6d.jpg",
  "sort": 640
 },
 {
  "code": "C8",
  "shelf": "clean",
  "name": "베이킹소다",
  "line": "냄새와 가벼운 기름때 청소에 써요.",
  "checks": [
   "청소용인지 식품용인지 표시",
   "다른 세정제와 섞지 않기",
   "용량"
  ],
  "guides": [
   "H18"
  ],
  "kw": "베이킹소다 대용량",
  "link": "https://link.coupang.com/a/jygAuq8Eoe",
  "slink": "https://link.coupang.com/a/jygAJ3q5XU",
  "ptitle": "암앤해머 베이킹소다, 6.12kg, 1개",
  "pimg": "https://thumbnail12.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/2e22/6d870f9df43ff260243d4d06e1cd44b48ef634bd4379c6db529b727c00aa.jpg",
  "sort": 650
 },
 {
  "code": "C9",
  "shelf": "clean",
  "name": "구연산",
  "line": "물때와 하얀 얼룩 청소에 써요.",
  "checks": [
   "청소용 표시",
   "락스(염소계)와 절대 섞지 않기",
   "대리석처럼 산에 약한 면은 피하기"
  ],
  "guides": [
   "H18"
  ],
  "kw": "구연산",
  "link": "https://link.coupang.com/a/jygA5nCDQq",
  "slink": "https://link.coupang.com/a/jygBlBA2O5",
  "ptitle": "레인보우샵 구연산 베이직, 1kg, 1개",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/15a7/1749cfe9b314779861fbea351be6a2dc5d00b7e46c8689ec600ddbcefe00.jpg",
  "sort": 660
 },
 {
  "code": "C10",
  "shelf": "clean",
  "name": "자석 창문닦이",
  "line": "안팎 유리를 함께 닦는 양면 닦이예요.",
  "checks": [
   "창 두께에 맞는 자석 세기",
   "떨어짐 방지 끈",
   "고층 바깥 유리는 무리하지 않기"
  ],
  "guides": [
   "H03"
  ],
  "kw": "양면 유리창 닦이",
  "link": "https://link.coupang.com/a/jygBF4UvBY",
  "slink": "https://link.coupang.com/a/jygBVPYJoW",
  "ptitle": "노마인드 자석 창문닦이 (5-25mm 두께용), 1개, 브라운",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/advertiser/1763103347445/76306ca1-b074-4b76-b051-2c7f4ac1fcb0.jpg",
  "sort": 670
 },
 {
  "code": "C11",
  "shelf": "clean",
  "name": "테이프 클리너 리필",
  "line": "옷과 소파의 먼지·털을 떼어 내는 돌돌이 리필이에요.",
  "checks": [
   "가진 손잡이에 맞는 폭",
   "사선 절단인지",
   "개수"
  ],
  "guides": [],
  "kw": "테이프 클리너 리필",
  "link": "https://link.coupang.com/a/jygCKYzeeG",
  "slink": "https://link.coupang.com/a/jygC0RAdFt",
  "ptitle": "코멧 사선컷팅 테이프 클리너 리필 16cm x 12m, 9개",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/5689617461923-8a3511ef-0020-4837-bd7f-adc5f4f92036.png",
  "sort": 680
 },
 {
  "code": "C12",
  "shelf": "clean",
  "name": "정전기 청소포",
  "line": "밀대에 끼워 바닥 먼지를 쓸어 담아요.",
  "checks": [
   "밀대 크기에 맞는 규격",
   "마른 걸레용·물걸레용 구분",
   "매수"
  ],
  "guides": [
   "H38"
  ],
  "kw": "정전기 청소포",
  "link": "https://link.coupang.com/a/jygDlNSyxE",
  "slink": "https://link.coupang.com/a/jygDBFqLHE",
  "ptitle": "홈앤미 정전기 청소포 100매입, 2개",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2182262151048208-6ec7460b-34da-40f2-8459-c4912331656b.jpg",
  "sort": 690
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
  "sort": 700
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
  "sort": 710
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
  "sort": 720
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
  "sort": 730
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
  "sort": 740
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
  "sort": 750
 },
 {
  "code": "S7",
  "shelf": "storage",
  "name": "신발 정리대",
  "line": "좁은 현관에 신발을 층층이 세워 둬요.",
  "checks": [
   "현관·신발장 폭과 높이",
   "가족 신발 크기",
   "미끄럼 방지"
  ],
  "guides": [
   "H39"
  ],
  "kw": "신발 정리대",
  "link": "https://link.coupang.com/a/jygGKdte1c",
  "slink": "https://link.coupang.com/a/jygGZOoty0",
  "ptitle": "아크배라 좁은 현관 미니 신발장 정리대, 60cm, 블랙5단, 1개",
  "pimg": "https://thumbnail11.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/d853/9ed40748ec9430f9ee888fbe9a60202ec83eab117517a8c44f7e580beddc.png",
  "sort": 760
 },
 {
  "code": "S8",
  "shelf": "storage",
  "name": "문걸이 수납선반",
  "line": "문 뒤 빈 공간을 수납으로 써요.",
  "checks": [
   "문 두께(걸이 폭)",
   "걸고 나서 문이 끝까지 닫히는지",
   "견디는 무게"
  ],
  "guides": [
   "H39"
  ],
  "kw": "문걸이 수납",
  "link": "https://link.coupang.com/a/jygHmjs0Vo",
  "slink": "https://link.coupang.com/a/jygHAV5Ons",
  "ptitle": "노바리빙 3단 다용도 문걸이 수납선반, 화이트, 1개",
  "pimg": "https://thumbnail11.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/462467464738407-3c7a5c25-b847-40cf-9b31-545109a03b50.jpg",
  "sort": 770
 },
 {
  "code": "S9",
  "shelf": "storage",
  "name": "이동식 행거",
  "line": "자주 입는 옷이나 손님 외투를 걸어 둬요.",
  "checks": [
   "천장 높이와 행거 높이",
   "바퀴 잠금",
   "견디는 무게"
  ],
  "guides": [
   "H39"
  ],
  "kw": "이동식 행거",
  "link": "https://link.coupang.com/a/jygImEtaWy",
  "slink": "https://link.coupang.com/a/jygICrqMua",
  "ptitle": "유니홈 28mm 튼튼한 이동식 옷걸이 행거, 블랙",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/fcec/cf52ee4ddc9c96ace9578762b719a8db9bac5a1a87c4bee55374e7e0af07.png",
  "sort": 780
 },
 {
  "code": "S10",
  "shelf": "storage",
  "name": "이불·옷 정리함",
  "line": "철 지난 이불과 옷을 넣어 보관해요.",
  "checks": [
   "옷장 칸 크기",
   "속이 보이는 창",
   "완전히 마른 것만 넣기"
  ],
  "guides": [
   "H15"
  ],
  "kw": "옷 정리함 대용량",
  "link": "https://link.coupang.com/a/jygIXlLOE0",
  "slink": "https://link.coupang.com/a/jygJdsAGOG",
  "ptitle": "로얄리노 대용량 이불 옷 패브릭 정리함, 2개, 카키그레이",
  "pimg": "https://thumbnail11.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/7304/b7db8b46113d29fce32b120125d1a8042aa5d8b15e2b0f18a27c124136ab.JPG",
  "sort": 790
 },
 {
  "code": "S11",
  "shelf": "storage",
  "name": "라벨 프린터",
  "line": "수납함과 서랍에 이름표를 붙여 가족 모두 찾기 쉽게 해요.",
  "checks": [
   "휴대전화 앱 연결 여부",
   "테이프 폭과 값",
   "한글 지원"
  ],
  "guides": [
   "H39"
  ],
  "kw": "라벨프린터",
  "link": "https://link.coupang.com/a/jygJyjfXau",
  "slink": "https://link.coupang.com/a/jygJOCHi3w",
  "ptitle": "엡손 라벨프린터기 LW-K200BL, 파랑, 1개",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1744174732870900-39cda998-8302-4622-94e2-37dcf447700a.jpg",
  "sort": 800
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
  "sort": 810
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
  "sort": 820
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
  "sort": 830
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
  "sort": 840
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
  "sort": 850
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
  "sort": 860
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
  "sort": 870
 },
 {
  "code": "O8",
  "shelf": "outing",
  "name": "아기 카시트",
  "line": "차에 탈 때 아기 몸무게·키에 맞는 카시트가 필요해요.",
  "checks": [
   "KC 인증과 아이 키·몸무게 기준",
   "차에 ISOFIX가 있는지",
   "설치는 설명서대로, 앞좌석은 피하기"
  ],
  "guides": [
   "S81"
  ],
  "kw": "아기 카시트 isofix",
  "link": "https://link.coupang.com/a/jygONezvzg",
  "slink": "https://link.coupang.com/a/jygO21ip3I",
  "ptitle": "에어보스 신생아 다기능 인펜트 바구니 카시트, 소피스토그레이",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/prod/c0b0296a-7910-463e-b269-9ff29ff51a5c_fixing_v2.png",
  "sort": 880
 },
 {
  "code": "O9",
  "shelf": "outing",
  "name": "아이 빨대 텀블러",
  "line": "외출할 때 아이 물을 챙기는 보온·보냉 컵이에요.",
  "checks": [
   "빨대와 뚜껑을 분해해 씻을 수 있는지",
   "아이가 혼자 여는지",
   "뜨거운 음료는 넣지 않기"
  ],
  "guides": [],
  "kw": "어린이 보온병 빨대",
  "link": "https://link.coupang.com/a/jygRczCFY4",
  "slink": "https://link.coupang.com/a/jygRsuRyns",
  "ptitle": "마더케이 허그 스테인리스 빨대컵, 350ml, 1개, 민트",
  "pimg": "https://thumbnail14.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/137873059261615-e1070bd8-c2a5-495f-bb62-b78e8f20242e.jpg",
  "sort": 890
 },
 {
  "code": "O10",
  "shelf": "outing",
  "name": "방수 돗자리",
  "line": "공원 나들이와 캠핑에 깔고 앉아요.",
  "checks": [
   "펼친 크기와 인원",
   "접었을 때 크기",
   "바닥 방수 면"
  ],
  "guides": [
   "H34"
  ],
  "kw": "방수 돗자리",
  "link": "https://link.coupang.com/a/jygPYNv37s",
  "slink": "https://link.coupang.com/a/jygQeET9Fs",
  "ptitle": "슴스다 다용도 휴대용 체크 방수 돗자리, 그린",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/408959248489967-77ecce50-9821-4f60-b31a-3d8282e7d47b.jpg",
  "sort": 900
 },
 {
  "code": "O11",
  "shelf": "outing",
  "name": "걸이형 세면 파우치",
  "line": "숙소 욕실에 걸어 두고 세면도구를 꺼내 써요.",
  "checks": [
   "걸이 고리",
   "방수 안감",
   "비행기 액체 반입 기준(100ml 이하 용기)"
  ],
  "guides": [
   "H68"
  ],
  "kw": "여행용 세면 파우치 걸이형",
  "link": "https://link.coupang.com/a/jygRNHrQGW",
  "slink": "https://link.coupang.com/a/jygR3ehdTN",
  "ptitle": "아리코 여행용 벽걸이 세면도구 정리 파우치",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/5604/6f71e1cc9edf7d7d0b57cad6ea81dd4d30985dc69655287913dfabfc345c.jpg",
  "sort": 910
 },
 {
  "code": "O12",
  "shelf": "outing",
  "name": "아기띠",
  "line": "아기를 안고 다닐 때 팔과 허리 부담을 덜어 줘요.",
  "checks": [
   "아기 월령·몸무게 기준",
   "허리·어깨 패드",
   "세탁 방법"
  ],
  "guides": [
   "H66"
  ],
  "kw": "아기띠",
  "link": "https://link.coupang.com/a/jygSpanqeq",
  "slink": "https://link.coupang.com/a/jygSEPyLbE",
  "ptitle": "케라타 신생아 메쉬형 슬링 아기띠, 다크네이비",
  "pimg": "https://t1a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/stage/manual/853f73c1-0733-496e-87ac-b22c35ed65b5_1783471943601_1793174780612.jpeg",
  "sort": 920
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
  "sort": 930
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
  "sort": 940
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
  "sort": 950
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
  "sort": 960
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
  "sort": 970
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
  "sort": 980
 },
 {
  "code": "P7",
  "shelf": "parents",
  "name": "미끄럼방지 테이프",
  "line": "욕실 바닥이나 계단 끝에 붙여 미끄러짐을 줄여요.",
  "checks": [
   "붙일 곳(욕실·계단)에 맞는 재질",
   "폭과 길이",
   "떼어 낼 때 자국"
  ],
  "guides": [
   "H79"
  ],
  "kw": "미끄럼방지 테이프",
  "link": "https://link.coupang.com/a/jygSZSSuSi",
  "slink": "https://link.coupang.com/a/jygTfDpbLo",
  "ptitle": "다다 미끄럼방지 테이프 그레이 50mm x 5m, 2개",
  "pimg": "https://thumbnail5.coupangcdn.com/thumbnails/remote/212x212ex/image/rs_quotation_api/kbqsam7a/85bc8fc2cc4c43a8a8d62befd0f1f5c3.jpg",
  "sort": 990
 },
 {
  "code": "P8",
  "shelf": "parents",
  "name": "욕실 의자",
  "line": "씻을 때 앉을 수 있는 미끄럼 방지 의자예요.",
  "checks": [
   "다리 미끄럼 방지",
   "앉는 높이",
   "손잡이가 필요한지"
  ],
  "guides": [
   "H79"
  ],
  "kw": "목욕 의자 미끄럼방지",
  "link": "https://link.coupang.com/a/jygUFr13LM",
  "slink": "https://link.coupang.com/a/jygUVcLMlM",
  "ptitle": "쏠트홍 미끄럼방지 발디딤대 욕실 의자, 살구색",
  "pimg": "https://thumbnail11.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/276351285023061-303240d8-2edd-4b32-9e3b-932e1bb27e53.jpg",
  "sort": 1000
 },
 {
  "code": "P9",
  "shelf": "parents",
  "name": "큰 글씨 달력",
  "line": "병원 예약과 가족 일정을 크게 적어 두는 달력이에요.",
  "checks": [
   "글씨 크기",
   "메모 칸",
   "걸어 둘 자리"
  ],
  "guides": [
   "H29"
  ],
  "kw": "큰글씨 달력 2027",
  "link": "https://link.coupang.com/a/jygVgdShzg",
  "slink": "https://link.coupang.com/a/jygVv2RY6e",
  "ptitle": "2027년 대형 벽걸이 달력 2절 큰글자 캘린더, 1개",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/d05f/a6909c506ebea79c767309debb64299b49756d68a4db25b725722778c150.jpg",
  "sort": 1010
 },
 {
  "code": "T1",
  "shelf": "trend",
  "name": "에어프라이어 실리콘 용기",
  "line": "기름과 부스러기가 바스켓에 떨어지지 않아 설거지가 줄어요.",
  "checks": [
   "바스켓 크기에 맞는지",
   "내열 온도 표시",
   "식기세척기에 넣어도 되는지"
  ],
  "guides": [
   "H45"
  ],
  "kw": "에어프라이어 실리콘 용기",
  "link": "https://link.coupang.com/a/jyf1SUKx4u",
  "slink": "https://link.coupang.com/a/jyf176vXKS",
  "ptitle": "인콕 실리콘 에어프라이어 용기, 크림베이지, 1개",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/8d23/9d2924d86f8d2ab9e9a19f611e97b7f054985055664567358a9aa5aa105d.jpg",
  "sort": 1020
 },
 {
  "code": "T2",
  "shelf": "trend",
  "name": "에어프라이어 종이호일",
  "line": "한 번 쓰고 버리는 바스켓용 종이예요.",
  "checks": [
   "바스켓 지름에 맞는 크기",
   "내열 온도",
   "예열 때 빈 종이만 넣지 않기(날려서 열선에 닿을 수 있어요)"
  ],
  "guides": [],
  "kw": "에어프라이어 종이호일",
  "link": "https://link.coupang.com/a/jyf2YRUXQq",
  "slink": "https://link.coupang.com/a/jyf3eM7AEm",
  "ptitle": "코멧 에어프라이어 종이호일 대형 23cm, 150개입, 1개",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/63106781558177-dcdbb273-8f35-4fdb-b614-1ace39e72595.jpg",
  "sort": 1030
 },
 {
  "code": "T3",
  "shelf": "trend",
  "name": "무선 핸디 청소기",
  "line": "식탁 밑 부스러기나 차 안을 빨리 치울 때 써요.",
  "checks": [
   "사용 시간과 충전 방식",
   "먼지통 비우기",
   "필터 같은 소모품을 따로 살 수 있는지"
  ],
  "guides": [
   "H80"
  ],
  "kw": "무선 핸디 청소기",
  "link": "https://link.coupang.com/a/jyf3z8cbvw",
  "slink": "https://link.coupang.com/a/jyf3Qn6SjI",
  "ptitle": "클래파 DC모터 미니 핸디형 무선청소기, 그레이, BVC-H10",
  "pimg": "https://t2c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/3639/ea5fa8ffecb7dd80693a5e90db3c6a8a0ec430028ea7158871c126419a09.jpg",
  "sort": 1040
 },
 {
  "code": "T4",
  "shelf": "trend",
  "name": "로봇청소기",
  "line": "집을 비운 사이 바닥 먼지를 정리해 줘요.",
  "checks": [
   "넘을 수 있는 문턱 높이",
   "브러시·필터 같은 소모품 값과 구입처",
   "물걸레 기능이 필요한지"
  ],
  "guides": [
   "H80"
  ],
  "kw": "로봇청소기",
  "link": "https://link.coupang.com/a/jyf4bmcB76",
  "slink": "https://link.coupang.com/a/jyf4rfelnE",
  "ptitle": "틴도우 스마트 물걸레 로봇청소기 자동충전, 화이트, BR151",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5f31/005b73e6240a5805743489b06c0b2137ba667640182339b18779d5216705.jpg",
  "sort": 1050
 },
 {
  "code": "T5",
  "shelf": "trend",
  "name": "물걸레 겸용 무선청소기",
  "line": "흡입 청소와 물걸레를 한 대로 하고 싶을 때 봐요.",
  "checks": [
   "무게와 사용 시간",
   "물걸레 패드 세탁·교체 방식",
   "원목 마루에 써도 되는지"
  ],
  "guides": [
   "H80"
  ],
  "kw": "무선 물걸레 청소기",
  "link": "https://link.coupang.com/a/jyf4MBEPdI",
  "slink": "https://link.coupang.com/a/jyf42curkq",
  "ptitle": "디베아 차이슨 무선청소기 ALLNEW29000 + 물걸레 키트, 화이트",
  "pimg": "https://thumbnail14.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/a6a9/97b438df97b54f7b38a49288746a4ae1403587982ca60898c37a3760e330.jpg",
  "sort": 1060
 },
 {
  "code": "T6",
  "shelf": "trend",
  "name": "가습기",
  "line": "겨울에 실내가 건조할 때 써요. 결로가 생기는 집은 습도계를 같이 보세요.",
  "checks": [
   "물통 입구가 넓어 씻기 쉬운지",
   "가습 방식(초음파·가열·복합)",
   "매일 물을 갈고 말리기"
  ],
  "guides": [
   "H03"
  ],
  "kw": "가습기",
  "link": "https://link.coupang.com/a/jyf5TrnRRI",
  "slink": "https://link.coupang.com/a/jyf59ikYuq",
  "ptitle": "홈플래닛 초음파 가습기 4L, RD210/화이트",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/26159416953419-37907c07-742f-4851-af1e-1d2a176b996f.jpg",
  "sort": 1070
 },
 {
  "code": "T7",
  "shelf": "trend",
  "name": "전기포트",
  "line": "물을 빨리 끓여 차·분유 준비에 쓰는 포트예요.",
  "checks": [
   "물 닿는 안쪽 재질",
   "용량",
   "KC 표시와 빈 상태 가열 방지"
  ],
  "guides": [],
  "kw": "전기포트",
  "link": "https://link.coupang.com/a/jyf8O8YOg8",
  "slink": "https://link.coupang.com/a/jyf84J27q0",
  "ptitle": "필립스 3000 시리즈 무선 전기 주전자, HD9318/20",
  "pimg": "https://thumbnail5.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/7ee2/189c2a945b4cf40229b71a9b0fad53a8e1b874a7548600a6ab13664002ce.jpg",
  "sort": 1080
 },
 {
  "code": "T8",
  "shelf": "trend",
  "name": "핸드블렌더",
  "line": "수프, 이유식, 소스를 냄비째 갈 때 편해요.",
  "checks": [
   "다지기·거품기 부품 구성",
   "날 분리 세척",
   "소비전력"
  ],
  "guides": [],
  "kw": "핸드블렌더",
  "link": "https://link.coupang.com/a/jyf650eXjo",
  "slink": "https://link.coupang.com/a/jyf7lsgci4",
  "ptitle": "필립스 데일리 핸드블렌더 3000 시리즈 화이트, HR2520/00",
  "pimg": "https://thumbnail12.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/508560921304141-c3f4223f-35c6-40cf-944f-31cf995f761e.jpg",
  "sort": 1090
 },
 {
  "code": "T9",
  "shelf": "trend",
  "name": "스마트 플러그",
  "line": "휴대전화로 전원을 켜고 끄거나 예약할 수 있어요.",
  "checks": [
   "허용 전력(W)과 KC 표시",
   "쓰는 앱과 와이파이 방식",
   "전열기는 제품 설명서가 허용할 때만"
  ],
  "guides": [
   "H52"
  ],
  "kw": "스마트 플러그",
  "link": "https://link.coupang.com/a/jyf7Lv9SUK",
  "slink": "https://link.coupang.com/a/jyf70k37Rc",
  "ptitle": "타포 미니 스마트 Wi-Fi 플러그, 72mm, 1개",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/376140708833107-c4f3889b-f2b2-4bde-927c-3487541641cc.jpg",
  "sort": 1100
 },
 {
  "code": "T10",
  "shelf": "trend",
  "name": "분실방지 스마트태그",
  "line": "열쇠·가방·캐리어에 달아 두면 위치를 찾기 쉬워요.",
  "checks": [
   "내 휴대전화(갤럭시·아이폰)와 맞는지",
   "배터리 교체 방식",
   "다른 사람 물건 추적에는 쓰지 않기"
  ],
  "guides": [
   "H68"
  ],
  "kw": "스마트태그",
  "link": "https://link.coupang.com/a/jygcBJ2Cuy",
  "slink": "https://link.coupang.com/a/jygcTikOEm",
  "ptitle": "삼성전자 갤럭시 스마트태그2 위치 추적기, 블랙, 1개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/8c38/4e3a3ec4928816048da2d5873d575fe0286bbf4052c0965a77e71dc0166a.jpg",
  "sort": 1110
 },
 {
  "code": "T11",
  "shelf": "trend",
  "name": "대용량 손잡이 텀블러",
  "line": "물을 자주 마시려고 크고 손잡이 달린 텀블러를 많이 찾아요.",
  "checks": [
   "보온·보냉 표시 시간",
   "뚜껑과 빨대를 분해해 씻을 수 있는지",
   "차 컵홀더에 들어가는 지름"
  ],
  "guides": [],
  "kw": "대용량 텀블러 손잡이",
  "link": "https://link.coupang.com/a/jyf94onFUO",
  "slink": "https://link.coupang.com/a/jygaj68cAm",
  "ptitle": "허니앤버니 대용량 스텐 보온 보냉 빨대 손잡이 텀블러, 1100ml",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5772/652b298c36514c4650dcda53b436a3ee0ec287eb37244038229f45ef5518.png",
  "sort": 1120
 },
 {
  "code": "T12",
  "shelf": "trend",
  "name": "접이식 장바구니 카트",
  "line": "장 볼 때 무거운 짐을 끌고 오기 편해요.",
  "checks": [
   "접었을 때 크기",
   "바퀴 크기(계단·턱)",
   "견디는 무게"
  ],
  "guides": [
   "H25"
  ],
  "kw": "접이식 장바구니 카트",
  "link": "https://link.coupang.com/a/jygaJ5bUrc",
  "slink": "https://link.coupang.com/a/jyga0XaHK0",
  "ptitle": "홈플래닛 접이식 다용도 쇼핑카트 대형, 블랙, 1개",
  "pimg": "https://t3c.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/722e/df0aebbe06923174e14630a4a94a4a1dd763325359ad26a3e20c65a4de66.jpg",
  "sort": 1130
 },
 {
  "code": "T13",
  "shelf": "trend",
  "name": "3in1 무선충전기",
  "line": "휴대전화, 이어폰, 시계를 한자리에서 충전해요.",
  "checks": [
   "가진 기기와 맞는지(맥세이프·갤럭시)",
   "어댑터 포함 여부와 출력(W)",
   "KC 표시"
  ],
  "guides": [],
  "kw": "3in1 무선충전기",
  "link": "https://link.coupang.com/a/jygdgeclNY",
  "slink": "https://link.coupang.com/a/jygdvbu48i",
  "ptitle": "만렙 3in1 맥세이프 무선충전기 거치대, 화이트, 1개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/288316885366183-dfb3ea5c-67bf-4db2-9944-bba89a6ca27a.jpg",
  "sort": 1140
 },
 {
  "code": "T14",
  "shelf": "trend",
  "name": "오일 스프레이",
  "line": "기름을 얇게 뿌려 에어프라이어·팬 요리에 써요.",
  "checks": [
   "유리·스테인리스 재질",
   "분사구를 씻기 쉬운지",
   "용량"
  ],
  "guides": [],
  "kw": "오일 스프레이 공병",
  "link": "https://link.coupang.com/a/jygdQsQDIa",
  "slink": "https://link.coupang.com/a/jygd59afJc",
  "ptitle": "존글로벌 투웨이 오일 스프레이 밀폐 유리병, 470ml, 2개",
  "pimg": "https://t2c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/156677b7-dd58-4ada-bd03-10542e62826c3075234195828368465.png",
  "sort": 1150
 },
 {
  "code": "T15",
  "shelf": "trend",
  "name": "미니 제습기",
  "line": "옷장, 욕실, 작은 방 습기를 줄일 때 써요.",
  "checks": [
   "하루 제습량(L)",
   "물통 크기와 비우기",
   "소음"
  ],
  "guides": [
   "H03",
   "H15"
  ],
  "kw": "미니 제습기",
  "link": "https://link.coupang.com/a/jygesSY9T2",
  "slink": "https://link.coupang.com/a/jygeG2amI0",
  "ptitle": "펠티어 방식 1.8L 미니 제습기 DB-DH7",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/b3f2/06e0461906e2f6bf2829ab6cf281c1cb47afa1a88a0daf21ad9d882ffa57.jpg",
  "sort": 1160
 },
 {
  "code": "T16",
  "shelf": "trend",
  "name": "에어프라이어",
  "line": "기름을 적게 쓰는 조리 가전이에요. 놓을 자리와 바스켓 크기를 먼저 보세요.",
  "checks": [
   "용량(L)과 놓을 자리",
   "바스켓을 씻기 쉬운지",
   "KC 표시와 소비전력"
  ],
  "guides": [
   "H80"
  ],
  "kw": "에어프라이어",
  "link": "https://link.coupang.com/a/jygVQ2g8se",
  "slink": "https://link.coupang.com/a/jygV6SKvFk",
  "ptitle": "OYEAH 저소음 에어프라이어 4.5L AF-4501, 블랙",
  "pimg": "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/9cb9/b8e5c0b747855ab53aedd3d7edfd4916ce6fc392175efb740df2a20c91b3.jpg",
  "sort": 1170
 },
 {
  "code": "T17",
  "shelf": "trend",
  "name": "음식물 처리기",
  "line": "음식물 쓰레기를 말리거나 갈아 부피를 줄여 줘요.",
  "checks": [
   "처리 방식(건조·분쇄·미생물)",
   "필터 같은 소모품 값",
   "우리 동네 배출 방법(처리물 버리는 곳)"
  ],
  "guides": [
   "H47"
  ],
  "kw": "음식물처리기",
  "link": "https://link.coupang.com/a/jygWr76SkK",
  "slink": "https://link.coupang.com/a/jygWIEPOLs",
  "ptitle": "미닉스 더 플렌더 PRO 음식물 처리기 가정용, MNFD-120G, 그레이지",
  "pimg": "https://thumbnail14.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2025/03/18/12/0/fe96ba38-6a37-4d28-b487-563609bf0a1b.jpg",
  "sort": 1180
 },
 {
  "code": "D1",
  "shelf": "daily",
  "name": "화장지",
  "line": "자주 사는 생필품이라 한 롤 길이와 겹 수로 비교하면 차이가 보여요.",
  "checks": [
   "한 롤 길이(m)와 겹 수",
   "1m당 가격",
   "보관할 자리"
  ],
  "guides": [
   "H07"
  ],
  "kw": "3겹 화장지 30롤",
  "link": "https://link.coupang.com/a/jyfPE2TEkK",
  "slink": "https://link.coupang.com/a/jyfPU6jfBl",
  "ptitle": "코멧 순백 3겹 라벤더 바닐라 롤화장지, 30m, 30개입, 1개",
  "pimg": "https://thumbnail9.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/16410130977344-449f81df-4e44-485e-af90-dc92159e4165.jpg",
  "sort": 1190
 },
 {
  "code": "D2",
  "shelf": "daily",
  "name": "키친타월",
  "line": "기름 닦기와 물기 빼기에 자주 쓰는 소모품이에요.",
  "checks": [
   "한 롤 매수와 크기",
   "겹 수와 두께",
   "1장당 가격"
  ],
  "guides": [
   "H07"
  ],
  "kw": "키친타월",
  "link": "https://link.coupang.com/a/jyfQfUzQS4",
  "slink": "https://link.coupang.com/a/jyfQvPOJhs",
  "ptitle": "코멧 깨끗한 천연펄프 2겹 키친타월 150매, 8롤, 1개",
  "pimg": "https://thumbnail1.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/77501536142093-e3d45edd-9f61-4817-9073-b527fca4280f.png",
  "sort": 1200
 },
 {
  "code": "D3",
  "shelf": "daily",
  "name": "주방세제",
  "line": "설거지 세제예요. 과일·채소 세척에도 쓰려면 1종 표시를 확인하세요.",
  "checks": [
   "1종(과일·채소 가능)인지 2종인지",
   "리필형인지",
   "권장 사용량"
  ],
  "guides": [
   "H46"
  ],
  "kw": "주방세제 리필",
  "link": "https://link.coupang.com/a/jyfUndIzPU",
  "slink": "https://link.coupang.com/a/jyfUBPR4vY",
  "ptitle": "참그린 레몬 녹차 뽀드득 어드밴스 주방세제 리필, 1.2L, 3개",
  "pimg": "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/47368551150783-d970632c-41fd-4dcd-ba09-982713d25c5f.jpg",
  "sort": 1210
 },
 {
  "code": "D4",
  "shelf": "daily",
  "name": "액체 세탁세제",
  "line": "날마다 쓰는 세탁세제예요. 많이 넣는다고 더 깨끗해지지 않아요.",
  "checks": [
   "드럼·일반 겸용 표시",
   "권장 사용량과 1회당 가격",
   "향이 있는지"
  ],
  "guides": [
   "H16"
  ],
  "kw": "액체세제 리필 드럼 겸용",
  "link": "https://link.coupang.com/a/jyfUWXNdT2",
  "slink": "https://link.coupang.com/a/jyfVc4lNUy",
  "ptitle": "퍼실 딥클린 라벤더젤 겸용 액상세제 리필, 2L, 3개",
  "pimg": "https://thumbnail11.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/c918/869b0abb636040c3e1ddbc7b7a6850bc21f48201d1732e0730413190afb8.png",
  "sort": 1220
 },
 {
  "code": "D5",
  "shelf": "daily",
  "name": "섬유유연제",
  "line": "수건과 옷을 부드럽게 할 때 써요.",
  "checks": [
   "옷 세탁 표시에서 유연제를 써도 되는지(기능성 의류 주의)",
   "향의 세기",
   "리필형인지"
  ],
  "guides": [
   "H17"
  ],
  "kw": "섬유유연제 리필",
  "link": "https://link.coupang.com/a/jyfVx7kLlc",
  "slink": "https://link.coupang.com/a/jyfVNKFRxA",
  "ptitle": "피죤 레귤러 섬유유연제 핑크로즈 리필, 2.1L, 3개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/857565455509642-4add1336-c417-48c2-863a-0a10a3f0cecc.jpg",
  "sort": 1230
 },
 {
  "code": "D6",
  "shelf": "daily",
  "name": "수세미",
  "line": "그릇 재질에 맞는 거칠기를 고르고, 용도별로 나눠 써요.",
  "checks": [
   "코팅 팬에는 긁힘 적은 면",
   "설거지용·청소용 색 나누기",
   "바꿔 쓸 때를 정해 두기"
  ],
  "guides": [
   "H46"
  ],
  "kw": "수세미",
  "link": "https://link.coupang.com/a/jyfSWz8HYW",
  "slink": "https://link.coupang.com/a/jyfTcBk96G",
  "ptitle": "스카치브라이트 베이직 제로 스크래치 스펀지 수세미, 8개입, 1개",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/374857959409947-07e13cd2-bf10-4480-81b1-e7c748917fa7.jpg",
  "sort": 1240
 },
 {
  "code": "D7",
  "shelf": "daily",
  "name": "일회용 위생장갑",
  "line": "날고기를 만지거나 김치를 버무릴 때 써요.",
  "checks": [
   "식품용 표시",
   "재질과 두께",
   "손 크기에 맞는지"
  ],
  "guides": [
   "H46"
  ],
  "kw": "일회용 위생장갑",
  "link": "https://link.coupang.com/a/jyfV8FTKYm",
  "slink": "https://link.coupang.com/a/jyfWo1HkCi",
  "ptitle": "코멧 도톰한 엠보싱 위생장갑, 500개입, 1개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/2671/5a372705a64e09b63f9811e855d442f3d3558a668e7d49129ec7eda472d5.jpg",
  "sort": 1250
 },
 {
  "code": "D8",
  "shelf": "daily",
  "name": "위생 랩",
  "line": "남은 음식을 덮어 냉장 보관할 때 써요.",
  "checks": [
   "전자레인지 사용 가능 온도 표시",
   "폭과 길이",
   "자르는 날 위치"
  ],
  "guides": [
   "H04"
  ],
  "kw": "위생랩",
  "link": "https://link.coupang.com/a/jyfXcq9Xk4",
  "slink": "https://link.coupang.com/a/jyfXrlP8Dc",
  "ptitle": "크린랩 위생랩, 100m, 1개",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/41fd/193ab43cef71fe6086cab6ec17d5d8243d3b38df936539c008c60bbc6c89.jpg",
  "sort": 1260
 },
 {
  "code": "D9",
  "shelf": "daily",
  "name": "쿠킹호일",
  "line": "굽거나 싸서 조리할 때 쓰는 알루미늄 호일이에요.",
  "checks": [
   "폭과 길이",
   "두께",
   "짜거나 신 음식은 오래 닿게 두지 않기"
  ],
  "guides": [],
  "kw": "쿠킹호일",
  "link": "https://link.coupang.com/a/jyfXMWBmxw",
  "slink": "https://link.coupang.com/a/jyfX2Ae6RU",
  "ptitle": "삼아삭스호일 e 쿠킹호일, 30m, 1개",
  "pimg": "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/fbb3/ee1372d5b4d37a76b991a55dd9dcce28ed86cdd2f419d27837a91d2df9fc.jpg",
  "sort": 1270
 },
 {
  "code": "D10",
  "shelf": "daily",
  "name": "위생롤백",
  "line": "식재료를 나눠 담거나 냉장고에 넣을 때 써요.",
  "checks": [
   "식품용 표시",
   "크기",
   "한 장씩 떼기 쉬운 롤형인지"
  ],
  "guides": [
   "H04"
  ],
  "kw": "위생백 롤",
  "link": "https://link.coupang.com/a/jyfZ5C9Ooe",
  "slink": "https://link.coupang.com/a/jyf0k4jcZM",
  "ptitle": "코멧 위생롤백, 대(L), 500개입, 1개",
  "pimg": "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/902628326994050-d36477e7-6dcf-4608-af3f-b065bd4ac147.jpg",
  "sort": 1280
 },
 {
  "code": "D11",
  "shelf": "daily",
  "name": "생수 2L",
  "line": "물이 무거워 배송으로 많이 사는 품목이에요.",
  "checks": [
   "묶음 개수와 1L당 가격",
   "무라벨이면 분리배출이 쉬워요",
   "직사광선 없는 곳에 보관"
  ],
  "guides": [
   "H07"
  ],
  "kw": "생수 2L",
  "link": "https://link.coupang.com/a/jyfYZqAmHc",
  "slink": "https://link.coupang.com/a/jyfZfeCIRo",
  "ptitle": "스파클 무라벨 생수, 2L, 24개",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/c49e/45b6caafb5cd114e5e2220d420fc54e1ab82766a1c2715a99060891d831e.jpg",
  "sort": 1290
 },
 {
  "code": "D12",
  "shelf": "daily",
  "name": "즉석밥",
  "line": "밥하기 어려운 날을 위해 쟁여 두는 품목이에요.",
  "checks": [
   "1개 용량(g)",
   "전자레인지 데우는 시간",
   "개당 가격"
  ],
  "guides": [
   "H07"
  ],
  "kw": "즉석밥 210g",
  "link": "https://link.coupang.com/a/jyf0GxhgUm",
  "slink": "https://link.coupang.com/a/jyf0Wq0gaj",
  "ptitle": "오뚜기 흰밥, 210g, 12개",
  "pimg": "https://t4c.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/609f/2a16b027330af1bc54cc37669c6c5602d19e5e1cd5465789acd4fc9210d1.jpg",
  "sort": 1300
 },
 {
  "code": "D13",
  "shelf": "daily",
  "name": "AA 건전지",
  "line": "리모컨, 장난감, 온습도계에 두루 쓰여요.",
  "checks": [
   "알카라인인지",
   "사용권장기한",
   "다 쓴 건전지는 전용 수거함으로"
  ],
  "guides": [
   "H49"
  ],
  "kw": "AA 건전지 대용량",
  "link": "https://link.coupang.com/a/jyf1henhro",
  "slink": "https://link.coupang.com/a/jyf1xal0JU",
  "ptitle": "듀라셀 알카라인 AA 건전지, 20개입, 1개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/943896774536058-084f28ad-2c21-4ee4-bcc0-e6912a06198e.jpg",
  "sort": 1310
 },
 {
  "code": "D14",
  "shelf": "daily",
  "name": "물티슈",
  "line": "식탁과 손을 닦는 일상용 물티슈예요.",
  "checks": [
   "캡형인지, 리필형인지",
   "한 장당 가격",
   "전성분 표시"
  ],
  "guides": [
   "H07"
  ],
  "kw": "물티슈 대용량 캡형",
  "link": "https://link.coupang.com/a/jygYLbjyyO",
  "slink": "https://link.coupang.com/a/jygY0XARLF",
  "ptitle": "시치미 쓱 데일리 물티슈 캡형, 50g, 100매, 20개",
  "pimg": "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/29bf/452157b5d33fa8fcf93bf57f3ddf0957d79e08aa5824e8ba188ee370bcc6.jpg",
  "sort": 1320
 },
 {
  "code": "D15",
  "shelf": "daily",
  "name": "식기세척기 세제",
  "line": "식기세척기 전용 세제예요. 일반 주방세제를 넣으면 거품이 넘쳐요.",
  "checks": [
   "식기세척기용 표시",
   "타블렛·가루·액상 형태",
   "1회당 가격"
  ],
  "guides": [
   "H45"
  ],
  "kw": "식기세척기 세제",
  "link": "https://link.coupang.com/a/jygZmtl216",
  "slink": "https://link.coupang.com/a/jygZD5QqEC",
  "ptitle": "자연퐁 스팀워시 식기세척기용 세제 55입, 550g, 1개",
  "pimg": "https://t2c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/254652600128914-5d231f80-d2a1-4992-b6db-c48f3eb547d1.jpg",
  "sort": 1330
 },
 {
  "code": "A1",
  "shelf": "kids",
  "name": "큰 블록",
  "line": "손이 작은 아이도 끼우고 빼기 쉬운 큰 블록이에요.",
  "checks": [
   "사용 연령 표시",
   "KC 인증",
   "담아 둘 통"
  ],
  "guides": [
   "H33"
  ],
  "kw": "듀플로",
  "link": "https://link.coupang.com/a/jygiz9cg68",
  "slink": "https://link.coupang.com/a/jygiPNDUKO",
  "ptitle": "레고 듀플로 브릭 박스 10913, 혼합 색상, 1개",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2525950283959017-595e7389-14f2-47fc-a763-ea4d286244c8.jpg",
  "sort": 1340
 },
 {
  "code": "A2",
  "shelf": "kids",
  "name": "자석 블록",
  "line": "붙였다 떼며 모양을 만드는 블록이에요.",
  "checks": [
   "사용 연령과 KC 인증",
   "자석이 빠지지 않게 마감됐는지",
   "깨진 조각은 바로 치우기"
  ],
  "guides": [
   "H33"
  ],
  "kw": "자석 블록",
  "link": "https://link.coupang.com/a/jygjaN2eqq",
  "slink": "https://link.coupang.com/a/jygjqPrAMC",
  "ptitle": "미마루 미니 자석블록 휴대용 틴케이스 42pcs, 혼합색상, 1세트",
  "pimg": "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/d5e9/3281f6bdb1d2308736ec8e7ff08281352d078789356b0c3f8e08381cc3f9.jpg",
  "sort": 1350
 },
 {
  "code": "A3",
  "shelf": "kids",
  "name": "원목 퍼즐",
  "line": "꼭지를 잡고 끼우는 첫 퍼즐이에요.",
  "checks": [
   "조각 수와 연령",
   "조각 크기(입에 넣지 않게)",
   "보관 상자"
  ],
  "guides": [
   "H33"
  ],
  "kw": "유아 원목 퍼즐",
  "link": "https://link.coupang.com/a/jygjMth9xc",
  "slink": "https://link.coupang.com/a/jygj153jEG",
  "ptitle": "고려베이비 동물 숫자 원목 꼭지퍼즐, 1개, 10피스",
  "pimg": "https://thumbnail2.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/206d/e9e7af3f7e46ef7150b15dfff6ca51713a8914aa5f54a2aa591ee8d9a8f5.jpg",
  "sort": 1360
 },
 {
  "code": "A4",
  "shelf": "kids",
  "name": "손에 덜 묻는 크레용",
  "line": "처음 그림 그리는 아이가 쓰기 좋은 크레용이에요.",
  "checks": [
   "어린이용품 KC 표시",
   "손에 묻어나는 정도",
   "입학 준비물이라면 학교 안내 먼저"
  ],
  "guides": [
   "H36"
  ],
  "kw": "유아 크레파스",
  "link": "https://link.coupang.com/a/jyghcLUvv2",
  "slink": "https://link.coupang.com/a/jyghsK7LJk",
  "ptitle": "동아 노랑병아리 손에 묻지않는 크레용 세트, 12색, 2개",
  "pimg": "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/09d89583-14d7-4bcd-b6ed-48f4a4aa538e17603177069857459105.png",
  "sort": 1370
 },
 {
  "code": "A5",
  "shelf": "kids",
  "name": "스케치북",
  "line": "그림 그리기와 만들기에 두루 써요.",
  "checks": [
   "크기(4절·8절)",
   "종이 두께(g)",
   "장수"
  ],
  "guides": [],
  "kw": "스케치북",
  "link": "https://link.coupang.com/a/jygknssKuO",
  "slink": "https://link.coupang.com/a/jygkDgTnd6",
  "ptitle": "탐사 스케치북 도화지 130g 8절, 125매",
  "pimg": "https://thumbnail2.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/4d65/f7aee54bc4832cf6928cb3e6a9044c27832418aa4d5d9e8b179b9af20099.jpg",
  "sort": 1380
 },
 {
  "code": "A6",
  "shelf": "kids",
  "name": "전면 책장",
  "line": "그림책 표지가 보이게 꽂아 아이가 직접 고르게 해요.",
  "checks": [
   "넘어지지 않게 벽에 고정",
   "아이 키에 맞는 높이",
   "표지가 보이는 칸 수"
  ],
  "guides": [
   "H33"
  ],
  "kw": "유아 전면 책장",
  "link": "https://link.coupang.com/a/jygol81a44",
  "slink": "https://link.coupang.com/a/jygoBWnYJg",
  "ptitle": "BeneBene 쁘띠 선인장 유아 아기 전면책장 정리대, 그레이, 3단",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/stage/manual/3be69836564f5f4e585e4e0d5da44319987ecb201165463367f2f4c08ba7_1757304300271.jpg",
  "sort": 1390
 },
 {
  "code": "A7",
  "shelf": "kids",
  "name": "이유식 보관용기",
  "line": "이유식을 한 번 먹을 만큼 나눠 얼려 둘 때 써요.",
  "checks": [
   "냉동·전자레인지 사용 표시",
   "눈금",
   "뚜껑이 꼭 닫히는지"
  ],
  "guides": [
   "H04"
  ],
  "kw": "이유식 보관용기",
  "link": "https://link.coupang.com/a/jygl4xr3VA",
  "slink": "https://link.coupang.com/a/jygmkoP9tA",
  "ptitle": "락앤락 바로한끼 이유식 원형 보관용기, 230ml, 라이트핑크, 3개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/155298035342028-0930420e-f71d-4643-b347-ad8e974335f8.jpg",
  "sort": 1400
 },
 {
  "code": "A8",
  "shelf": "kids",
  "name": "아기 빨대컵",
  "line": "젖병에서 컵으로 넘어갈 때 쓰는 컵이에요.",
  "checks": [
   "빨대를 분해해 씻을 수 있는지",
   "손잡이",
   "사용 개월 수"
  ],
  "guides": [],
  "kw": "아기 빨대컵",
  "link": "https://link.coupang.com/a/jygmFxx9a0",
  "slink": "https://link.coupang.com/a/jygmU8tvbg",
  "ptitle": "그로미미 PPSU 유아용 빨대컵, 200ml, 1개, 스윗피치",
  "pimg": "https://t2c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/182011772581069-b56bece7-6fd1-462e-84f8-b674438e7cbe.jpg",
  "sort": 1410
 },
 {
  "code": "A9",
  "shelf": "kids",
  "name": "유아 식탁의자",
  "line": "아이가 식탁에 앉아 같이 먹을 수 있게 해 줘요.",
  "checks": [
   "안전벨트 형태",
   "우리 식탁 높이에 맞는지",
   "트레이를 떼어 씻을 수 있는지"
  ],
  "guides": [],
  "kw": "아기 식탁의자",
  "link": "https://link.coupang.com/a/jygnggkHuu",
  "slink": "https://link.coupang.com/a/jygnvYv9mm",
  "ptitle": "아가드 아이슬라이드 유아식탁의자 하이체어, 베이지",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/175145939372448-462dc74d-bea4-447d-9a10-c291f7f0f2ee.jpg",
  "sort": 1420
 },
 {
  "code": "A10",
  "shelf": "kids",
  "name": "실리콘 턱받이",
  "line": "흘린 음식을 받아 주는 주머니형 턱받이예요.",
  "checks": [
   "목둘레 조절",
   "음식받이 주머니",
   "씻고 말리기 쉬운지"
  ],
  "guides": [],
  "kw": "실리콘 턱받이",
  "link": "https://link.coupang.com/a/jygoW2nz6y",
  "slink": "https://link.coupang.com/a/jygpcNJo1A",
  "ptitle": "프로미스 실리콘 턱받이, 다이노, 1개입, 1개",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2020/09/23/20/2/c9ef12cd-7213-4fc4-b397-10ad88f8a750.jpg",
  "sort": 1430
 },
 {
  "code": "A11",
  "shelf": "kids",
  "name": "유아 식판",
  "line": "반찬을 칸마다 나눠 담는 식판이에요.",
  "checks": [
   "전자레인지·식기세척기 사용",
   "칸 구성과 깊이",
   "미끄럼 방지 바닥"
  ],
  "guides": [
   "H45"
  ],
  "kw": "유아 식판",
  "link": "https://link.coupang.com/a/jygpxRCdvU",
  "slink": "https://link.coupang.com/a/jygpNFb2Q0",
  "ptitle": "아띠래빗 국내제조 미끄럼방지 5구 깊은 에코젠 유아식판, 투명, 1개",
  "pimg": "https://thumbnail14.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/5618836874823709-9f5138a6-fa1c-40fc-a24a-c147ed819d25.jpg",
  "sort": 1440
 },
 {
  "code": "A12",
  "shelf": "kids",
  "name": "가족 보드게임",
  "line": "방학이나 주말에 가족이 둘러앉아 하기 좋은 게임이에요.",
  "checks": [
   "권장 나이와 인원",
   "한 판 시간",
   "규칙이 어렵지 않은지"
  ],
  "guides": [
   "H10"
  ],
  "kw": "가족 보드게임",
  "link": "https://link.coupang.com/a/jygp8Q9dXE",
  "slink": "https://link.coupang.com/a/jygqo9qovI",
  "ptitle": "코리아보드게임즈 아미고 할리갈리 순발력 게임, 1개",
  "pimg": "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/f72f/b5d406f6b6a0893a1960ec7ecbe72eaeae0fdbc1c0aa8dac1cddc82e2103.jpg",
  "sort": 1450
 }
];
