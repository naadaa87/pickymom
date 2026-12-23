// 픽키몰 첫 진열 (쿠팡 파트너스 링크)
// 2026-12-17~20 네 차례(1판 59가지, 2판 86가지, 3판 65가지, 4판 아이디어·SNS 화제·DIY·문구·셀프케어, 5판 틈새·수납 아이디어 등, 6판 차 안 아이디어템 등) 품목마다 같은 물건인지 확인하고 후기와 구성을 보고 예시 상품을 골랐어요.
// 4판의 일부는 쿠팡 인플루언서 스토어프론트(히든아이템)에서 찾은 상품을 우리 파트너스 링크로 다시 만든 것이에요.
// link: 예시 상품 링크, slink: 같은 검색어의 쿠팡 검색 결과 링크(다른 상품 비교용). 둘 다 파트너스 링크예요.
// 관리 화면에서 고친 품목은 판이 올라도 덮어쓰지 않아요.
export const MALL_SEED_VER = '7';
export const MALL_PICKED = '2026-12-20';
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
 },
 {
  "key": "food",
  "label": "장보기·간식",
  "line": "라면, 커피, 냉동식품처럼 자주 사는 먹거리",
  "intro": "묶음 크기보다 개당·100g당 가격으로 비교하고, 소비기한과 알레르기 표시를 같이 보세요. 다 먹기 전에 기한이 지나지 않을 만큼만 사는 게 결국 아끼는 길이에요.",
  "sit": "money"
 },
 {
  "key": "bath",
  "label": "욕실·위생용품",
  "line": "샴푸, 치약, 선크림처럼 가족이 같이 쓰는 것",
  "intro": "용량당 가격과 성분 표시를 먼저 보세요. 피부에 닿는 제품은 작은 용량으로 써 보고 맞으면 대용량으로 넘어가는 편이 안전해요.",
  "sit": "home"
 },
 {
  "key": "pet",
  "label": "반려동물",
  "line": "사료, 배변패드, 산책 용품",
  "intro": "강아지·고양이와 함께 사는 집에서 자주 사는 물건이에요. 나이와 몸집에 맞는지, 지금 먹는 사료와 바꿀 때는 천천히 섞어 바꾸는지 먼저 확인하세요.",
  "sit": "home"
 },
 {
  "key": "digital",
  "label": "집 가전·디지털",
  "line": "이어폰, 보조배터리, 공기청정기, 프린터",
  "intro": "가족이 함께 쓰는 가전과 디지털 기기예요. 지금 쓰는 기기와 호환되는지, KC 인증과 소모품 값, A/S 받는 곳을 먼저 보세요.",
  "sit": "home"
 },
 {
  "key": "idea",
  "label": "살림 아이디어템",
  "line": "작은 불편을 덜어 주는 기발한 물건",
  "intro": "아이디어 상품은 사진만 보고 고르면 실망하기 쉬워요. 크기와 재질, 후기 사진을 꼭 같이 보세요.",
  "sit": "home"
 },
 {
  "key": "viral",
  "label": "요즘 SNS에서 화제",
  "line": "릴스와 쇼츠에 자주 보이는 물건",
  "intro": "화제가 된 이유가 우리 집에도 맞는지, 영상에 안 나온 단점은 없는지 후기에서 한 번 더 보세요.",
  "sit": "home"
 },
 {
  "key": "diy",
  "label": "손으로 만드는 DIY 키트",
  "line": "뜨개, 비즈, 점토처럼 아이와 같이 만드는 것",
  "intro": "주말이나 방학에 아이와 같이, 혹은 혼자 쉬면서 만드는 키트예요. 사용 연령과 구성품, 완성까지 걸리는 시간을 먼저 보세요.",
  "sit": "school"
 },
 {
  "key": "stationery",
  "label": "공부·필기 아이디어 문구",
  "line": "안 부러지는 샤프, 지워지는 펜, 오답노트 스티커",
  "intro": "아이 공부와 어른 다이어리에 두루 쓰는 문구예요. 학교에서 쓸 물건은 학교 안내(소리 나는 물건, 칼날 등)를 먼저 확인하세요.",
  "sit": "school"
 },
 {
  "key": "beauty",
  "label": "요즘 뜨는 셀프케어",
  "line": "립밤, 풋케어, 앞머리 고데기 같은 작은 셀프케어 물건",
  "intro": "피부에 닿는 제품은 성분과 사용 방법을 먼저 보고, 처음엔 조금만 써 보세요.",
  "sit": "home"
 },
 {
  "key": "nook",
  "label": "틈새·수납 아이디어",
  "line": "싱크대 아래, 욕실장, 옷장 틈을 살리는 수납 물건",
  "intro": "작은 집일수록 틈새 수납이 살림을 바꿔요. 넣을 자리의 폭·깊이·높이를 줄자로 먼저 재고, 문이 닫히는지까지 확인하세요.",
  "sit": "home"
 },
 {
  "key": "car",
  "label": "차 안 아이디어템",
  "line": "문콕, 컵홀더, 눈 치우기처럼 차에서 생기는 작은 불편",
  "intro": "차에 쓰는 물건은 차종에 맞는지가 먼저예요. 운전 중 시야를 가리거나 조작이 필요한 물건은 세워 둔 상태에서만 쓰세요.",
  "sit": "trip"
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
  "guides": ["H03","H102"],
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
  "guides": ["H15","H103"],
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
  "code": "E8",
  "shelf": "school",
  "name": "초등 책가방",
  "line": "입학 선물로 많이 찾는 책가방이에요.",
  "checks": [
   "A4 파일이 들어가는 크기",
   "가방 무게",
   "학교에서 정한 규격이 있는지 안내장 확인"
  ],
  "guides": [
   "H36"
  ],
  "kw": "초등 책가방",
  "link": "https://link.coupang.com/a/jyjCmtOEBo",
  "slink": "https://link.coupang.com/a/jyjCCgcA68",
  "ptitle": "스파오키즈 아동 주니어 공용 쿠디 데이 백팩 책가방",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2026/08/07/9/7/9123ceb9-43ce-4347-b61b-4ca3eff23704.jpg",
  "sort": 340
 },
 {
  "code": "E9",
  "shelf": "school",
  "name": "필통",
  "line": "학교에서 쓰는 필통이에요.",
  "checks": [
   "책상에서 굴러떨어지지 않는 모양",
   "학교 안내(소리 나는 필통 등) 확인",
   "이름 쓸 자리"
  ],
  "guides": [
   "H36"
  ],
  "kw": "초등 필통",
  "link": "https://link.coupang.com/a/jyjA8smaSy",
  "slink": "https://link.coupang.com/a/jyjBoibEVU",
  "ptitle": "BDYP 가벼운 대용량 필통 패브릭 펜 파우치, 1개, 하늘",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/0334/8321115d92a04b187388ce170c3106386bf59ac75b64c7c7377fa94c22b5.png",
  "sort": 350
 },
 {
  "code": "E10",
  "shelf": "school",
  "name": "자동 연필깎이",
  "line": "연필을 넣으면 알아서 깎아 주는 연필깎이예요.",
  "checks": [
   "건전지인지 충전식인지",
   "칼날 덮개와 안전 장치",
   "깎인 찌꺼기 통 비우기"
  ],
  "guides": [
   "H36"
  ],
  "kw": "자동 연필깎이",
  "link": "https://link.coupang.com/a/jyjCXpgV2q",
  "slink": "https://link.coupang.com/a/jyjDdbJggC",
  "ptitle": "프로살림 오토베어 자동 연필깎이, 블루, 1개",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/df17/f008d9da9752888732a8a5433bdced755e01dfc0a95d48e73bec7a228f3d.jpg",
  "sort": 360
 },
 {
  "code": "E11",
  "shelf": "school",
  "name": "LED 책상 스탠드",
  "line": "아이 책상에서 숙제할 때 쓰는 스탠드예요.",
  "checks": [
   "밝기·색 온도 조절",
   "책상 폭과 스탠드 크기",
   "KC 표시"
  ],
  "guides": [
   "H36"
  ],
  "kw": "LED 책상 스탠드",
  "link": "https://link.coupang.com/a/jyjDyt0O6e",
  "slink": "https://link.coupang.com/a/jyjDN3XMJM",
  "ptitle": "홈플래닛 LED 안티 블루라이트 학습용 스탠드",
  "pimg": "https://thumbnail2.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2149271300210480-d933f97c-a0c9-4acb-a395-8eef5d1e6e7a.jpg",
  "sort": 370
 },
 {
  "code": "E12",
  "shelf": "school",
  "name": "독서대",
  "line": "책을 세워 두고 읽거나 따라 쓸 때 써요.",
  "checks": [
   "각도·높이 조절",
   "책상에 놓을 크기",
   "두꺼운 책을 잡아 주는 클립"
  ],
  "guides": [
   "F44"
  ],
  "kw": "독서대",
  "link": "https://link.coupang.com/a/jyjD9gnWnc",
  "slink": "https://link.coupang.com/a/jyjEpyCkiO",
  "ptitle": "알파 103 독서대, 메이플",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/e6cb/4254fa77d294e22797f2e0dbf1817483bf989a751138e6aa6f70b616202f.jpg",
  "sort": 380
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
  "guides": ["H04","H99"],
  "kw": "냉동 밥 소분용기",
  "link": "https://link.coupang.com/a/jydJuOr6MS",
  "slink": "https://link.coupang.com/a/jydJSjfadE",
  "ptitle": "코멧 키친 전자레인지용 보관용기 450ml, 1세트, 그레이6개+화이트6개",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/2c38/5633f8e553dfd9b6dfe1b13b735581b8c85388ccb44f75c94ff9a88c4b8e.jpg",
  "sort": 390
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
  "guides": ["H04","H96","H98"],
  "kw": "냉동 지퍼백",
  "link": "https://link.coupang.com/a/jydLZXxefc",
  "slink": "https://link.coupang.com/a/jydMnnhjS8",
  "ptitle": "EZn이지엔 스탠다드 더블지퍼백 냉장 냉동 겸용, 중형플러스, 90개입, 1개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1139152107509887-802cb25f-3ab2-4b03-81fa-b9c14fa907c8.jpg",
  "sort": 400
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
  "sort": 410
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
  "sort": 420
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
  "sort": 430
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
  "guides": ["H06","H39","H97","H100"],
  "kw": "냉장고 정리 바구니",
  "link": "https://link.coupang.com/a/jydQ8RRRJc",
  "slink": "https://link.coupang.com/a/jydRwg6o0G",
  "ptitle": "한누네 국내생산 다용도 냉장고 정리함, 8개, 반투명",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/d694/d33301a6f675f0201fdaf48606ee91efd943e033baccb2fb46086bb78a75.png",
  "sort": 440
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
  "guides": ["H04","H95","H96","H97","H98","H99"],
  "kw": "유리 밀폐용기 세트",
  "link": "https://link.coupang.com/a/jygvcy1xGm",
  "slink": "https://link.coupang.com/a/jygvskB3Ey",
  "ptitle": "코멧 키친 유리 밀폐용기 세트, 8개, 450ml",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/ab1c/293f3b3c0478e7b068db1d52d72aee811e06f87720116fecc365c0e3195a.jpg",
  "sort": 450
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
  "guides": ["H45","H85"],
  "kw": "실리콘 주방도구 세트",
  "link": "https://link.coupang.com/a/jygvNiMmT6",
  "slink": "https://link.coupang.com/a/jygv24wS1Q",
  "ptitle": "바겐슈타이거 플렉시벨 실리콘 조리도구 2종세트, 블랙",
  "pimg": "https://thumbnail12.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2624495745965117-fe7a1b64-6769-4ad6-b51c-c062e3ddaa1c.jpg",
  "sort": 460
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
  "guides": ["H07","H101"],
  "kw": "주방 전자저울",
  "link": "https://link.coupang.com/a/jygwNd27ie",
  "slink": "https://link.coupang.com/a/jygxchh83g",
  "ptitle": "홈플래닛 스테인레스 디지털 백라이팅 주방저울 1kg",
  "pimg": "https://t1a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/18729388757488-1b49d1fe-0678-4996-83e9-e9724f137255.jpg",
  "sort": 470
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
  "sort": 480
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
  "sort": 490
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
  "guides": ["H101"],
  "kw": "계량컵 계량스푼 세트",
  "link": "https://link.coupang.com/a/jygyMw8ert",
  "slink": "https://link.coupang.com/a/jygy2jMr2i",
  "ptitle": "칼백화점 국산 스텐 계량컵 200ml + 계량스푼, 1세트",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5b7d/6933163c50c6e663b3800d240da4cad385d0a1ec48e816b34872bfac03bf.jpg",
  "sort": 500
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
  "guides": ["H06","H95"],
  "kw": "쌀통 10kg",
  "link": "https://link.coupang.com/a/jygXzsqUZU",
  "slink": "https://link.coupang.com/a/jygXPnKuhU",
  "ptitle": "락앤락 쌀통, 혼합색상, 1개",
  "pimg": "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/351343806765279-ed7b5f69-03b7-47b5-a86c-5d452b190d1e.jpg",
  "sort": 510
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
  "guides": ["H47","H84","H94"],
  "kw": "음식물쓰레기통 밀폐",
  "link": "https://link.coupang.com/a/jygYaeGkTY",
  "slink": "https://link.coupang.com/a/jygYp4feG4",
  "ptitle": "르메이드 스테인레스 음식물 쓰레기통, 화이트, 1개",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/abd7/02ae9328a78f774111885d2ec71c525dc4224a56e61306105dc68ce771cb.jpg",
  "sort": 520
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
  "guides": ["H16","H15","H88","H90"],
  "kw": "빨래 건조대",
  "link": "https://link.coupang.com/a/jydRZvj6aW",
  "slink": "https://link.coupang.com/a/jydSm7TMzs",
  "ptitle": "코멧 이동접이식 빨래건조대 특대형, 혼합색상, 1개",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/100727588212479-5674a7fe-e93a-46f9-b335-c33e08ed80c6.jpg",
  "sort": 530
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
  "guides": ["H17","H87","H88"],
  "kw": "세탁망 세트",
  "link": "https://link.coupang.com/a/jydSPNzCJo",
  "slink": "https://link.coupang.com/a/jydTdqzECO",
  "ptitle": "코멧 홈 메쉬 사각 세탁망 대·중·소 세트, 3개입, 1개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/675801008477402-fe79be03-bdc9-4065-b9b5-d3cd73f1cba4.jpg",
  "sort": 540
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
  "guides": ["H16","H17","H82","H86","H87"],
  "kw": "과탄산소다",
  "link": "https://link.coupang.com/a/jydUUqhjdA",
  "slink": "https://link.coupang.com/a/jydVhSvKCW",
  "ptitle": "레인보우샵 과탄산소다 프리미엄 산소계 표백제, 3kg, 1개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/14035660179141-9a222ab6-f658-4553-abbe-090652626599.png",
  "sort": 550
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
  "sort": 560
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
  "sort": 570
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
  "guides": ["H16","H82","H90"],
  "kw": "세탁조 클리너",
  "link": "https://link.coupang.com/a/jydXrSc2OO",
  "slink": "https://link.coupang.com/a/jydXPbwRfE",
  "ptitle": "유한락스 세탁조 세정제, 1개, 500ml",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/16136966369640-73e6d8df-e0cc-4f40-8a2a-a1d782a63530.jpg",
  "sort": 580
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
  "guides": ["H17","H88"],
  "kw": "보풀제거기",
  "link": "https://link.coupang.com/a/jygDWADB8u",
  "slink": "https://link.coupang.com/a/jygEcpqhYy",
  "ptitle": "필립스 보풀제거기, GC-026, 블루",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/489027555375394-c847365d-ce52-429b-8d27-e734d1a55990.jpg",
  "sort": 590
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
  "sort": 600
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
  "guides": ["H16","H82"],
  "kw": "빨래 바구니",
  "link": "https://link.coupang.com/a/jygFyxgs8W",
  "slink": "https://link.coupang.com/a/jygFOj9nMW",
  "ptitle": "코멧 트임형 빨래바구니 2개입, 그레이",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1758897423633704-bd682a9f-f0f8-4483-b0d9-0a03918c822b.png",
  "sort": 610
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
  "guides": ["H104"],
  "kw": "섬유탈취제",
  "link": "https://link.coupang.com/a/jygF89oEuq",
  "slink": "https://link.coupang.com/a/jygGo5hp2y",
  "ptitle": "페브리즈 항균플러스 섬유탈취제 깨끗한향 본품, 360ml, 3개",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/149670249588034-59dbf49c-75e3-4135-bf0b-f1be386b07ba.jpg",
  "sort": 620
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
  "guides": ["H18","H83","H111"],
  "kw": "욕실 청소솔",
  "link": "https://link.coupang.com/a/jydZ1k1Iui",
  "slink": "https://link.coupang.com/a/jyd0pcRmbQ",
  "ptitle": "코멧 국내생산 롱 스탠드 바닥솔, 혼합색상, 1개",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/268164844929722-78db9425-d695-4686-b632-2212383a1b24.jpg",
  "sort": 630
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
  "guides": ["H18","H03","H83"],
  "kw": "욕실 스퀴지",
  "link": "https://link.coupang.com/a/jyd3QKS9i8",
  "slink": "https://link.coupang.com/a/jyd4efzt6G",
  "ptitle": "하루의공간 물기제거 스퀴지, 1개, 혼합색상",
  "pimg": "https://thumbnail4.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/983a/5a1832a2afdb932aad6039540c7baab121254492336aa174ce10c4ab9899.jpg",
  "sort": 640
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
  "guides": ["H18","H38","H111"],
  "kw": "극세사 걸레",
  "link": "https://link.coupang.com/a/jyd1HXATka",
  "slink": "https://link.coupang.com/a/jyd15VnhBY",
  "ptitle": "청소해결사 다목적 초극세사 경편 바둑 손걸레 40 x 60cm, 5개, 그레이",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/698613568691100-942b69fc-db63-42c0-8119-c94875fb540d.png",
  "sort": 650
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
  "guides": ["H18","H81","H83","H91","H105"],
  "kw": "고무장갑",
  "link": "https://link.coupang.com/a/jyd4Hgr19U",
  "slink": "https://link.coupang.com/a/jyd44MS2to",
  "ptitle": "프로그 라텍스 컴포트 고무장갑, 베이비핑크, 중(M), 3세트",
  "pimg": "https://thumbnail4.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/539979556325160-c8676c39-7e52-46ba-a7d4-3f1612a03cab.jpg",
  "sort": 660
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
  "guides": ["H18","H84","H94"],
  "kw": "욕실 배수구 거름망",
  "link": "https://link.coupang.com/a/jyd5xsnaZo",
  "slink": "https://link.coupang.com/a/jyd5UZ1MGG",
  "ptitle": "리빙트리 배수구 거름망 하수구 화장실, 20개, 블랙",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/e300/2f02722ee99f7b0b2096363637fe7a81ec9fea79d3378f8ce3f8d3dfcbfb.png",
  "sort": 670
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
  "guides": ["H18","H81"],
  "kw": "분무기 공병",
  "link": "https://link.coupang.com/a/jyd6nUSvOC",
  "slink": "https://link.coupang.com/a/jyd6LRFXDE",
  "ptitle": "코멧 분무기 500ml, 블랙, 1개",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/725065773520527-bc4ef796-59cb-4b23-a4a7-00d2232c1eba.png",
  "sort": 680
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
  "sort": 690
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
  "guides": ["H18","H84","H85","H91"],
  "kw": "베이킹소다 대용량",
  "link": "https://link.coupang.com/a/jygAuq8Eoe",
  "slink": "https://link.coupang.com/a/jygAJ3q5XU",
  "ptitle": "암앤해머 베이킹소다, 6.12kg, 1개",
  "pimg": "https://thumbnail12.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/2e22/6d870f9df43ff260243d4d06e1cd44b48ef634bd4379c6db529b727c00aa.jpg",
  "sort": 700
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
  "guides": ["H18","H93"],
  "kw": "구연산",
  "link": "https://link.coupang.com/a/jygA5nCDQq",
  "slink": "https://link.coupang.com/a/jygBlBA2O5",
  "ptitle": "레인보우샵 구연산 베이직, 1kg, 1개",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/15a7/1749cfe9b314779861fbea351be6a2dc5d00b7e46c8689ec600ddbcefe00.jpg",
  "sort": 710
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
  "sort": 720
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
  "sort": 730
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
  "guides": ["H38","H111"],
  "kw": "정전기 청소포",
  "link": "https://link.coupang.com/a/jygDlNSyxE",
  "slink": "https://link.coupang.com/a/jygDBFqLHE",
  "ptitle": "홈앤미 정전기 청소포 100매입, 2개",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2182262151048208-6ec7460b-34da-40f2-8459-c4912331656b.jpg",
  "sort": 740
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
  "sort": 750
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
  "sort": 760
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
  "guides": ["H39","H33","H111"],
  "kw": "폴딩 수납박스",
  "link": "https://link.coupang.com/a/jyecY7wfg4",
  "slink": "https://link.coupang.com/a/jyear7xd2i",
  "ptitle": "코멧 멀티 폴딩 리빙박스 대형, 아이보리, 2개",
  "pimg": "https://t4c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/4623392545100865-3715e6b5-5bb4-42f9-a774-47878f2b9152.jpg",
  "sort": 770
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
  "sort": 780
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
  "sort": 790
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
  "sort": 800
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
  "guides": ["H39","H89"],
  "kw": "신발 정리대",
  "link": "https://link.coupang.com/a/jygGKdte1c",
  "slink": "https://link.coupang.com/a/jygGZOoty0",
  "ptitle": "아크배라 좁은 현관 미니 신발장 정리대, 60cm, 블랙5단, 1개",
  "pimg": "https://thumbnail11.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/d853/9ed40748ec9430f9ee888fbe9a60202ec83eab117517a8c44f7e580beddc.png",
  "sort": 810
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
  "sort": 820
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
  "sort": 830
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
  "sort": 840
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
  "sort": 850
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
  "sort": 860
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
  "sort": 870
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
  "sort": 880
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
  "guides": ["H68","H109"],
  "kw": "캐리어 네임택",
  "link": "https://link.coupang.com/a/jyeiZuipP2",
  "slink": "https://link.coupang.com/a/jyejm3T5jM",
  "ptitle": "트래블큐브 여행가방 플래그 네임택 2개",
  "pimg": "https://thumbnail4.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/d752/9d69c545365f5a071d1845cfb51104bce55df44b1c124e8353cbf85c80d1.jpg",
  "sort": 890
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
  "sort": 900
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
  "sort": 910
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
  "sort": 920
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
  "sort": 930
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
  "guides": ["H93"],
  "kw": "어린이 보온병 빨대",
  "link": "https://link.coupang.com/a/jygRczCFY4",
  "slink": "https://link.coupang.com/a/jygRsuRyns",
  "ptitle": "마더케이 허그 스테인리스 빨대컵, 350ml, 1개, 민트",
  "pimg": "https://thumbnail14.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/137873059261615-e1070bd8-c2a5-495f-bb62-b78e8f20242e.jpg",
  "sort": 940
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
  "sort": 950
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
  "sort": 960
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
  "sort": 970
 },
 {
  "code": "O13",
  "shelf": "outing",
  "name": "충전식 자전거 후미등",
  "line": "자전거 뒤에 달아 어두울 때 위치를 알려 주는 깜빡이 등이에요.",
  "checks": [
   "밝기와 깜빡임 모드",
   "충전 단자",
   "방수 등급"
  ],
  "guides": [
   "H77"
  ],
  "kw": "자전거 후미등",
  "link": "https://link.coupang.com/a/jB9Q0VYkXA",
  "slink": "https://link.coupang.com/a/jB9RhrPs8i",
  "ptitle": "맥스온 LED C타입 충전식 방수 자전거 후미등, 레드블루",
  "pimg": "https://thumbnail5.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2026/05/04/15/9/ad3b9041-ed1b-4f93-8cc9-855fd039cc5a.jpg",
  "sort": 980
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
  "sort": 990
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
  "sort": 1000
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
  "sort": 1010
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
  "sort": 1020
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
  "sort": 1030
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
  "sort": 1040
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
  "sort": 1050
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
  "sort": 1060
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
  "sort": 1070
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
  "guides": ["H45","H92"],
  "kw": "에어프라이어 실리콘 용기",
  "link": "https://link.coupang.com/a/jyf1SUKx4u",
  "slink": "https://link.coupang.com/a/jyf176vXKS",
  "ptitle": "인콕 실리콘 에어프라이어 용기, 크림베이지, 1개",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/8d23/9d2924d86f8d2ab9e9a19f611e97b7f054985055664567358a9aa5aa105d.jpg",
  "sort": 1080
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
  "guides": ["H92"],
  "kw": "에어프라이어 종이호일",
  "link": "https://link.coupang.com/a/jyf2YRUXQq",
  "slink": "https://link.coupang.com/a/jyf3eM7AEm",
  "ptitle": "코멧 에어프라이어 종이호일 대형 23cm, 150개입, 1개",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/63106781558177-dcdbb273-8f35-4fdb-b614-1ace39e72595.jpg",
  "sort": 1090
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
  "sort": 1100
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
  "sort": 1110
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
  "sort": 1120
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
  "guides": ["H03","H102","H104"],
  "kw": "가습기",
  "link": "https://link.coupang.com/a/jyf5TrnRRI",
  "slink": "https://link.coupang.com/a/jyf59ikYuq",
  "ptitle": "홈플래닛 초음파 가습기 4L, RD210/화이트",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/26159416953419-37907c07-742f-4851-af1e-1d2a176b996f.jpg",
  "sort": 1130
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
  "sort": 1140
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
  "sort": 1150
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
  "sort": 1160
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
  "sort": 1170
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
  "guides": ["H93"],
  "kw": "대용량 텀블러 손잡이",
  "link": "https://link.coupang.com/a/jyf94onFUO",
  "slink": "https://link.coupang.com/a/jygaj68cAm",
  "ptitle": "허니앤버니 대용량 스텐 보온 보냉 빨대 손잡이 텀블러, 1100ml",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5772/652b298c36514c4650dcda53b436a3ee0ec287eb37244038229f45ef5518.png",
  "sort": 1180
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
  "sort": 1190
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
  "sort": 1200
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
  "guides": ["H92"],
  "kw": "오일 스프레이 공병",
  "link": "https://link.coupang.com/a/jygdQsQDIa",
  "slink": "https://link.coupang.com/a/jygd59afJc",
  "ptitle": "존글로벌 투웨이 오일 스프레이 밀폐 유리병, 470ml, 2개",
  "pimg": "https://t2c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/156677b7-dd58-4ada-bd03-10542e62826c3075234195828368465.png",
  "sort": 1210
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
  "guides": ["H03","H15","H102"],
  "kw": "미니 제습기",
  "link": "https://link.coupang.com/a/jygesSY9T2",
  "slink": "https://link.coupang.com/a/jygeG2amI0",
  "ptitle": "펠티어 방식 1.8L 미니 제습기 DB-DH7",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/b3f2/06e0461906e2f6bf2829ab6cf281c1cb47afa1a88a0daf21ad9d882ffa57.jpg",
  "sort": 1220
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
  "sort": 1230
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
  "sort": 1240
 },
 {
  "code": "T18",
  "shelf": "trend",
  "name": "네스프레소 머신",
  "line": "집에서 캡슐로 에스프레소를 내려 먹는 커피머신이에요.",
  "checks": [
   "오리지널·버츄오 중 캡슐 방식",
   "캡슐 1개 값까지 계산",
   "물통 크기와 석회 제거 주기"
  ],
  "guides": [
   "H80"
  ],
  "kw": "네스프레소 머신",
  "link": "https://link.coupang.com/a/jyjtFxpZ5o",
  "slink": "https://link.coupang.com/a/jyjtVFZ1AO",
  "ptitle": "네스프레소 에센자 미니 캡슐커피머신, C30, 화이트",
  "pimg": "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/983737328519235-9f9a87f8-7c56-4349-93c3-1aff5b73187d.jpg",
  "sort": 1250
 },
 {
  "code": "T19",
  "shelf": "trend",
  "name": "식기세척기 6인용",
  "line": "싱크대 옆에 두는 작은 식기세척기예요.",
  "checks": [
   "놓을 자리 치수와 급수 방식(물통·직결)",
   "설치 방법(방문설치 여부)",
   "넣을 그릇 바닥의 식세기 가능 표시"
  ],
  "guides": [
   "H45",
   "H80"
  ],
  "kw": "식기세척기 6인용",
  "link": "https://link.coupang.com/a/jyjugnlnxc",
  "slink": "https://link.coupang.com/a/jyjuwbcGxU",
  "ptitle": "삼성전자 Bespoke 카운터탑 식기세척기 6인용, 화이트, DW30FB300CW0, 방문설치",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/34772239977592-f5a3d570-8930-488c-91b1-b435553b0c66.jpg",
  "sort": 1260
 },
 {
  "code": "T20",
  "shelf": "trend",
  "name": "전기밥솥 6인용",
  "line": "3~4인 가족이 많이 쓰는 크기의 밥솥이에요.",
  "checks": [
   "압력인지 일반 전기밥솥인지",
   "내솥 코팅과 교체 부품 구하기",
   "패킹 같은 소모품은 모델명으로 찾기"
  ],
  "guides": [
   "H44",
   "H80"
  ],
  "kw": "전기밥솥 6인용",
  "link": "https://link.coupang.com/a/jyjuRo7dx6",
  "slink": "https://link.coupang.com/a/jyju68IxBQ",
  "ptitle": "쿠쿠 전기보온 에그밥솥 6인용, CR-0675FW",
  "pimg": "https://t1a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/dc57/ff0f92d0e66b5fe69d6f0cdce47d52ea6c9335fc264b7107041c0c87afd8.jpg",
  "sort": 1270
 },
 {
  "code": "T21",
  "shelf": "trend",
  "name": "토스터기",
  "line": "아침 식빵을 굽는 2구 토스터예요.",
  "checks": [
   "빵 넣는 칸 폭(두꺼운 빵)",
   "부스러기 받침이 빠지는지",
   "굽기 단계"
  ],
  "guides": [
   "H80"
  ],
  "kw": "토스터기",
  "link": "https://link.coupang.com/a/jyjvVZaBky",
  "slink": "https://link.coupang.com/a/jyjwbRQ5ym",
  "ptitle": "필립스 토스터기 데일리 컬렉션 시리즈 화이트, HD2582/00",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/246529836762993-64aee9ac-0113-46ea-9b60-632050243e0c.jpg",
  "sort": 1280
 },
 {
  "code": "T22",
  "shelf": "trend",
  "name": "다이슨 무선청소기",
  "line": "많이 찾는 무선청소기예요. 모델이 많아 구성부터 비교해 보세요.",
  "checks": [
   "모델명과 포함 헤드",
   "배터리 교체 값과 사용 시간",
   "정식 수입품과 A/S 받는 곳"
  ],
  "guides": [
   "H80",
   "F49"
  ],
  "kw": "다이슨 무선청소기",
  "link": "https://link.coupang.com/a/jyjrQeD7Uy",
  "slink": "https://link.coupang.com/a/jyjr5VYEVM",
  "ptitle": "다이슨 V8 플러피 무선 청소기, 니켈, 589628-01",
  "pimg": "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2026/05/12/11/2/cf9beaf0-929f-47d2-99e1-1bd3c497adf6.jpg",
  "sort": 1290
 },
 {
  "code": "T23",
  "shelf": "trend",
  "name": "닌자 블렌더",
  "line": "다지기와 스무디에 쓰는 블렌더예요.",
  "checks": [
   "용량과 날 구성",
   "식기세척기 가능 부품",
   "칼날은 분리해서 조심히 세척"
  ],
  "guides": [
   "H80"
  ],
  "kw": "닌자 블렌더",
  "link": "https://link.coupang.com/a/jyjs4sxAvA",
  "slink": "https://link.coupang.com/a/jyjtkt1DLo",
  "ptitle": "닌자 프로페셔널 초퍼 핸드블렌더, NJ1001KR",
  "pimg": "https://t3c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/0fe9/43a78d28d01977c1c740cd27436edc21e17efe141add062b43410d531411.jpg",
  "sort": 1300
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
  "sort": 1310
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
  "guides": ["H07","H96"],
  "kw": "키친타월",
  "link": "https://link.coupang.com/a/jyfQfUzQS4",
  "slink": "https://link.coupang.com/a/jyfQvPOJhs",
  "ptitle": "코멧 깨끗한 천연펄프 2겹 키친타월 150매, 8롤, 1개",
  "pimg": "https://thumbnail1.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/77501536142093-e3d45edd-9f61-4817-9073-b527fca4280f.png",
  "sort": 1320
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
  "guides": ["H46","H86"],
  "kw": "주방세제 리필",
  "link": "https://link.coupang.com/a/jyfUndIzPU",
  "slink": "https://link.coupang.com/a/jyfUBPR4vY",
  "ptitle": "참그린 레몬 녹차 뽀드득 어드밴스 주방세제 리필, 1.2L, 3개",
  "pimg": "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/47368551150783-d970632c-41fd-4dcd-ba09-982713d25c5f.jpg",
  "sort": 1330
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
  "sort": 1340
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
  "guides": ["H17","H90","H104"],
  "kw": "섬유유연제 리필",
  "link": "https://link.coupang.com/a/jyfVx7kLlc",
  "slink": "https://link.coupang.com/a/jyfVNKFRxA",
  "ptitle": "피죤 레귤러 섬유유연제 핑크로즈 리필, 2.1L, 3개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/857565455509642-4add1336-c417-48c2-863a-0a10a3f0cecc.jpg",
  "sort": 1350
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
  "sort": 1360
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
  "sort": 1370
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
  "guides": ["H04","H98"],
  "kw": "위생랩",
  "link": "https://link.coupang.com/a/jyfXcq9Xk4",
  "slink": "https://link.coupang.com/a/jyfXrlP8Dc",
  "ptitle": "크린랩 위생랩, 100m, 1개",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/41fd/193ab43cef71fe6086cab6ec17d5d8243d3b38df936539c008c60bbc6c89.jpg",
  "sort": 1380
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
  "sort": 1390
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
  "guides": ["H04","H94"],
  "kw": "위생백 롤",
  "link": "https://link.coupang.com/a/jyfZ5C9Ooe",
  "slink": "https://link.coupang.com/a/jyf0k4jcZM",
  "ptitle": "코멧 위생롤백, 대(L), 500개입, 1개",
  "pimg": "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/902628326994050-d36477e7-6dcf-4608-af3f-b065bd4ac147.jpg",
  "sort": 1400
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
  "sort": 1410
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
  "sort": 1420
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
  "sort": 1430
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
  "sort": 1440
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
  "sort": 1450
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
  "sort": 1460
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
  "sort": 1470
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
  "sort": 1480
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
  "sort": 1490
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
  "sort": 1500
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
  "sort": 1510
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
  "sort": 1520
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
  "sort": 1530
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
  "sort": 1540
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
  "sort": 1550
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
  "sort": 1560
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
  "sort": 1570
 },
 {
  "code": "A13",
  "shelf": "kids",
  "name": "어린이 킥보드",
  "line": "놀이터와 공원에서 타는 아이 킥보드예요.",
  "checks": [
   "사용 연령·몸무게 기준과 KC 인증",
   "헬멧과 보호대 함께 준비",
   "접었을 때 크기"
  ],
  "guides": [
   "H77"
  ],
  "kw": "어린이 킥보드",
  "link": "https://link.coupang.com/a/jyjwwMvKAS",
  "slink": "https://link.coupang.com/a/jyjwMMyNky",
  "ptitle": "미코우 아동용 접이식 발광 킥보드, 핑크, 1개",
  "pimg": "https://thumbnail9.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/48725661548201-d6e975d6-7ac3-44c7-a710-5d6c10df9f9e.jpg",
  "sort": 1580
 },
 {
  "code": "A14",
  "shelf": "kids",
  "name": "어린이 자전거",
  "line": "보조바퀴를 달고 처음 타는 아이 자전거예요.",
  "checks": [
   "아이 키에 맞는 바퀴 크기(인치)",
   "KC 인증과 브레이크",
   "헬멧은 따로 준비"
  ],
  "guides": [
   "H77"
  ],
  "kw": "어린이 자전거",
  "link": "https://link.coupang.com/a/jyjzlqljt6",
  "slink": "https://link.coupang.com/a/jyjzBmce1k",
  "ptitle": "옐로우콘 아동용 데크 네발 보조 바퀴 자전거, 퍼플, 45.7cm(18인치)",
  "pimg": "https://thumbnail9.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1379616009141438-8343b47a-9a81-4a2c-8e4b-4af0ecb2936c.jpg",
  "sort": 1590
 },
 {
  "code": "A15",
  "shelf": "kids",
  "name": "놀이매트",
  "line": "거실 바닥에 펴 두는 아이 놀이매트예요.",
  "checks": [
   "거실 치수",
   "접는 형·롤형·퍼즐형",
   "아래층 소음이 걱정이면 두께도 확인"
  ],
  "guides": [
   "H54"
  ],
  "kw": "유아 놀이매트 층간소음",
  "link": "https://link.coupang.com/a/jyjxIX2Rqu",
  "slink": "https://link.coupang.com/a/jyjxZsu0OG",
  "ptitle": "롤베이비 하우스 착한 폴더 놀이매트, 아이보리",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/4864549047477045-9d6e43bd-7fba-4417-bd60-ad442d372143.jpg",
  "sort": 1600
 },
 {
  "code": "A16",
  "shelf": "kids",
  "name": "아이 클레이",
  "line": "손으로 만들며 노는 말랑한 점토예요.",
  "checks": [
   "사용 연령과 KC 표시",
   "굳는 속도와 보관 용기",
   "어린아이는 입에 넣지 않게 지켜보기"
  ],
  "guides": [
   "H33",
   "H10"
  ],
  "kw": "유아 클레이",
  "link": "https://link.coupang.com/a/jyjzWlIrfN",
  "slink": "https://link.coupang.com/a/jyjAcig5y8",
  "ptitle": "아이클레이 키즈 10색 세트, 혼합색상, 50g, 10개",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/96666120653833-e9d31bdc-a80c-4f66-9bf0-6fa7b1443c6d.png",
  "sort": 1610
 },
 {
  "code": "F1",
  "shelf": "food",
  "name": "라면 멀티팩",
  "line": "주말 점심이나 야식으로 집에 쟁여 두는 라면이에요.",
  "checks": [
   "1개당 가격",
   "소비기한(한 번에 너무 많이 사지 않기)",
   "알레르기 표시(밀·대두 등)"
  ],
  "guides": [
   "H07",
   "H08"
  ],
  "kw": "신라면 멀티팩",
  "link": "https://link.coupang.com/a/jyiM14PqN2",
  "slink": "https://link.coupang.com/a/jyiNiumHdI",
  "ptitle": "신라면 120g, 40개",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/102429119420093-c3b77e10-fe3f-4bae-8a5c-08e5ee655b49.jpg",
  "sort": 1620
 },
 {
  "code": "F2",
  "shelf": "food",
  "name": "커피믹스 대용량",
  "line": "사무실이나 집에서 자주 마시는 믹스커피예요.",
  "checks": [
   "1개당 가격",
   "당류 표시",
   "소비기한까지 다 마실 양인지"
  ],
  "guides": [
   "H07",
   "F04"
  ],
  "kw": "커피믹스 대용량",
  "link": "https://link.coupang.com/a/jyiNDdqs5A",
  "slink": "https://link.coupang.com/a/jyiNTjs7ie",
  "ptitle": "프렌치카페 카페믹스 마일드, 11.1g, 300개입, 1개",
  "pimg": "https://thumbnail14.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2026/05/13/13/2/692ad706-0b87-4518-82e0-89eb9e21981f.png",
  "sort": 1630
 },
 {
  "code": "F3",
  "shelf": "food",
  "name": "네스프레소 호환 캡슐",
  "line": "집에 있는 캡슐 머신에 맞는 커피 캡슐이에요.",
  "checks": [
   "우리 집 머신 모델과 호환(오리지널·버츄오는 서로 달라요)",
   "캡슐 1개당 가격",
   "로스팅 정도와 맛 표시"
  ],
  "guides": [
   "H07"
  ],
  "kw": "네스프레소 호환 캡슐",
  "link": "https://link.coupang.com/a/jyiOExYGfQ",
  "slink": "https://link.coupang.com/a/jyiOUwgsbk",
  "ptitle": "일리 네스프레소 호환 볼드 로스트 에스프레소 그라운드 캡슐커피, 5.7g, 10개입, 1개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/d156/02681a58b637df7ca047246f5158dac6f90da4c8f5253e70f8874a4dc7f9.jpg",
  "sort": 1640
 },
 {
  "code": "F4",
  "shelf": "food",
  "name": "하루 견과",
  "line": "한 봉씩 나눠 담겨 간식이나 아이 도시락에 넣기 좋아요.",
  "checks": [
   "1봉 용량과 가격",
   "알레르기 표시(땅콩·호두 등)",
   "어린아이는 통견과를 삼키지 않게 주의"
  ],
  "guides": ["H42","H08","H109"],
  "kw": "하루견과",
  "link": "https://link.coupang.com/a/jyiPfthqi4",
  "slink": "https://link.coupang.com/a/jyiPvnDFim",
  "ptitle": "투데이넛 너트한줌 요거트 견과세트 600g, 1세트",
  "pimg": "https://thumbnail9.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/308513359822038-d05e9981-3c5a-45b3-bbd1-55eb16ef51e4.jpg",
  "sort": 1650
 },
 {
  "code": "F5",
  "shelf": "food",
  "name": "도시락김",
  "line": "밥반찬이나 아이 도시락에 넣는 작은 김이에요.",
  "checks": [
   "1봉당 가격",
   "나트륨 표시",
   "개봉 뒤 눅눅해지지 않게 보관"
  ],
  "guides": [
   "H42",
   "H07"
  ],
  "kw": "도시락김 대용량",
  "link": "https://link.coupang.com/a/jyiPQFO0oC",
  "slink": "https://link.coupang.com/a/jyiP6sjaDI",
  "ptitle": "곰곰 광천 도시락김, 5g, 128개",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/75153077261496-28840095-6dc5-4c0e-8793-5aba0e22db3d.png",
  "sort": 1660
 },
 {
  "code": "F6",
  "shelf": "food",
  "name": "냉동만두",
  "line": "바쁜 날 굽거나 쪄서 바로 먹는 냉동만두예요.",
  "checks": [
   "100g당 가격",
   "냉동실에 들어갈 포장 크기",
   "한 번 녹인 것은 다시 얼리지 않기"
  ],
  "guides": [
   "H04",
   "H07"
  ],
  "kw": "냉동만두",
  "link": "https://link.coupang.com/a/jyiRGhC09A",
  "slink": "https://link.coupang.com/a/jyiRV7uwWy",
  "ptitle": "비비고 왕교자 (냉동), 1.05kg, 1개",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/516288498773775-e135397e-5d48-467e-aaae-862cbd982545.JPG",
  "sort": 1670
 },
 {
  "code": "F7",
  "shelf": "food",
  "name": "닭가슴살",
  "line": "샐러드나 간단한 끼니에 넣는 조리된 닭가슴살이에요.",
  "checks": [
   "1팩당 가격",
   "냉장인지 냉동인지",
   "나트륨과 원재료 표시"
  ],
  "guides": [
   "H04",
   "H07"
  ],
  "kw": "닭가슴살",
  "link": "https://link.coupang.com/a/jyiShf1vCC",
  "slink": "https://link.coupang.com/a/jyiSwVYTSe",
  "ptitle": "하림 맛닭가슴살 바베큐맛, 100g, 5개입, 1개",
  "pimg": "https://thumbnail5.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1719319509288570-0c9ac217-a14f-4bf7-afc6-172c3e6f7df0.jpg",
  "sort": 1680
 },
 {
  "code": "F8",
  "shelf": "food",
  "name": "즉석 곰탕",
  "line": "데우기만 하면 되는 곰탕이라 국이 없는 날 꺼내 써요.",
  "checks": [
   "1팩당 가격",
   "실온 보관인지 냉장인지",
   "나트륨 표시"
  ],
  "guides": [
   "H05",
   "H07"
  ],
  "kw": "즉석 곰탕",
  "link": "https://link.coupang.com/a/jyiSR07HRk",
  "slink": "https://link.coupang.com/a/jyiS7UC9sq",
  "ptitle": "비비고 사골곰탕, 500g, 10개",
  "pimg": "https://thumbnail1.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/61470343623239-c84aa482-5ee8-4203-b18d-c5dc9dacfd3c.jpg",
  "sort": 1690
 },
 {
  "code": "F9",
  "shelf": "food",
  "name": "참치캔",
  "line": "김치찌개, 주먹밥, 샌드위치에 두루 쓰는 통조림이에요.",
  "checks": [
   "1캔(100g)당 가격",
   "소비기한",
   "따고 남은 것은 다른 그릇에 옮겨 냉장"
  ],
  "guides": [
   "H07",
   "H08"
  ],
  "kw": "동원참치",
  "link": "https://link.coupang.com/a/jyjFRJZLmn",
  "slink": "https://link.coupang.com/a/jyjF7GUowe",
  "ptitle": "동원참치 라이트 스탠다드, 85g, 8개",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/11022661225018-e3c7f05c-39a9-4fb4-8fc9-ddb7199bea2b.jpg",
  "sort": 1700
 },
 {
  "code": "F10",
  "shelf": "food",
  "name": "멸균우유",
  "line": "실온에 두고 아이 간식이나 외출할 때 챙기는 작은 우유예요.",
  "checks": [
   "1개당 가격",
   "개봉 전 실온 보관, 개봉 후 냉장",
   "소비기한"
  ],
  "guides": [
   "H42",
   "H08"
  ],
  "kw": "멸균우유",
  "link": "https://link.coupang.com/a/jyiUwujE9k",
  "slink": "https://link.coupang.com/a/jyiUNaol0m",
  "ptitle": "서울우유 멸균 흰우유, 200ml, 24개",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/3de0/ca0ddcdd9997ed3fa1fa3705ea31b4559098eb4d26ec8c08ab7435e8717d.jpg",
  "sort": 1710
 },
 {
  "code": "F11",
  "shelf": "food",
  "name": "시리얼",
  "line": "아침을 빨리 차려야 하는 날 우유와 같이 먹어요.",
  "checks": [
   "100g당 가격",
   "당류 표시",
   "개봉 뒤 밀봉 보관"
  ],
  "guides": [
   "H07",
   "H05"
  ],
  "kw": "시리얼",
  "link": "https://link.coupang.com/a/jyiVasBzNI",
  "slink": "https://link.coupang.com/a/jyiVomYMYC",
  "ptitle": "첵스초코 오곡으로 만든 시리얼, 570g, 1개",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/37485321608886-38d437db-0a8b-4303-8924-2def29f3269e.jpg",
  "sort": 1720
 },
 {
  "code": "F12",
  "shelf": "food",
  "name": "탄산수",
  "line": "물 대신 시원하게 마시는 무가당 탄산수예요.",
  "checks": [
   "1병당 가격",
   "무가당인지, 향이 들어갔는지",
   "들고 올 무게(배송 이용)"
  ],
  "guides": [
   "H07"
  ],
  "kw": "탄산수 500ml",
  "link": "https://link.coupang.com/a/jyiVJrdWGO",
  "slink": "https://link.coupang.com/a/jyiVZrACia",
  "ptitle": "웅진빅토리아 더 빅토리아 플레인 탄산수, 500ml, 20개",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/e549/f08adff32d07619eec4befc1e1f81d88ebceaa5a57ceec7b20577963ffa9.jpg",
  "sort": 1730
 },
 {
  "code": "F13",
  "shelf": "food",
  "name": "아기 쌀과자(떡뻥)",
  "line": "아이 손에 쥐여 주기 좋은 쌀과자예요.",
  "checks": [
   "권장 월령 표시",
   "알레르기 표시",
   "먹을 때 옆에서 지켜보기"
  ],
  "guides": [
   "H42"
  ],
  "kw": "떡뻥",
  "link": "https://link.coupang.com/a/jyiXc9VKzk",
  "slink": "https://link.coupang.com/a/jyiXte9roG",
  "ptitle": "맛있는풍경 유기농 쌀떡뻥 5종 세트, 25g, 1세트",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/89201017734846-4cbf438e-d548-49da-98c7-7234f42de62c.jpg",
  "sort": 1740
 },
 {
  "code": "F14",
  "shelf": "food",
  "name": "올리브유",
  "line": "샐러드와 볶음 요리에 쓰는 식용유예요.",
  "checks": [
   "100ml당 가격",
   "용도 표시(가열용인지)",
   "빛을 피해 서늘한 곳 보관"
  ],
  "guides": [
   "H07",
   "F04"
  ],
  "kw": "올리브유",
  "link": "https://link.coupang.com/a/jyiXO3oC28",
  "slink": "https://link.coupang.com/a/jyiX4jdUs0",
  "ptitle": "해표 압착 올리브유, 900ml, 1개",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/342190385861146-ad324c4d-0e8b-493e-8394-f28c9154a576.jpg",
  "sort": 1750
 },
 {
  "code": "F15",
  "shelf": "food",
  "name": "냉동 볶음밥",
  "line": "프라이팬에 데우기만 하면 한 끼가 되는 냉동 볶음밥이에요.",
  "checks": [
   "1봉당 가격",
   "냉동실에 들어갈 포장 크기",
   "알레르기 표시"
  ],
  "guides": [
   "H04",
   "H05"
  ],
  "kw": "냉동 볶음밥",
  "link": "https://link.coupang.com/a/jyiYplZou4",
  "slink": "https://link.coupang.com/a/jyiYFoke84",
  "ptitle": "곰곰 김치볶음밥 (냉동), 300g, 6개",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1061357066466926-e012b7a0-a166-4a0c-8420-b64709cedf80.jpg",
  "sort": 1760
 },
 {
  "code": "F16",
  "shelf": "food",
  "name": "동물복지 유정란",
  "line": "자주 사는 달걀을 동물복지 인증 제품으로 골랐어요.",
  "checks": [
   "난각 번호(산란일·사육환경)",
   "개수와 개당 가격",
   "냉장 보관"
  ],
  "guides": ["H08","H07","H100"],
  "kw": "동물복지 유정란",
  "link": "https://link.coupang.com/a/jB6TLfhfe8",
  "slink": "https://link.coupang.com/a/jB6T1EVfl6",
  "ptitle": "상하농원 동물복지 유정란",
  "pimg": "https://thumbnail1.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/39795042968042-80b88b47-eff7-46f0-9f00-518108c4ab44.jpg",
  "sort": 1770
 },
 {
  "code": "F17",
  "shelf": "food",
  "name": "묵은지 김치찌개",
  "line": "데우기만 하면 되는 냉장 김치찌개예요.",
  "checks": [
   "1팩 양과 가격",
   "냉장 보관과 소비기한",
   "나트륨 표시"
  ],
  "guides": [
   "H05",
   "H08"
  ],
  "kw": "김치찌개 밀키트",
  "link": "https://link.coupang.com/a/jB6T7qDCJE",
  "slink": "https://link.coupang.com/a/jB6UnKWme4",
  "ptitle": "종가 묵은지 김치찌개",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2418071237093491-d2f08816-48e0-4561-a2de-7b4bfe37e14a.jpg",
  "sort": 1780
 },
 {
  "code": "Y1",
  "shelf": "bath",
  "name": "샴푸 대용량",
  "line": "가족이 같이 쓰는 샴푸라면 대용량이 용량당 싸요.",
  "checks": [
   "100ml당 가격",
   "펌프 포함 여부",
   "처음엔 작은 용량으로 맞는지 써 보기"
  ],
  "guides": [
   "H07",
   "F04"
  ],
  "kw": "샴푸 대용량",
  "link": "https://link.coupang.com/a/jyiY0SJlHU",
  "slink": "https://link.coupang.com/a/jyiZf8jSSq",
  "ptitle": "케라시스 샤이닝 데미지 샴푸, 4L, 1개",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/21876223514984-2add7848-7f3c-4ab4-a557-44de8e77f31f.jpg",
  "sort": 1790
 },
 {
  "code": "Y2",
  "shelf": "bath",
  "name": "바디워시 대용량",
  "line": "온 가족이 쓰는 바디워시예요.",
  "checks": [
   "100g당 가격",
   "향의 세기",
   "아이 피부에 쓸 수 있는지 사용 연령 표시"
  ],
  "guides": [
   "H07",
   "F04"
  ],
  "kw": "바디워시 대용량",
  "link": "https://link.coupang.com/a/jyiZ86xxE4",
  "slink": "https://link.coupang.com/a/jyi0o6iZgG",
  "ptitle": "샤워메이트 바디워시 클린코튼, 1.2kg, 2개",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/98357043171485-a5af0f1d-c3c6-49d6-8f8b-a4ba4fff81a1.jpg",
  "sort": 1800
 },
 {
  "code": "Y3",
  "shelf": "bath",
  "name": "핸드크림 세트",
  "line": "가방, 차, 책상에 하나씩 두기 좋은 작은 핸드크림이에요.",
  "checks": [
   "1개 용량",
   "향 종류",
   "선물용 포장 여부"
  ],
  "guides": [],
  "kw": "핸드크림 세트",
  "link": "https://link.coupang.com/a/jyi0Ktyrx6",
  "slink": "https://link.coupang.com/a/jyi00l3Rym",
  "ptitle": "메디플라워 더 시크릿 가든 핸드크림 5종세트, 250g, 1개",
  "pimg": "https://thumbnail4.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2020884024486176-387845f1-1980-4eed-957a-ca791997b208.jpg",
  "sort": 1810
 },
 {
  "code": "Y4",
  "shelf": "bath",
  "name": "선크림",
  "line": "외출 전에 바르는 자외선 차단제예요.",
  "checks": [
   "SPF·PA 표시",
   "아이와 같이 쓸지(사용 연령)",
   "외출 시간이 길면 덧바르기"
  ],
  "guides": [
   "F35"
  ],
  "kw": "선크림",
  "link": "https://link.coupang.com/a/jyi1k3B7Jc",
  "slink": "https://link.coupang.com/a/jyi1A6waDk",
  "ptitle": "닥터지 그린 마일드 업 플러스 선크림 SPF50+ PA++++, 35ml, 1개",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/711495719789444-63608ebf-36e9-49df-ba97-eba04797f78b.jpg",
  "sort": 1820
 },
 {
  "code": "Y5",
  "shelf": "bath",
  "name": "치약 대용량",
  "line": "가족이 같이 쓰는 치약을 묶음으로 사 두면 편해요.",
  "checks": [
   "1개당 가격",
   "불소 함량 표시(아이용은 따로 확인)",
   "향과 맛"
  ],
  "guides": [
   "H07"
  ],
  "kw": "치약 대용량",
  "link": "https://link.coupang.com/a/jyi1V9ZdQW",
  "slink": "https://link.coupang.com/a/jyi2cisIrQ",
  "ptitle": "페리오 뉴 후레쉬 알파 치약, 170g, 10개",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/188403084963689-47857b3a-1ee0-4ddb-b30c-8cfa6b3c2f59.jpg",
  "sort": 1830
 },
 {
  "code": "Y6",
  "shelf": "bath",
  "name": "미세모 칫솔",
  "line": "자주 바꿔 쓰는 칫솔을 묶음으로 사 둬요.",
  "checks": [
   "모 굵기와 머리 크기",
   "1개당 가격",
   "가족마다 색 구분"
  ],
  "guides": [
   "H07"
  ],
  "kw": "칫솔 미세모",
  "link": "https://link.coupang.com/a/jyi2WMOb7s",
  "slink": "https://link.coupang.com/a/jyi3cBtrDE",
  "ptitle": "크리오 덴티메이트 시즌2 초극세모 칫솔, 10개입, 1개",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/0d2c/68db8b0e163c1edc4f65ee43d2ec1f9056b91483540893bb40ce6e2d543d.jpg",
  "sort": 1840
 },
 {
  "code": "Y7",
  "shelf": "bath",
  "name": "면봉",
  "line": "귀, 화장, 틈새 청소까지 두루 쓰는 면봉이에요.",
  "checks": [
   "개수와 1개당 가격",
   "축 재질(나무·종이)",
   "아이 귀 안쪽에는 깊이 넣지 않기"
  ],
  "guides": [
   "H07"
  ],
  "kw": "면봉 대용량",
  "link": "https://link.coupang.com/a/jyi3xaciLA",
  "slink": "https://link.coupang.com/a/jyi3MYrJOS",
  "ptitle": "뷰렌드 비건 살균 나무 면봉, 350개입, 6개",
  "pimg": "https://thumbnail14.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1777169389611046-ff6ce93c-845d-4195-a61d-08826aaadb39.png",
  "sort": 1850
 },
 {
  "code": "Y8",
  "shelf": "bath",
  "name": "화장솜",
  "line": "토너를 바르거나 화장을 지울 때 써요.",
  "checks": [
   "매수와 크기",
   "보풀이 잘 일지 않는지",
   "1매당 가격"
  ],
  "guides": [
   "H07"
  ],
  "kw": "화장솜",
  "link": "https://link.coupang.com/a/jyi38eniKq",
  "slink": "https://link.coupang.com/a/jyi4nXYCOa",
  "ptitle": "크리스마 더마랩 3코튼 엠보 화장솜, 500매입, 1개",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/463045844849-6e19d000-6ab7-4f72-b19d-c000ff0b244b.jpg",
  "sort": 1860
 },
 {
  "code": "Y9",
  "shelf": "bath",
  "name": "핸드워시 리필",
  "line": "욕실과 주방 펌프 용기에 다시 채워 쓰는 리필이에요.",
  "checks": [
   "리필 용량과 가격",
   "지금 쓰는 용기에 맞는 제품인지(거품형·액체형)",
   "향"
  ],
  "guides": [
   "H07",
   "H18"
  ],
  "kw": "핸드워시 리필",
  "link": "https://link.coupang.com/a/jyi4IZFolM",
  "slink": "https://link.coupang.com/a/jyi4YZsRG0",
  "ptitle": "아이깨끗해 핸드워시 순 파우더향 리필용, 1.8L, 1개",
  "pimg": "https://t2c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/13821446360956-14a0b75d-3b2b-45d1-bc9e-102ec02520d3.jpg",
  "sort": 1870
 },
 {
  "code": "Y10",
  "shelf": "bath",
  "name": "헤어드라이어",
  "line": "가족이 매일 쓰는 드라이어예요.",
  "checks": [
   "소비전력과 우리 집 콘센트 사용 상황",
   "바람 세기·온도 단계",
   "KC 표시와 무게"
  ],
  "guides": [
   "H80"
  ],
  "kw": "헤어드라이어",
  "link": "https://link.coupang.com/a/jyi5R7T49Y",
  "slink": "https://link.coupang.com/a/jyi57tD5qu",
  "ptitle": "블라우풍트 전문가용 6step 풍속조절 초고출력 헤어드라이기 2400W, BLP-HD2500K, 블랙",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2025/02/06/16/9/1580b999-d6d1-45d3-bbda-79c37731c2ad.jpg",
  "sort": 1880
 },
 {
  "code": "Y11",
  "shelf": "bath",
  "name": "클렌징폼",
  "line": "세안할 때 쓰는 거품형 세안제예요.",
  "checks": [
   "용량과 1개당 가격",
   "피부에 맞는지 먼저 소량 사용",
   "아이와 같이 쓸지"
  ],
  "guides": [
   "H07"
  ],
  "kw": "클렌징폼",
  "link": "https://link.coupang.com/a/jyi6tfAD1w",
  "slink": "https://link.coupang.com/a/jyi6IAP8Vw",
  "ptitle": "센카 퍼펙트 휩 페이셜 워시 FA 클렌징폼, 120g, 2개",
  "pimg": "https://thumbnail2.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2026/03/24/12/4/83b59b3e-3a6d-4a39-b2f7-607a2cf6b40f.jpg",
  "sort": 1890
 },
 {
  "code": "Y12",
  "shelf": "bath",
  "name": "다이슨 에어랩",
  "line": "말리면서 컬을 넣는 스타일러라 선물로도 많이 찾아요.",
  "checks": [
   "포함된 노즐 구성",
   "정식 수입품과 A/S 받는 곳",
   "가격 차이가 큰 판매처는 구성부터 비교"
  ],
  "guides": [
   "H80",
   "F49"
  ],
  "kw": "다이슨 에어랩",
  "link": "https://link.coupang.com/a/jyjre5agvc",
  "slink": "https://link.coupang.com/a/jyjru3wJki",
  "ptitle": "다이슨 에어랩 i.d. 멀티 스타일러 앤 드라이어, 161829-01, 세라믹 핑크",
  "pimg": "https://thumbnail5.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2026/06/18/18/2/bb99546d-0920-4d41-b024-97599a55cb2d.jpg",
  "sort": 1900
 },
 {
  "code": "G1",
  "shelf": "pet",
  "name": "강아지 사료",
  "line": "날마다 먹는 주식이라 나이와 몸집에 맞는지가 먼저예요.",
  "checks": [
   "나이(퍼피·어덜트·시니어)와 견종 크기 표시",
   "1kg당 가격",
   "사료를 바꿀 땐 기존 것과 섞어 천천히"
  ],
  "guides": [
   "H07"
  ],
  "kw": "강아지 사료",
  "link": "https://link.coupang.com/a/jyi6313Y1Q",
  "slink": "https://link.coupang.com/a/jyi7jF5RoO",
  "ptitle": "탐사 강아지 사료 연어 레시피, 3kg, 1개",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/8cd4/d4e2f2d5d255ecda1cb3f626d7b773e3f65d8740fcb6e14d2fbcdeca102c.jpg",
  "sort": 1910
 },
 {
  "code": "G2",
  "shelf": "pet",
  "name": "고양이 사료",
  "line": "고양이 건식 사료예요.",
  "checks": [
   "나이 표시와 전연령 여부",
   "1kg당 가격",
   "개봉 뒤 밀폐 보관"
  ],
  "guides": [
   "H07"
  ],
  "kw": "고양이 사료",
  "link": "https://link.coupang.com/a/jyi7EGVPye",
  "slink": "https://link.coupang.com/a/jyi7UEW1ds",
  "ptitle": "캐츠랑 전연령 고양이 건식사료, 닭+참치, 5kg, 1개",
  "pimg": "https://t3c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/04ba/a1bc4959876d2fe0142a25ac955787be30d58a04be47ab729f487f46f708.jpg",
  "sort": 1920
 },
 {
  "code": "G3",
  "shelf": "pet",
  "name": "강아지 배변패드",
  "line": "자주 다시 사는 소모품이라 장당 가격으로 비교해요.",
  "checks": [
   "크기(일반·대형)",
   "흡수량",
   "1장당 가격"
  ],
  "guides": [
   "H07"
  ],
  "kw": "강아지 배변패드",
  "link": "https://link.coupang.com/a/jyi8HNVQkv",
  "slink": "https://link.coupang.com/a/jyi8XEiGC4",
  "ptitle": "탐사 실속형 배변패드, 100개입, 2개",
  "pimg": "https://thumbnail2.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/66271985880224-454d223c-d331-40e3-8f4b-91d0739d81b0.jpg",
  "sort": 1930
 },
 {
  "code": "G4",
  "shelf": "pet",
  "name": "고양이 모래",
  "line": "화장실에 채워 쓰는 모래예요. 두부모래는 가볍고 변기에 버릴 수 있는 제품도 있어요.",
  "checks": [
   "뭉침과 먼지",
   "버리는 방법(변기·종량제) 제품 표시대로",
   "1L당 가격"
  ],
  "guides": [
   "H07"
  ],
  "kw": "고양이 모래",
  "link": "https://link.coupang.com/a/jyi9jX72Ci",
  "slink": "https://link.coupang.com/a/jyi9zG8ko0",
  "ptitle": "탐사 고양이 두부모래 7 L(2.8 kg), 7L, 6개, 오리지널",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/886894950603001-a70e437a-1411-4f00-b7a3-71c533d4bed5.jpg",
  "sort": 1940
 },
 {
  "code": "G5",
  "shelf": "pet",
  "name": "강아지 덴탈껌",
  "line": "산책 뒤 간식으로 주는 씹는 껌이에요.",
  "checks": [
   "몸무게에 맞는 크기",
   "하루 급여량 표시",
   "처음엔 다 먹을 때까지 지켜보기"
  ],
  "guides": [],
  "kw": "강아지 덴탈껌",
  "link": "https://link.coupang.com/a/jyi9UYYolo",
  "slink": "https://link.coupang.com/a/jyjaaIGfjE",
  "ptitle": "강아지 오랄클리닉 덴탈 스틱 껌, 청사과, 300g, 1개",
  "pimg": "https://thumbnail11.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/349272369143061-c34e1157-8472-494b-a1ea-e384807b2d87.jpg",
  "sort": 1950
 },
 {
  "code": "G6",
  "shelf": "pet",
  "name": "반려동물 물티슈",
  "line": "산책 뒤 발과 입 주변을 닦을 때 써요.",
  "checks": [
   "반려동물용 표시",
   "1매 크기와 두께",
   "1팩당 가격"
  ],
  "guides": [
   "H07"
  ],
  "kw": "반려동물 물티슈",
  "link": "https://link.coupang.com/a/jyjavLdOfs",
  "slink": "https://link.coupang.com/a/jyjaLI15Ge",
  "ptitle": "펫케어 반려동물 안심 물티슈, 60개입, 6개",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/14056666437088-a8745dd9-6534-4f4a-b04f-bcf1f64ca932.jpg",
  "sort": 1960
 },
 {
  "code": "G7",
  "shelf": "pet",
  "name": "강아지 하네스",
  "line": "산책할 때 목 대신 가슴에 거는 줄이에요.",
  "checks": [
   "가슴둘레 치수",
   "빠지지 않게 조절되는지",
   "인식표 고리"
  ],
  "guides": [
   "H71",
   "H72"
  ],
  "kw": "강아지 하네스",
  "link": "https://link.coupang.com/a/jyjbAtKuLQ",
  "slink": "https://link.coupang.com/a/jyjbPEq9PE",
  "ptitle": "베니즈 베이직 하네스, 옐로우, 1개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/945237052643312-4801313b-5771-471a-875e-83a8a9e89632.jpg",
  "sort": 1970
 },
 {
  "code": "G8",
  "shelf": "pet",
  "name": "반려동물 정수기",
  "line": "물을 흐르게 해 잘 마시도록 도와주는 급수기예요.",
  "checks": [
   "필터 교체 주기와 값",
   "분해 세척이 쉬운지",
   "전선 위치(씹지 않게)"
  ],
  "guides": [
   "F51"
  ],
  "kw": "반려동물 정수기",
  "link": "https://link.coupang.com/a/jyjcaEKMBE",
  "slink": "https://link.coupang.com/a/jyjcqId1LU",
  "ptitle": "푸푸펫츠 반려동물 스마트 자동 급수기, 1개, 그레이",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/rs_quotation_api/vizh0tol/0323d78441f2464d8ad21059debb1b2a.jpg",
  "sort": 1980
 },
 {
  "code": "G9",
  "shelf": "pet",
  "name": "고양이 스크래쳐",
  "line": "가구 대신 긁을 자리를 만들어 줘요.",
  "checks": [
   "놓을 자리 크기",
   "고양이 몸 길이에 맞는지",
   "교체용 리필 판"
  ],
  "guides": [],
  "kw": "고양이 스크래쳐",
  "link": "https://link.coupang.com/a/jyjcLIf3pQ",
  "slink": "https://link.coupang.com/a/jyjc1wM5Bc",
  "ptitle": "코멧 펫 고양이 쇼파 스크래쳐, 타원형, 1개",
  "pimg": "https://thumbnail5.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1158299331838980-096ccb93-990c-48c4-97fd-a63106150f94.jpg",
  "sort": 1990
 },
 {
  "code": "G10",
  "shelf": "pet",
  "name": "반려동물 빗",
  "line": "털 빠지는 계절에 죽은 털을 정리하는 빗이에요.",
  "checks": [
   "털 길이(장모·단모)에 맞는지",
   "버튼으로 털을 빼는지",
   "피부에 닿는 핀 끝"
  ],
  "guides": [],
  "kw": "반려동물 죽은털 빗",
  "link": "https://link.coupang.com/a/jyjdmo65QG",
  "slink": "https://link.coupang.com/a/jyjdCpsKAe",
  "ptitle": "행복한댕냥이 원터치 케어 브러쉬, 블루, 1개",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/271840865315186-e9b783dc-df12-4a2d-885e-a1e2a4023f71.png",
  "sort": 2000
 },
 {
  "code": "G11",
  "shelf": "pet",
  "name": "산책 물병·배변봉투 세트",
  "line": "버튼식 물병과 배변봉투를 같이 챙기는 산책 세트예요.",
  "checks": [
   "물 용량",
   "새지 않는 잠금",
   "배변봉투 리필"
  ],
  "guides": [
   "H71"
  ],
  "kw": "강아지 산책 물병",
  "link": "https://link.coupang.com/a/jCTBtPdloy",
  "slink": "https://link.coupang.com/a/jCTBQJdTYy",
  "ptitle": "딩동펫 버튼식 산책 물병 350ml + 풉백 3롤",
  "pimg": "https://thumbnail4.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/9019416101623817-dc8e9cd2-9077-4209-a4c0-b77070ac8241.jpg",
  "sort": 2010
 },
 {
  "code": "G12",
  "shelf": "pet",
  "name": "2in1 산책 물병",
  "line": "물병과 물그릇이 하나로 된 산책용 물병이에요.",
  "checks": [
   "용량",
   "물그릇 세척",
   "들고 다니기 편한 무게"
  ],
  "guides": [
   "H71"
  ],
  "kw": "강아지 물통",
  "link": "https://link.coupang.com/a/jCTCqV4qzc",
  "slink": "https://link.coupang.com/a/jCTCNSaMeq",
  "ptitle": "딩동펫 2in1 클라우드 휴대용 물병, 옐로우",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1086218427198245-f2758722-e142-47a9-99a7-509a2af12ba4.jpg",
  "sort": 2020
 },
 {
  "code": "V1",
  "shelf": "digital",
  "name": "무선 이어폰",
  "line": "가볍게 쓰는 블루투스 이어폰이에요.",
  "checks": [
   "휴대전화와 블루투스 연결 방식",
   "충전 단자(USB-C)",
   "통화 마이크 품질 후기"
  ],
  "guides": [
   "H31"
  ],
  "kw": "무선 이어폰",
  "link": "https://link.coupang.com/a/jyjetFwqIK",
  "slink": "https://link.coupang.com/a/jyjeJfpIku",
  "ptitle": "QCY 블루투스 이어폰, QCY-T13 APP, 화이트",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/552038751270526-1c6ddfb7-dbb4-4994-81b9-1cb263377f76.jpg",
  "sort": 2030
 },
 {
  "code": "V2",
  "shelf": "digital",
  "name": "보조배터리 10000mAh",
  "line": "외출과 여행에 챙기는 보조배터리예요.",
  "checks": [
   "KC 인증 표시",
   "비행기 반입 기준(용량, 위탁 수하물 불가)",
   "다 쓴 배터리는 종량제 봉투에 넣지 않기"
  ],
  "guides": [
   "H49",
   "H70"
  ],
  "kw": "보조배터리 10000mAh",
  "link": "https://link.coupang.com/a/jyje4gEPoi",
  "slink": "https://link.coupang.com/a/jyjfkeWBjM",
  "ptitle": "팬톤 PD 22.5W 고속충전 대용량 케이블 일체형 보조배터리 10000mAh, Ocean Breeze, PGB-20",
  "pimg": "https://thumbnail12.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/a1b0/57d9ec7e0337e5bae389aa591edf5a09c8e556b738cefc533de6331a960e.jpg",
  "sort": 2040
 },
 {
  "code": "V3",
  "shelf": "digital",
  "name": "공기청정기",
  "line": "거실이나 아이 방에 두는 공기청정기예요.",
  "checks": [
   "표시된 사용 면적·제거율은 시험 조건의 값이라 우리 집 공간 성능과 다를 수 있어요",
   "필터 교체 주기와 값",
   "소음과 놓을 자리"
  ],
  "guides": [
   "H55",
   "F51"
  ],
  "kw": "공기청정기",
  "link": "https://link.coupang.com/a/jyjfFhw08i",
  "slink": "https://link.coupang.com/a/jyjfU6RZO8",
  "ptitle": "LG전자 퓨리케어 360도 Hit 공기청정기 62㎡, AS186HWWA, 화이트",
  "pimg": "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2026/02/06/17/2/7d5fa57a-6cd3-4748-8549-ecdd4efbb58d.jpg",
  "sort": 2050
 },
 {
  "code": "V4",
  "shelf": "digital",
  "name": "서큘레이터",
  "line": "에어컨이나 난방 바람을 방 안에 돌릴 때 써요.",
  "checks": [
   "바람 세기 단계와 소음",
   "분해 세척이 되는지",
   "아이 손가락이 들어가지 않는 망"
  ],
  "guides": [
   "H14"
  ],
  "kw": "서큘레이터",
  "link": "https://link.coupang.com/a/jyjG5MtAI0",
  "slink": "https://link.coupang.com/a/jyjHlPVO1s",
  "ptitle": "아이리스 저소음 컴팩트 에어 써큘레이터, PCF-HD15N(블랙)",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/567b/3e14ab294da8d463d2dfd1f3e85b74c55af7be98e6cf0fa9f3f23b661bd0.jpg",
  "sort": 2060
 },
 {
  "code": "V5",
  "shelf": "digital",
  "name": "블루투스 스피커",
  "line": "주방이나 거실에서 음악과 라디오를 들을 때 써요.",
  "checks": [
   "배터리 사용 시간",
   "충전 단자",
   "방수 등급(욕실·캠핑)"
  ],
  "guides": [],
  "kw": "블루투스 스피커",
  "link": "https://link.coupang.com/a/jyjhB0dKVg",
  "slink": "https://link.coupang.com/a/jyjhRUPK1I",
  "ptitle": "오아 아이브릭 블루투스 스피커, OA-SP600, 딥우드",
  "pimg": "https://thumbnail2.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/72269192712225-bac2fcad-16a9-48bb-acda-4b12d1665fea.jpg",
  "sort": 2070
 },
 {
  "code": "V6",
  "shelf": "digital",
  "name": "갤럭시탭",
  "line": "영상 보기, 아이 학습, 가족 사진 보기에 쓰는 태블릿이에요.",
  "checks": [
   "저장 용량",
   "Wi-Fi 모델인지 LTE 모델인지",
   "아이가 쓴다면 사용 시간 관리 기능"
  ],
  "guides": [
   "H31"
  ],
  "kw": "갤럭시탭",
  "link": "https://link.coupang.com/a/jyjjPzqFlQ",
  "slink": "https://link.coupang.com/a/jyjj5e6sto",
  "ptitle": "삼성전자 갤럭시탭 S10 Lite SM-X400 / SM-X406, Wi-Fi, 128GB, 가성비 그레이",
  "pimg": "https://t4c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/prod/b68e1c6a-2151-4fd4-9248-855a3ebe8119_fixing_v2.png",
  "sort": 2080
 },
 {
  "code": "V7",
  "shelf": "digital",
  "name": "무한잉크 프린터",
  "line": "아이 학습지와 서류를 자주 뽑는 집에 맞는 프린터예요.",
  "checks": [
   "잉크 1병 값과 뽑을 수 있는 장수",
   "스캔·복사 기능",
   "휴대전화로 바로 인쇄되는지"
  ],
  "guides": [
   "F01",
   "H80"
  ],
  "kw": "가정용 무한잉크 프린터",
  "link": "https://link.coupang.com/a/jyjiODBAeO",
  "slink": "https://link.coupang.com/a/jyji39koWi",
  "ptitle": "캐논 무한 잉크젯 복합기, G2910",
  "pimg": "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/155344773256561-a810fe67-a65d-40e7-bb1e-7e8caeea5046.jpg",
  "sort": 2090
 },
 {
  "code": "V8",
  "shelf": "digital",
  "name": "C타입 고속충전 케이블",
  "line": "집 안 곳곳에 두는 충전 케이블이에요.",
  "checks": [
   "기기의 충전 규격(PD 등)",
   "길이",
   "KC 표시"
  ],
  "guides": [],
  "kw": "C타입 고속충전 케이블",
  "link": "https://link.coupang.com/a/jyjkqm2oSr",
  "slink": "https://link.coupang.com/a/jyjkGbvK1Y",
  "ptitle": "홈플래닛 패브릭 고속충전케이블 C타입, 1.5m, 실버, 2개",
  "pimg": "https://t3c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/275241617314640-7b3e84b8-e5bd-46c6-a3bb-e025f78868fd.jpg",
  "sort": 2100
 },
 {
  "code": "V9",
  "shelf": "digital",
  "name": "갤럭시 워치",
  "line": "걸음 수와 알림을 손목에서 보는 스마트워치예요.",
  "checks": [
   "휴대전화와 호환(안드로이드·아이폰)",
   "크기(40·44mm)",
   "블루투스·LTE 모델 구분"
  ],
  "guides": [
   "H31"
  ],
  "kw": "갤럭시 워치",
  "link": "https://link.coupang.com/a/jyjmT68YJE",
  "slink": "https://link.coupang.com/a/jyjnajHn3Y",
  "ptitle": "삼성전자 갤럭시워치 8 스마트워치 SM-L320N, 실버, 40mm, 블루투스",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/168852404747819-6a803f57-e8ed-407f-a999-3ba02846cf33.jpg",
  "sort": 2110
 },
 {
  "code": "V10",
  "shelf": "digital",
  "name": "차량용 휴대폰 거치대",
  "line": "운전할 때 내비게이션 휴대전화를 고정해요.",
  "checks": [
   "대시보드·송풍구 중 설치 위치",
   "시야를 가리지 않는 자리",
   "휴대전화 크기에 맞는지"
  ],
  "guides": ["F74","H109"],
  "kw": "차량용 휴대폰 거치대",
  "link": "https://link.coupang.com/a/jyjlCfkECa",
  "slink": "https://link.coupang.com/a/jyjlR1I65Q",
  "ptitle": "에이덤스 차량용 대쉬보드 흡착식 휴대폰 거치대, 1개, 블랙",
  "pimg": "https://thumbnail2.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/f39f/dd397a6cdf0d2cc176a0aa51c83128e01e63479aa90124790384b7458f64.jpg",
  "sort": 2120
 },
 {
  "code": "V11",
  "shelf": "digital",
  "name": "갤럭시 버즈",
  "line": "갤럭시 휴대전화와 연결이 편한 무선 이어폰이에요.",
  "checks": [
   "노이즈 캔슬링 여부",
   "국내 정식 출시 모델인지(해외판·중고 구분)",
   "케이스 충전 방식"
  ],
  "guides": [
   "H31"
  ],
  "kw": "삼성전자 갤럭시 버즈",
  "link": "https://link.coupang.com/a/jyjp3ydNgO",
  "slink": "https://link.coupang.com/a/jyjqi8cAVg",
  "ptitle": "삼성전자 갤럭시 버즈 FE 블루투스 이어폰, SM-R400N, 화이트",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/prod/fd1b2aa6-8b6f-4a04-97c3-48dd91df8537_fixing_v2.png",
  "sort": 2130
 },
 {
  "code": "V12",
  "shelf": "digital",
  "name": "에어팟",
  "line": "아이폰과 연결이 편한 무선 이어폰이에요.",
  "checks": [
   "모델(에어팟·에어팟 프로) 구분",
   "정품과 A/S",
   "충전 단자(USB-C)"
  ],
  "guides": [
   "H31"
  ],
  "kw": "에어팟 프로 2",
  "link": "https://link.coupang.com/a/jyjn6mk2fc",
  "slink": "https://link.coupang.com/a/jyjomlyisu",
  "ptitle": "Apple 2025 에어팟 프로 3 USB-C 블루투스 이어폰, MFHP4KH/A, 화이트",
  "pimg": "https://t4c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/13880464300917-2f4f4e1b-9bb7-4b73-ba97-0ea444b9e2d9.jpg",
  "sort": 2140
 },
 {
  "code": "V13",
  "shelf": "digital",
  "name": "아이패드",
  "line": "필기, 영상, 아이 학습에 두루 쓰는 태블릿이에요.",
  "checks": [
   "저장 용량과 Wi-Fi·셀룰러 모델 구분",
   "펜과 키보드 호환",
   "아이가 쓴다면 스크린타임 설정"
  ],
  "guides": [
   "H31"
  ],
  "kw": "아이패드 11세대",
  "link": "https://link.coupang.com/a/jyjqD8cMyi",
  "slink": "https://link.coupang.com/a/jyjqT13vjg",
  "ptitle": "Apple 2025 아이패드 (A16 모델), 핑크, 512GB, Wi-Fi+Cellular",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/46549223622455-9446a3ee-b28b-4ede-99da-6f31fdef8696.jpg",
  "sort": 2150
 },
 {
  "code": "V14",
  "shelf": "digital",
  "name": "지문 인식 USB 메모리",
  "line": "지문으로 잠그는 USB라 가족 서류나 사진을 보관하기 좋아요.",
  "checks": [
   "용량과 USB 단자(C·A)",
   "지문 등록 개수",
   "잠금 해제 후 다른 PC 호환"
  ],
  "guides": [
   "H32"
  ],
  "kw": "지문인식 USB",
  "link": "https://link.coupang.com/a/jB9WfemNJQ",
  "slink": "https://link.coupang.com/a/jB9WvU2JEG",
  "ptitle": "렉사 지문인식 보안 USB 메모리 F35 Pro, 64GB",
  "pimg": "https://thumbnail12.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2024/08/27/14/5/4a4d3aa9-58b1-4758-8ce0-0748a02c15bd.jpg",
  "sort": 2160
 },
 {
  "code": "V15",
  "shelf": "digital",
  "name": "태블릿 키보드 케이스",
  "line": "키보드를 붙였다 떼는 회전형 케이스라 노트북처럼 써요.",
  "checks": [
   "태블릿 모델명 정확히",
   "블루투스 연결",
   "충전 방식"
  ],
  "guides": [
   "H31"
  ],
  "kw": "태블릿 키보드 케이스",
  "link": "https://link.coupang.com/a/jB9Qp5R0KG",
  "slink": "https://link.coupang.com/a/jB9QGRwPU4",
  "ptitle": "DUNNO 갤럭시 탭 블루투스 키보드 케이스(S펜 수납), 블랙",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/3ad8/eea4bd867fe6a6514264a25e8575bf45d54173555be0d0cd2dc273b2af2a.jpg",
  "sort": 2170
 },
 {
  "code": "I1",
  "shelf": "idea",
  "name": "의류 진공 압축팩",
  "line": "부피 큰 겨울옷과 이불을 납작하게 줄여 보관해요.",
  "checks": [
   "넣을 옷과 이불 크기에 맞는 규격",
   "펌프가 필요한지(손펌프·청소기 겸용)",
   "다운 패딩은 오래 압축해 두지 않기"
  ],
  "guides": [
   "H15",
   "H39"
  ],
  "kw": "의류 압축팩",
  "link": "https://link.coupang.com/a/jB5iCeC94C",
  "slink": "https://link.coupang.com/a/jB5llDu4Hs",
  "ptitle": "SpaceAid 의류 진공 압축팩",
  "pimg": "https://thumbnail5.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/4c8e/00aec6ff14d497d7147464b3bc84b742e0c93f1e5b0326494089becb9938.jpg",
  "sort": 2180
 },
 {
  "code": "I2",
  "shelf": "idea",
  "name": "슬라이딩 투명 정리함",
  "line": "앞으로 당겨 꺼내는 서랍형이라 위에 쌓아도 아래 물건을 꺼낼 수 있어요.",
  "checks": [
   "넣을 자리의 폭·깊이·높이",
   "서랍이 끝까지 빠지는지",
   "쌓을 수 있는 단수"
  ],
  "guides": [
   "H39",
   "H04"
  ],
  "kw": "슬라이딩 정리함",
  "link": "https://link.coupang.com/a/jB5BnrQNTE",
  "slink": "https://link.coupang.com/a/jB5BEH7cfk",
  "ptitle": "VTOPMART 슬라이딩 투명 정리함",
  "pimg": "https://thumbnail2.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/1183/806bdd60cf14b78c57e350cd61716f7032d3a880813fcd1dc59ba900ee18.png",
  "sort": 2190
 },
 {
  "code": "I3",
  "shelf": "idea",
  "name": "주방세제 자동 디스펜서",
  "line": "손을 대면 세제가 나와 수세미에 바로 짜 쓸 수 있어요.",
  "checks": [
   "충전식인지 건전지식인지",
   "한 번에 나오는 양 조절",
   "넣을 수 있는 세제 점도"
  ],
  "guides": [
   "H46"
  ],
  "kw": "주방세제 자동 디스펜서",
  "link": "https://link.coupang.com/a/jB5BLzki5Y",
  "slink": "https://link.coupang.com/a/jB5B1JRtIa",
  "ptitle": "에이치케이셀 주방세제 자동 디스펜서",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/stage/manual/c5847bacd61b7d14e1732e13cf12c7b8ad663ce252a0cf9ad176ded41a44_1783502342360.jpg",
  "sort": 2200
 },
 {
  "code": "I4",
  "shelf": "idea",
  "name": "반찬통 뚜껑 거치대",
  "line": "흩어지는 반찬통 뚜껑을 세워서 한곳에 모아요.",
  "checks": [
   "가진 뚜껑 크기가 들어가는지",
   "벽 부착인지 서랍형인지",
   "물기 빠지는 구조"
  ],
  "guides": [
   "H04",
   "H39"
  ],
  "kw": "밀폐용기 뚜껑 정리대",
  "link": "https://link.coupang.com/a/jB5B7ktKkC",
  "slink": "https://link.coupang.com/a/jB5CnUaClM",
  "ptitle": "살림공방 반찬통 뚜껑 거치대",
  "pimg": "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/8b9a/92d3a78477b8b46f3770aa3cd05533c5635348639fe830386c1d579ee764.jpg",
  "sort": 2210
 },
 {
  "code": "I5",
  "shelf": "idea",
  "name": "토스트 부스러기 받침 봉투",
  "line": "토스트를 들고 먹어도 부스러기가 바닥에 덜 떨어져요.",
  "checks": [
   "식빵 크기에 맞는지",
   "기름종이 재질인지",
   "아이 간식용 낱개 포장"
  ],
  "guides": [
   "H42"
  ],
  "kw": "토스트 봉투",
  "link": "https://link.coupang.com/a/jB5Ctxahbw",
  "slink": "https://link.coupang.com/a/jB5CJZLaW4",
  "ptitle": "위즈웰 토스트 부스러기 받침 봉투",
  "pimg": "https://thumbnail14.coupangcdn.com/thumbnails/remote/212x212ex/image/rs_quotation_api/xtznmbsh/e53853db7f314663b55d8759cbc700db.jpg",
  "sort": 2220
 },
 {
  "code": "I6",
  "shelf": "idea",
  "name": "스테인리스 냄새 제거 비누",
  "line": "마늘·생선 손질 뒤 손을 문질러 쓰는 금속 비누예요.",
  "checks": [
   "재질(스테인리스 등급) 표시",
   "크기와 받침 포함 여부",
   "냄새가 남는 정도는 후기로 확인"
  ],
  "guides": [
   "H46"
  ],
  "kw": "스테인리스 비누",
  "link": "https://link.coupang.com/a/jB5CPzuBnE",
  "slink": "https://link.coupang.com/a/jB5C55skI8",
  "ptitle": "알래스카큐브 스테인리스 냄새 제거 비누",
  "pimg": "https://t1a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/prod/b57b9318-447d-4f1b-acc5-ed37a9ec59db_fixing_v2.png",
  "sort": 2230
 },
 {
  "code": "I7",
  "shelf": "idea",
  "name": "패딩 전용 세정 티슈",
  "line": "세탁 전 소매·목깃 얼룩을 닦아 내는 티슈예요.",
  "checks": [
   "사용 가능한 겉감 소재",
   "안 보이는 곳에 먼저 시험",
   "다 닦은 뒤 완전히 말리기"
  ],
  "guides": [
   "H15",
   "H17"
  ],
  "kw": "패딩 세정티슈",
  "link": "https://link.coupang.com/a/jB5Dcte0k1",
  "slink": "https://link.coupang.com/a/jB5Dsd3SAm",
  "ptitle": "CUUZ 패딩 전용 세정 티슈",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/9af8/64a968bf937087345b509c73b58fe7b8a6ef760a786d7e68e2c7e705a3fe.jpg",
  "sort": 2240
 },
 {
  "code": "I8",
  "shelf": "idea",
  "name": "샐러드 스피너(짤순이)",
  "line": "씻은 채소를 돌려서 물기를 빼는 도구예요.",
  "checks": [
   "볼 용량(가족 수)",
   "손잡이·버튼 방식",
   "식기세척기 가능 부품"
  ],
  "guides": [
   "H05",
   "H45"
  ],
  "kw": "샐러드 스피너",
  "link": "https://link.coupang.com/a/jB5DEuDT1E",
  "slink": "https://link.coupang.com/a/jB5DWNcAVw",
  "ptitle": "베티에스 야채 탈수기 3L, 화이트 + 그린, 1개",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/222159340481748-47e7cb25-4579-41cd-954e-0ef2de4080e1.jpg",
  "sort": 2250
 },
 {
  "code": "I9",
  "shelf": "idea",
  "name": "뽑아 쓰는 위생장갑 케이스",
  "line": "티슈처럼 한 장씩 뽑아 쓰는 위생장갑이라 조리 중에 꺼내기 편해요.",
  "checks": [
   "손 크기에 맞는 장갑 사이즈",
   "1장당 가격",
   "케이스를 벽에 붙일 수 있는지"
  ],
  "guides": [
   "H46",
   "H07"
  ],
  "kw": "비닐장갑 홀더",
  "link": "https://link.coupang.com/a/jB5D9D7Ace",
  "slink": "https://link.coupang.com/a/jB5Ek2udNc",
  "ptitle": "레디홈 위생장갑 위생 케이스 비닐장갑, 1개, 200개입",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5184/9ac667350348f3705aa5f8cabf0433a449a4cf5f2e51c9f1cd64c06e96dc.png",
  "sort": 2260
 },
 {
  "code": "I10",
  "shelf": "idea",
  "name": "세워 두는 실리콘 주걱",
  "line": "바닥에 닿지 않게 세워 두는 주걱이라 조리대가 깔끔해요.",
  "checks": [
   "실리콘 내열 온도",
   "밥알이 덜 붙는 표면인지",
   "식기세척기 가능 여부"
  ],
  "guides": [
   "H46"
  ],
  "kw": "세워지는 주걱",
  "link": "https://link.coupang.com/a/jB5EusUfOm",
  "slink": "https://link.coupang.com/a/jB5EFWwCT6",
  "ptitle": "리한 오뚝이 롤리 주걱, 화이트, 1개",
  "pimg": "https://thumbnail9.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/prod/39697fc7-5149-47f8-8e06-33a2e74e7fc9_fixing_v2.png",
  "sort": 2270
 },
 {
  "code": "I11",
  "shelf": "idea",
  "name": "자동 거품 손세정기",
  "line": "손을 대면 거품이 나와 아이들이 손 씻기를 덜 귀찮아해요.",
  "checks": [
   "전용 리필인지 일반 세정제 가능한지",
   "충전식·건전지식",
   "거품 양 조절"
  ],
  "guides": [
   "H18",
   "H07"
  ],
  "kw": "자동 손세정기",
  "link": "https://link.coupang.com/a/jB5EPeVkUm",
  "slink": "https://link.coupang.com/a/jB5E0Bmz48",
  "ptitle": "APEXSO 거품타입 자동 디스펜서 손세정기, 충전식",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5c3c/789985ddd20d936c06e674cb76042205d6feafd3f11a9aa2beadefcb453a.png",
  "sort": 2280
 },
 {
  "code": "I12",
  "shelf": "idea",
  "name": "휴대폰 쿠션 거치대",
  "line": "침대나 소파에서 휴대폰·태블릿을 세워 보는 쿠션 받침이에요.",
  "checks": [
   "태블릿까지 올라가는지",
   "커버 분리 세탁",
   "각도 조절"
  ],
  "guides": [
   "H31"
  ],
  "kw": "휴대폰 쿠션 거치대",
  "link": "https://link.coupang.com/a/jB5E6kYazI",
  "slink": "https://link.coupang.com/a/jB5FmAEakK",
  "ptitle": "스틸리 휴대폰 쿠션 거치대",
  "pimg": "https://thumbnail2.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/4c34/db8a6d62cf895e0ddb73d7ab47d38cb3bb54f003d74f01de467cf637ef86.jpg",
  "sort": 2290
 },
 {
  "code": "I13",
  "shelf": "idea",
  "name": "차량용 냉온 컵홀더",
  "line": "차 안에서 음료를 시원하게, 따뜻하게 유지해요.",
  "checks": [
   "차량 컵홀더 지름과 깊이",
   "시가잭 전원·소비전력",
   "운전 중에는 조작하지 않기"
  ],
  "guides": [
   "F74"
  ],
  "kw": "차량용 냉온 컵홀더",
  "link": "https://link.coupang.com/a/jB5Fsf7mQS",
  "slink": "https://link.coupang.com/a/jB5FNsITS0",
  "ptitle": "신상곳간 차량용 냉온 컵홀더",
  "pimg": "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/6aee/5a159508eaa9ed77216717ebfc4d7c4d92bb255e1d8201d47b63de04251e.jpg",
  "sort": 2300
 },
 {
  "code": "I14",
  "shelf": "idea",
  "name": "휴대용 전기 포트 텀블러",
  "line": "여행지나 사무실에서 물을 바로 데워 마셔요.",
  "checks": [
   "용량과 소비전력",
   "여행지 전압(프리볼트인지)",
   "KC 표시"
  ],
  "guides": [
   "F35",
   "H80"
  ],
  "kw": "휴대용 전기포트",
  "link": "https://link.coupang.com/a/jB5FWpd8Ts",
  "slink": "https://link.coupang.com/a/jB5GjqRPbw",
  "ptitle": "Detao 휴대용 전기 포트 텀블러",
  "pimg": "https://thumbnail1.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/6e48/a4004a9d84bcf7e24020776f65269828a01cd6146b346ec41054ce2b2630.jpg",
  "sort": 2310
 },
 {
  "code": "I15",
  "shelf": "idea",
  "name": "여행용 진공 소분 공병",
  "line": "샴푸·로션을 덜어 가는 펌프형 공병이에요.",
  "checks": [
   "용량(기내 반입 100ml 이하)",
   "새지 않는 마개",
   "내용물 이름 표시"
  ],
  "guides": [
   "F35"
  ],
  "kw": "여행용 공병",
  "link": "https://link.coupang.com/a/jB5GsyvdKK",
  "slink": "https://link.coupang.com/a/jB5GPiLzCC",
  "ptitle": "27리빙 여행용 진공 소분 공병",
  "pimg": "https://t4c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/6941e8fc-1e33-4f77-846b-04eb7626c2484506027679260920438.png",
  "sort": 2320
 },
 {
  "code": "I16",
  "shelf": "idea",
  "name": "옷 이름표 방수 테이프",
  "line": "아이 옷과 물건에 이름을 붙여 잃어버린 물건을 찾기 쉬워요.",
  "checks": [
   "세탁·건조기에 견디는지",
   "다리미 부착인지 스티커인지",
   "이름 글자 수"
  ],
  "guides": [
   "H36",
   "H40"
  ],
  "kw": "옷 이름 스티커",
  "link": "https://link.coupang.com/a/jB5GYv96su",
  "slink": "https://link.coupang.com/a/jB5HlnIR2G",
  "ptitle": "옷 이름표 방수 테이프",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/662f/e0fefd2cbcbe02b21e5d2eb6ae5615bf530a0fb3dad9a876ccf0a6f92e48.jpg",
  "sort": 2330
 },
 {
  "code": "I17",
  "shelf": "idea",
  "name": "차량용 티슈 케이스",
  "line": "햇빛가리개나 헤드레스트에 걸어 두는 티슈 케이스예요.",
  "checks": [
   "걸 위치(햇빛가리개·헤드레스트)",
   "티슈 크기 호환",
   "운전 시야를 가리지 않게"
  ],
  "guides": [
   "F74"
  ],
  "kw": "차량용 티슈케이스",
  "link": "https://link.coupang.com/a/jB5HuAs2W4",
  "slink": "https://link.coupang.com/a/jB5HRrsCg8",
  "ptitle": "FATTYS 차량용 티슈 케이스",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/stage/manual/3adc490fa3e032d1e5408868c02883e0c4ae30f0bd75749f4f9f580bfc83_1796112112598.jpg",
  "sort": 2340
 },
 {
  "code": "I18",
  "shelf": "idea",
  "name": "아이 사진 인화 정리함",
  "line": "인화한 사진을 연도·행사별로 나눠 보관해요.",
  "checks": [
   "사진 규격(4x6 등)이 들어가는지",
   "칸 수와 라벨",
   "산성 없는 재질인지"
  ],
  "guides": [
   "H32"
  ],
  "kw": "사진 정리함",
  "link": "https://link.coupang.com/a/jB5H0DNUf6",
  "slink": "https://link.coupang.com/a/jB5Inz2TTM",
  "ptitle": "아이 사진 인화 정리함",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/e81e/b023f764a1c25269b7dad2a94022599d468525129aa3098575f9e197fd3f.jpg",
  "sort": 2350
 },
 {
  "code": "I19",
  "shelf": "idea",
  "name": "스테인리스 냄비 연마제",
  "line": "탄 자국과 기름때가 낀 스텐 냄비를 닦아 내는 연마제예요.",
  "checks": [
   "스테인리스 전용인지(코팅 팬 금지)",
   "처음 쓸 땐 안 보이는 곳부터",
   "쓴 뒤 충분히 헹구기"
  ],
  "guides": [
   "H46"
  ],
  "kw": "스텐 연마제",
  "link": "https://link.coupang.com/a/jB9IWb8Tvg",
  "slink": "https://link.coupang.com/a/jB9JjazPHg",
  "ptitle": "세소비 스테인리스 연마제 탄냄비 기름때 세척제, 350g",
  "pimg": "https://thumbnail4.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5dd4/1383bfa63eeee19e9a4d6f66378842983bbdf7effddfb2faa558edf67cba.jpg",
  "sort": 2360
 },
 {
  "code": "I21",
  "shelf": "idea",
  "name": "온열 빨래 건조대",
  "line": "열선이 들어 있어 겨울 실내에서도 빨래가 빨리 마르는 건조대예요.",
  "checks": [
   "소비전력과 전기요금",
   "타이머·과열 방지 기능",
   "KC 인증"
  ],
  "guides": [
   "H16",
   "H52"
  ],
  "kw": "온열 빨래건조대",
  "link": "https://link.coupang.com/a/jB9W8ZYE9I",
  "slink": "https://link.coupang.com/a/jB9XpvD2ui",
  "ptitle": "리프룸 온열 빨래건조대 전기 열선 히팅 스텐, 실버",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/0991/821f62b3b262f3f28fef6fc1468771f5002d97fc268766956df090ba0954.png",
  "sort": 2370
 },
 {
  "code": "I22",
  "shelf": "idea",
  "name": "접이식 좌식 의자",
  "line": "등받이가 있어 바닥에 오래 앉아도 허리가 덜 불편한 접이식 의자예요.",
  "checks": [
   "등받이 각도 조절",
   "접었을 때 크기",
   "견디는 무게"
  ],
  "guides": [],
  "kw": "좌식의자 접이식",
  "link": "https://link.coupang.com/a/jB9K4Gp0HQ",
  "slink": "https://link.coupang.com/a/jB9LlgrYaa",
  "ptitle": "퍼백 브리즈백 접이식 휴대용 좌식의자 PB-L1503, 올그레이",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/prod/82211bdc-d94e-4e81-ab55-f115e577cf62_fixing_v2.png",
  "sort": 2380
 },
 {
  "code": "I23",
  "shelf": "idea",
  "name": "운동화 클리너",
  "line": "물세탁 없이 운동화 겉면 얼룩을 닦는 세정제예요.",
  "checks": [
   "사용 가능한 소재(가죽·니트·스웨이드)",
   "안 보이는 곳에 먼저 시험",
   "솔 포함 여부"
  ],
  "guides": ["H17","H89"],
  "kw": "운동화 클리너",
  "link": "https://link.coupang.com/a/jB9LFyQVrw",
  "slink": "https://link.coupang.com/a/jB9LVXkuey",
  "ptitle": "유니손 운동화 크리너 신발 세척 세제 360g",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/stage/manual/1dabe52aedcd4f8d3b0ece1fedf5e6275527e90d95213a7ae23039c1dbc6_1781515302564.jpg",
  "sort": 2390
 },
 {
  "code": "I24",
  "shelf": "idea",
  "name": "전기 멀티 쿠커 냄비",
  "line": "라면, 찜, 볶음까지 한 냄비로 하는 전기 쿠커예요.",
  "checks": [
   "용량과 소비전력",
   "코팅 재질",
   "KC 인증"
  ],
  "guides": [
   "H80"
  ],
  "kw": "멀티쿠커 전기냄비",
  "link": "https://link.coupang.com/a/jB9MghaSFE",
  "slink": "https://link.coupang.com/a/jB9MwQkBem",
  "ptitle": "가정용 다용도 전기 냄비 3L, 베이지",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/d1d4/5830c43adf1ec74dc56d3544f0da3d847436b92ed99b4f21e78d6a07cbc2.png",
  "sort": 2400
 },
 {
  "code": "I25",
  "shelf": "idea",
  "name": "이동식 각도 조절 테이블",
  "line": "소파나 침대 옆에 밀어 넣고 상판 각도를 바꾸는 테이블이에요.",
  "checks": [
   "높이·각도 조절 범위",
   "바퀴 잠금",
   "상판 크기"
  ],
  "guides": [
   "H31"
  ],
  "kw": "이동식 각도조절 테이블",
  "link": "https://link.coupang.com/a/jB9MQXq5Ce",
  "slink": "https://link.coupang.com/a/jB9M7yxXhI",
  "ptitle": "라클라우드 이동식 사이드 테이블 높이·각도조절, 화이트",
  "pimg": "https://thumbnail1.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/advertiser/1797390477999/7616fbcd-3be2-4234-a7c6-b15e1db94445.jpg",
  "sort": 2410
 },
 {
  "code": "I26",
  "shelf": "idea",
  "name": "드릴 집진기",
  "line": "벽에 구멍 낼 때 가루가 떨어지지 않게 받아 줘요.",
  "checks": [
   "가진 드릴 비트 굵기",
   "부착 방식",
   "층간소음 시간대 피하기"
  ],
  "guides": [
   "H54"
  ],
  "kw": "드릴 집진기",
  "link": "https://link.coupang.com/a/jB9T2apOp2",
  "slink": "https://link.coupang.com/a/jB9UitVx1w",
  "ptitle": "스타렉슨 드릴 집진기 레이저 레벨 겸용 SR-DDL36",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/59b5/4b2a42ea000622ca2c715b421cd0f84ccc7a894012dcb807043830a48e86.jpg",
  "sort": 2420
 },
 {
  "code": "I27",
  "shelf": "idea",
  "name": "변신 만능 가방",
  "line": "펼치면 크게, 접으면 작게 쓰는 다용도 가방이에요.",
  "checks": [
   "접었을 때 크기",
   "견디는 무게",
   "방수 원단인지"
  ],
  "guides": [
   "F35"
  ],
  "kw": "변신 가방 접이식",
  "link": "https://link.coupang.com/a/jB9N3a2cIm",
  "slink": "https://link.coupang.com/a/jB9OjcsstU",
  "ptitle": "몽땅겟 접이식 여행용 보스턴백 캐리어 결합 보조가방",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/c249/b32e0a6a975197a0a4d98365161b3b570e2e994168b5b620d4097790bfe2.png",
  "sort": 2430
 },
 {
  "code": "I28",
  "shelf": "idea",
  "name": "의자 다리 실리콘 커버",
  "line": "의자 다리에 씌워 바닥 긁힘과 소음을 줄여요.",
  "checks": [
   "의자 다리 모양·굵기",
   "머리카락이 덜 붙는 재질",
   "개수"
  ],
  "guides": [
   "H54"
  ],
  "kw": "의자발커버 실리콘",
  "link": "https://link.coupang.com/a/jCRQpiguIe",
  "slink": "https://link.coupang.com/a/jCRQMCMly0",
  "ptitle": "헤인느 층간소음 미끄럼 방지 의자 발커버, 16개, 브라운",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/6b1f/e09d31dc941f88ed61dc51b22969a4d4084401db0a3548459aca6e3eb423.jpg",
  "sort": 2440
 },
 {
  "code": "I29",
  "shelf": "idea",
  "name": "러그 미끄럼 방지 패드",
  "line": "러그 모서리 밑에 붙여 청소기에 말려 들어가지 않게 잡아 줘요.",
  "checks": [
   "바닥재와 맞는지",
   "다시 떼어 쓸 수 있는지",
   "개수"
  ],
  "guides": [],
  "kw": "러그 미끄럼방지 패드",
  "link": "https://link.coupang.com/a/jCRRmPFd8u",
  "slink": "https://link.coupang.com/a/jCRRJHvAQK",
  "ptitle": "논슬립 미끄럼방지 접착 패드, 8개",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/2861/e0221caccba0df214202f852ca6bf1b06f3279b818cd921b2a1215edb336.png",
  "sort": 2450
 },
 {
  "code": "I30",
  "shelf": "idea",
  "name": "휴대용 문 보조 잠금장치",
  "line": "여행 숙소 문에 끼워 안쪽에서 한 번 더 잠가요.",
  "checks": [
   "문 구조와 맞는지",
   "무게와 크기",
   "비상시 빨리 풀 수 있는지"
  ],
  "guides": [
   "F35"
  ],
  "kw": "휴대용 도어락",
  "link": "https://link.coupang.com/a/jCR3tLtPOu",
  "slink": "https://link.coupang.com/a/jCUerbZwbs",
  "ptitle": "슈비리아 휴대용 여행용 도어락 방문 잠금장치",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/bc53/611aca8a7ee0c6f2a24bd9be86a849dadd9395a033a7576e2476db11d3aa.jpg",
  "sort": 2460
 },
 {
  "code": "I31",
  "shelf": "idea",
  "name": "허리 늘림 단추",
  "line": "줄어든 바지 허리를 단추로 조금 늘려 줘요.",
  "checks": [
   "늘어나는 길이",
   "원래 단추에 끼우는 방식",
   "개수"
  ],
  "guides": [
   "H17"
  ],
  "kw": "허리 늘림 단추",
  "link": "https://link.coupang.com/a/jCR8hQ8oQ8",
  "slink": "https://link.coupang.com/a/jCR8yu2TQq",
  "ptitle": "아펙토 허리사이즈 연장 단추 5p, 블랙",
  "pimg": "https://thumbnail5.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/59403025867605-9bb065e5-c58d-4ec1-9617-e4dfeed31032.jpg",
  "sort": 2470
 },
 {
  "code": "I32",
  "shelf": "idea",
  "name": "실리콘 제거 헤라",
  "line": "누렇게 변한 욕실 실리콘을 긁어내는 도구예요.",
  "checks": [
   "날 재질(타일 긁힘)",
   "손잡이",
   "새 실리콘은 완전히 마른 뒤 물 쓰기"
  ],
  "guides": ["H18","H83"],
  "kw": "실리콘 제거 헤라",
  "link": "https://link.coupang.com/a/jCR8SVlvTU",
  "slink": "https://link.coupang.com/a/jCR89kogW4",
  "ptitle": "바벨롭 실리콘 제거기 스크래퍼 3in1 세트",
  "pimg": "https://thumbnail14.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/969894620816086-86c80308-e128-40ec-a23d-5b98d66709af.jpg",
  "sort": 2480
 },
 {
  "code": "I33",
  "shelf": "idea",
  "name": "책상 집게 컵홀더",
  "line": "책상 가장자리에 집어 두는 컵홀더라 노트북 옆에 컵을 두지 않아요.",
  "checks": [
   "책상 두께",
   "컵 지름",
   "회전·고정"
  ],
  "guides": [],
  "kw": "책상 컵홀더 클립",
  "link": "https://link.coupang.com/a/jCR9tCZFG8",
  "slink": "https://link.coupang.com/a/jCR9PpUvcq",
  "ptitle": "타니티니 무타공 360도 회전형 책상 컵홀더, 블랙",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/1891/ea17fb52ebdb7b5b3f28f47c11ac230a6575acd6a1d51c4c3dbb74a107c8.jpg",
  "sort": 2490
 },
 {
  "code": "I34",
  "shelf": "idea",
  "name": "지퍼 머리 교체 슬라이더",
  "line": "빠지거나 망가진 지퍼 머리를 새로 끼워 써요.",
  "checks": [
   "지퍼 호수(크기) 확인",
   "구성 개수",
   "끼우는 방법 영상"
  ],
  "guides": [
   "H17"
  ],
  "kw": "지퍼 수리 헤드",
  "link": "https://link.coupang.com/a/jCSapWH6yW",
  "slink": "https://link.coupang.com/a/jCSaMVvNym",
  "ptitle": "5호 점퍼 지퍼머리 슬라이더, 5개",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5587/eacf129cef17c14cd6a99175d9d2c39ce1b49bcfec73ee43c13b49c1bd3f.jpg",
  "sort": 2500
 },
 {
  "code": "I35",
  "shelf": "idea",
  "name": "침대 자바라 휴대폰 거치대",
  "line": "누워서 볼 때 휴대폰을 얼굴 위에 고정해요.",
  "checks": [
   "집게 고정 두께",
   "자바라 길이",
   "떨어지지 않게 조임 확인"
  ],
  "guides": [
   "H31"
  ],
  "kw": "침대 휴대폰 거치대 자바라",
  "link": "https://link.coupang.com/a/jCSbnsWoFg",
  "slink": "https://link.coupang.com/a/jCSbKm3yp2",
  "ptitle": "누아트 태블릿 스마트폰 침대 자바라 거치대 JABARA-75, 화이트",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/872400531236710-87097b49-8d46-47c2-a845-a49568d8f20c.jpg",
  "sort": 2510
 },
 {
  "code": "I36",
  "shelf": "idea",
  "name": "창틀 결로 흡수 테이프",
  "line": "창틀에 붙여 흘러내리는 물기를 받아 줘요.",
  "checks": [
   "창틀 길이",
   "교체 주기",
   "곰팡이 생기기 전에 갈기"
  ],
  "guides": [
   "H02"
  ],
  "kw": "창문 결로 흡수 테이프",
  "link": "https://link.coupang.com/a/jCSck3zjG0",
  "slink": "https://link.coupang.com/a/jCScHYJIiG",
  "ptitle": "스카치 결로방지 물흡수 테이프, 4개",
  "pimg": "https://thumbnail9.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/416703559547517-27d909a1-8938-4267-921e-a908314515b4.png",
  "sort": 2520
 },
 {
  "code": "I37",
  "shelf": "idea",
  "name": "자석 C타입 젠더",
  "line": "선이 걸리면 끝만 톡 빠져 단자를 지켜 줘요.",
  "checks": [
   "기기 충전 규격",
   "데이터 전송 지원 여부",
   "자석에 먼지 붙지 않게"
  ],
  "guides": [],
  "kw": "마그네틱 C타입 젠더",
  "link": "https://link.coupang.com/a/jCSdiCuDWm",
  "slink": "https://link.coupang.com/a/jCSdFu2QTc",
  "ptitle": "사또 USB C타입 마그네틱 커넥터, 3개",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2020/08/13/15/6/b70dd89d-fa7a-427e-a025-551f7507f79c.jpg",
  "sort": 2530
 },
 {
  "code": "I38",
  "shelf": "idea",
  "name": "코너 샤워커튼봉",
  "line": "욕실 모서리에 ㄱ자로 거는 무타공 샤워커튼봉이에요.",
  "checks": [
   "양쪽 벽 길이",
   "고정 방식(압축·접착)",
   "녹 안 스는 재질"
  ],
  "guides": [
   "H18"
  ],
  "kw": "코너 샤워커튼봉",
  "link": "https://link.coupang.com/a/jCSt4BsDWm",
  "slink": "https://link.coupang.com/a/jCSumONXki",
  "ptitle": "무타공 스텐 코너 샤워커튼봉 ㄱ자 길이조절, 실버",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/c7dc/2ed9fbebb05ce39c4cec44ea415c3f89bd9deb6171334a043c3c1a8ea8ee.jpg",
  "sort": 2540
 },
 {
  "code": "I39",
  "shelf": "idea",
  "name": "가구 이동 지렛대",
  "line": "지렛대로 들고 바퀴 받침을 끼워 혼자 가구를 옮겨요.",
  "checks": [
   "견디는 무게",
   "바닥 긁힘 방지",
   "무거운 가구는 두 사람이"
  ],
  "guides": [
   "H54"
  ],
  "kw": "가구 이동 지렛대",
  "link": "https://link.coupang.com/a/jCSuG9oxYO",
  "slink": "https://link.coupang.com/a/jCSuXPkhGe",
  "ptitle": "브로미 만능지렛대 가구이동 슬라이더",
  "pimg": "https://thumbnail12.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/1df3/bb5146aae7628e62607c2aa2abdc54ffb5acf9be92a522fc724b2f563828.png",
  "sort": 2550
 },
 {
  "code": "I40",
  "shelf": "idea",
  "name": "각도 조절 회전 수전",
  "line": "세면대 수전 끝에 끼워 방향을 돌려 쓰는 헤드예요.",
  "checks": [
   "우리 집 수전 지름(어댑터)",
   "필터 교체 주기",
   "물 새는지 첫 사용 확인"
  ],
  "guides": [
   "H18"
  ],
  "kw": "회전 수전 헤드",
  "link": "https://link.coupang.com/a/jCSvidBE1A",
  "slink": "https://link.coupang.com/a/jCSvyO6IZU",
  "ptitle": "해피달링 720도 세면대 각도조절 워터탭 + 필터",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/advertiser/1754976876577/143392ec-d7e0-4e8a-b71a-07edad29969d.jpg",
  "sort": 2560
 },
 {
  "code": "I41",
  "shelf": "idea",
  "name": "침대 시트 고정 클립",
  "line": "자고 일어나도 시트가 밀리지 않게 잡아 줘요.",
  "checks": [
   "매트리스 두께",
   "고정 방식(집게·밴드)",
   "개수"
  ],
  "guides": ["H103"],
  "kw": "침대 시트 고정밴드",
  "link": "https://link.coupang.com/a/jCSvUpbN92",
  "slink": "https://link.coupang.com/a/jCSwg97czY",
  "ptitle": "코멧 홈 침대시트 고정 집게, 화이트, 8개",
  "pimg": "https://t2c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/cfbb6af7-537b-4ba8-84d0-5fbd61e1469e8998825953010026536.png",
  "sort": 2570
 },
 {
  "code": "I42",
  "shelf": "idea",
  "name": "물병 텀블러 세척솔",
  "line": "긴 텀블러 안쪽과 뚜껑 틈을 닦는 솔 세트예요.",
  "checks": [
   "솔 길이와 텀블러 깊이",
   "구성 개수",
   "솔 교체 주기"
  ],
  "guides": ["H46","H93"],
  "kw": "텀블러 세척솔",
  "link": "https://link.coupang.com/a/jCSwSimuVU",
  "slink": "https://link.coupang.com/a/jCSxf6XPzw",
  "ptitle": "락앤락 물병 전용 세척솔 2종 세트",
  "pimg": "https://thumbnail5.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1320076317795698-2391f299-0b44-4dad-8e35-5b9a089b09a4.jpg",
  "sort": 2580
 },
 {
  "code": "I43",
  "shelf": "idea",
  "name": "와이드 실리콘 뒤집개",
  "line": "계란말이와 전을 한 번에 뒤집는 넓은 실리콘 뒤집개예요.",
  "checks": [
   "내열 온도",
   "코팅 팬에 쓰는 재질",
   "식기세척기 가능"
  ],
  "guides": [
   "H46"
  ],
  "kw": "와이드 뒤집개",
  "link": "https://link.coupang.com/a/jCSxPoCk2K",
  "slink": "https://link.coupang.com/a/jCSycebUIu",
  "ptitle": "트루쿡 계란말이 실리콘 와이드 뒤집개, 베이지",
  "pimg": "https://thumbnail4.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2026/09/18/15/0/096c8b38-6407-4068-bb2e-8ac57977d705.jpg",
  "sort": 2590
 },
 {
  "code": "I44",
  "shelf": "idea",
  "name": "일회용 변기 클리너",
  "line": "솔 대신 세제 묻은 헤드를 끼워 닦고, 다 쓰면 헤드만 버려요.",
  "checks": [
   "헤드 1개 값",
   "버리는 방법 표시 확인",
   "손잡이 보관"
  ],
  "guides": ["H18","H105"],
  "kw": "일회용 변기솔",
  "link": "https://link.coupang.com/a/jCSyMRwh4u",
  "slink": "https://link.coupang.com/a/jCSy9L3Z6W",
  "ptitle": "이지드롭 변기크리너 핸들 + 리필 36개입",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1755975197934011-8a6a7ff7-f692-4a8a-bef8-90ffa3d64dc9.jpg",
  "sort": 2600
 },
 {
  "code": "I45",
  "shelf": "idea",
  "name": "카스테라 수세미",
  "line": "고추장 묻은 그릇도 물이 덜 드는 스펀지 수세미예요.",
  "checks": [
   "장당 가격",
   "교체 주기",
   "코팅 팬에 쓸 수 있는지"
  ],
  "guides": ["H46","H85"],
  "kw": "카스테라 수세미",
  "link": "https://link.coupang.com/a/jCTSCqczBI",
  "slink": "https://link.coupang.com/a/jCTSSM48M8",
  "ptitle": "살림살림 카스테라 강력흡수 청소 스펀지, 2세트",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/7a9c/bb77da42b4337cac4d580d65a69ecbe1c99e265eebbd9d8541f7626db826.jpg",
  "sort": 2610
 },
 {
  "code": "I46",
  "shelf": "idea",
  "name": "밀봉 뚜껑 클립",
  "line": "봉지를 집어 두고 뚜껑만 열어 바로 부어요.",
  "checks": [
   "봉지 폭",
   "구성 개수",
   "식품용 재질"
  ],
  "guides": [
   "H04"
  ],
  "kw": "밀봉 뚜껑 클립",
  "link": "https://link.coupang.com/a/jCSHmQqeDk",
  "slink": "https://link.coupang.com/a/jCUeCzVUFU",
  "ptitle": "쿠캐치 다용도 밀봉 뚜껑 클립, 화이트, 15개",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/04e16d36-bb50-498f-a4af-20d89b4bb49211521332402696401549.png",
  "sort": 2620
 },
 {
  "code": "I47",
  "shelf": "idea",
  "name": "깍둑썰기 야채 다지기",
  "line": "뚜껑을 누르면 채소가 깍둑썰기로 나와요.",
  "checks": [
   "날 구성",
   "날 세척과 보관(손 조심)",
   "용기 크기"
  ],
  "guides": [
   "H05"
  ],
  "kw": "야채 다지기 깍둑",
  "link": "https://link.coupang.com/a/jCTTdde6Sa",
  "slink": "https://link.coupang.com/a/jCTTzdPui4",
  "ptitle": "풀스타 4in1 야채쵸퍼 깍둑썰기 다지기, 화이트",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/d644/e16ac1cab9e73036a095de4b225d58414f3985be9d3c9f904d15f445c0c0.jpg",
  "sort": 2630
 },
 {
  "code": "I48",
  "shelf": "idea",
  "name": "미니 실링기",
  "line": "뜯은 과자 봉지를 열로 다시 붙여요.",
  "checks": [
   "충전·건전지 방식",
   "자석 부착",
   "열선 부분 아이 손 조심"
  ],
  "guides": ["H04","H99"],
  "kw": "미니 실링기",
  "link": "https://link.coupang.com/a/jCSRkv2CZw",
  "slink": "https://link.coupang.com/a/jCSRA1mBHM",
  "ptitle": "생활공식 미니 실링기, 화이트",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/6065793451254907-5e847c6c-24a9-4828-bfc6-4759785b9db6.jpg",
  "sort": 2640
 },
 {
  "code": "I49",
  "shelf": "idea",
  "name": "세제통 일체형 설거지솔",
  "line": "손잡이에 세제를 넣어 따로 짜지 않아도 돼요.",
  "checks": [
   "헤드 교체",
   "세제 나오는 양 조절",
   "세워 말리기"
  ],
  "guides": [
   "H46"
  ],
  "kw": "세제 디스펜서 설거지솔",
  "link": "https://link.coupang.com/a/jCSRViGXW8",
  "slink": "https://link.coupang.com/a/jCSShvik8G",
  "ptitle": "코멧 세제통 일체형 세척솔, 그레이",
  "pimg": "https://thumbnail11.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/3e85/ef24e2dce053828eaff219eb48b82b50578411915aa35df1c702e2540ead.jpg",
  "sort": 2650
 },
 {
  "code": "I50",
  "shelf": "idea",
  "name": "스핀 야채 다지기",
  "line": "줄을 당기면 칼날이 돌아 양파·마늘이 금방 다져져요.",
  "checks": [
   "용량",
   "날 분리 세척",
   "손 다치지 않게 보관"
  ],
  "guides": [
   "H05"
  ],
  "kw": "수동 다지기",
  "link": "https://link.coupang.com/a/jCSSR5dwVU",
  "slink": "https://link.coupang.com/a/jCSTeXYuwC",
  "ptitle": "키친구 스핀 야채다지기 5중칼날 대형, 민트",
  "pimg": "https://thumbnail4.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/d2d1/7aba1b554a6a092f6efde772c021d631697e0926edeaa1923abf5d8021d6.jpg",
  "sort": 2660
 },
 {
  "code": "I51",
  "shelf": "idea",
  "name": "채반형 과일 밀폐용기",
  "line": "씻은 과일을 채반째 넣어 물기를 빼고 보관해요.",
  "checks": [
   "냉장고 칸 크기",
   "채반 분리",
   "식기세척기 가능"
  ],
  "guides": ["H04","H97"],
  "kw": "채반 밀폐용기",
  "link": "https://link.coupang.com/a/jCSTPE3r3I",
  "slink": "https://link.coupang.com/a/jCSUczXBIq",
  "ptitle": "코멧 키친 채반형 과일 야채 밀폐용기 3.7L, 2개",
  "pimg": "https://thumbnail11.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/628663638947337-7b3e7763-8c3b-4d65-85e7-ad7287cb1a67.jpg",
  "sort": 2670
 },
 {
  "code": "I52",
  "shelf": "idea",
  "name": "원격 스위치 버튼봇",
  "line": "벽 스위치 위에 붙여 리모컨·앱으로 눌러 주는 작은 기기예요. 전기 공사가 필요 없어요.",
  "checks": [
   "우리 집 스위치 모양과 맞는지",
   "앱·허브 필요 여부",
   "배터리 교체"
  ],
  "guides": [],
  "kw": "스위치봇",
  "link": "https://link.coupang.com/a/jCSUNaeb7Y",
  "slink": "https://link.coupang.com/a/jCSU97TuA8",
  "ptitle": "미니빅 푸시미니 플러스 원격 스마트 스위치, 화이트",
  "pimg": "https://thumbnail11.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/stage/manual/469e9ce08a98b371be34e420f5e719a1ac7549fdd4520209266e70163b25_1782371145042.png",
  "sort": 2680
 },
 {
  "code": "I53",
  "shelf": "idea",
  "name": "가스레인지 기름 가림막",
  "line": "가스레인지 둘레에 세워 기름 튐을 막아요.",
  "checks": [
   "화구와의 거리",
   "가스레인지·인덕션 크기",
   "세척 방법"
  ],
  "guides": ["H46","H91"],
  "kw": "기름튐 방지 가림막",
  "link": "https://link.coupang.com/a/jCSVKEBWii",
  "slink": "https://link.coupang.com/a/jCSV7DTFSu",
  "ptitle": "일상잡화 스테인리스 가스레인지 가림막",
  "pimg": "https://thumbnail14.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/c8e0/a2d4878e53590138eb1aeb45c183cfb104250aeeb1c71298548fa6fd35fb.jpg",
  "sort": 2690
 },
 {
  "code": "I54",
  "shelf": "idea",
  "name": "방수 방한 장갑",
  "line": "겨울 아이 눈놀이나 출퇴근에 쓰는 방수 장갑이에요.",
  "checks": [
   "손 사이즈",
   "안감 보온",
   "터치 기능"
  ],
  "guides": [
   "H01"
  ],
  "kw": "방수 장갑 겨울",
  "link": "https://link.coupang.com/a/jCS7Wk7Ytw",
  "slink": "https://link.coupang.com/a/jCUeOhytqK",
  "ptitle": "모던프로 겨울 방한 터치 스키장갑, 블랙",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/2c63/7126b3be3ce51abbc76a5231b966208d6351d6714ff14dadba47e78a7826.jpg",
  "sort": 2700
 },
 {
  "code": "N1",
  "shelf": "viral",
  "name": "입체 목도리 뜨개실",
  "line": "SNS에서 유행한 동물 얼굴 입체 목도리를 뜨는 털실이에요.",
  "checks": [
   "필요한 실 양(완성 길이 기준)",
   "바늘 호수",
   "처음이면 영상 도안이 있는 실부터"
  ],
  "guides": [],
  "kw": "입체 목도리 실",
  "link": "https://link.coupang.com/a/jB5IwKS2y4",
  "slink": "https://link.coupang.com/a/jB5ITSCWyW",
  "ptitle": "알리제 입체 목도리 뜨개실",
  "pimg": "https://t4c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2018/07/10/11/8/a7edb3ec-198a-49d1-bf3c-2c00c95595e4.jpg",
  "sort": 2710
 },
 {
  "code": "N2",
  "shelf": "viral",
  "name": "패딩 얼룩에 쓰는 클렌징워터",
  "line": "패딩 목깃 화장품 얼룩을 지울 때 쓴다고 SNS에서 많이 알려진 방법이에요.",
  "checks": [
   "안쪽 안 보이는 곳에 먼저 시험",
   "문지르지 말고 두드려 닦기",
   "겉감 세탁 표시 먼저 확인"
  ],
  "guides": ["H15","H17","H86"],
  "kw": "클렌징워터",
  "link": "https://link.coupang.com/a/jB5I2VNUIu",
  "slink": "https://link.coupang.com/a/jB5JpyBxxk",
  "ptitle": "바이오더마 클렌징워터",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/72988548725671-93c0ebf2-8647-48b3-9c68-8e098a4e4144.jpg",
  "sort": 2720
 },
 {
  "code": "N3",
  "shelf": "viral",
  "name": "걸어 쓰는 포도 비누",
  "line": "포도송이 모양으로 걸어 두고 한 알씩 떼어 쓰는 비누예요.",
  "checks": [
   "향의 세기",
   "걸어 둘 자리(물기 마르는 곳)",
   "어린아이가 입에 넣지 않게"
  ],
  "guides": [
   "H18"
  ],
  "kw": "포도비누",
  "link": "https://link.coupang.com/a/jB5JyLX1zw",
  "slink": "https://link.coupang.com/a/jB5JVXZXj2",
  "ptitle": "걸어 쓰는 포도 비누",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/2a86/064441098088b5819991f8b232b3c6b5524f90914f6eccb01da82ba34cdc.jpg",
  "sort": 2730
 },
 {
  "code": "N4",
  "shelf": "viral",
  "name": "니도 스퀴시 촉감볼",
  "line": "손으로 주무르는 말랑한 촉감 장난감이에요.",
  "checks": [
   "사용 연령",
   "터졌을 때 속 재료",
   "작은 아이는 입에 넣지 않게"
  ],
  "guides": [
   "H33"
  ],
  "kw": "니도 스퀴시",
  "link": "https://link.coupang.com/a/jB5NkmSF6y",
  "slink": "https://link.coupang.com/a/jB6UKiLQHc",
  "ptitle": "니도 검드롭 NeeDoh 스트레스볼 말랑이 스퀴시 (랜덤 1개)",
  "pimg": "https://thumbnail9.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/stage/manual/e630bd14e02f34258fe6941efc8b004bf8c440c64ffb41ca070e4c7be6f3_1797384030652.jpg",
  "sort": 2740
 },
 {
  "code": "N5",
  "shelf": "viral",
  "name": "수면 무드등",
  "line": "잠들기 전 은은하게 켜 두는 무드등이에요.",
  "checks": [
   "밝기·색 조절",
   "타이머 꺼짐 기능",
   "충전식인지 전원식인지"
  ],
  "guides": [],
  "kw": "수면 무드등",
  "link": "https://link.coupang.com/a/jB5TrVNLX2",
  "slink": "https://link.coupang.com/a/jB5TCI7UGa",
  "ptitle": "레토 무선 갓 LED 스탠드 무드등, 화이트",
  "pimg": "https://thumbnail4.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/80980687295977-54244163-640d-4aea-a297-392a73f6a341.jpg",
  "sort": 2750
 },
 {
  "code": "N6",
  "shelf": "viral",
  "name": "거품 입욕제",
  "line": "아이 목욕 시간을 놀이처럼 만들어 주는 거품 입욕제예요.",
  "checks": [
   "사용 연령 표시",
   "성분과 향",
   "욕조가 미끄러워지니 조심"
  ],
  "guides": [
   "H18"
  ],
  "kw": "거품 입욕제",
  "link": "https://link.coupang.com/a/jB5TLPS4lM",
  "slink": "https://link.coupang.com/a/jB5TXheEo0",
  "ptitle": "미스터버블 오리지널 버블바스, 1.06L, 1개",
  "pimg": "https://t1a.coupangcdn.com/thumbnails/remote/212x212ex/image/product/image/vendoritem/2019/01/30/3000687751/bd973c08-41a1-4a5f-aca8-0e50c669c938.jpg",
  "sort": 2760
 },
 {
  "code": "N7",
  "shelf": "viral",
  "name": "미니 빔프로젝터",
  "line": "벽에 영화를 띄워 집에서 영화관처럼 봐요.",
  "checks": [
   "밝기(안시루멘) 표시 기준",
   "OTT 앱 내장인지",
   "팬 소음과 스피커"
  ],
  "guides": [
   "H34",
   "H80"
  ],
  "kw": "미니 빔프로젝터",
  "link": "https://link.coupang.com/a/jB5T6Ol9bM",
  "slink": "https://link.coupang.com/a/jB5Uh2TJAq",
  "ptitle": "VANKYO Leisure 200 미니 빔프로젝터 1080P 지원",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/65e7/d7b353b0789d033c1cd2f50aa26a6713cf1c0df3f47c60ec1a406d0f35fa.jpg",
  "sort": 2770
 },
 {
  "code": "N8",
  "shelf": "viral",
  "name": "휴대폰 사진 인화기",
  "line": "휴대폰 사진을 집에서 바로 뽑는 작은 포토 프린터예요.",
  "checks": [
   "인화지·카트리지 한 장 값",
   "사진 크기",
   "휴대폰 앱 연결 방식"
  ],
  "guides": [
   "H32",
   "H80"
  ],
  "kw": "포토프린터",
  "link": "https://link.coupang.com/a/jB5Urjd50S",
  "slink": "https://link.coupang.com/a/jB5UCKNtHU",
  "ptitle": "캐논 인스픽 P2 포토프린터 + 인화지 60매 + 케이스 세트, PV-223",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/258207966668423-696e95e4-bb01-40a4-83e7-64aa3ee427fd.jpg",
  "sort": 2780
 },
 {
  "code": "N9",
  "shelf": "viral",
  "name": "휴대용 미니 청소기",
  "line": "책상, 차 안, 소파 틈 부스러기를 빨아들이는 작은 무선 청소기예요.",
  "checks": [
   "흡입력보다 사용 시간과 충전 방식",
   "필터 세척",
   "먼지통 크기"
  ],
  "guides": [
   "H38"
  ],
  "kw": "미니 무선청소기",
  "link": "https://link.coupang.com/a/jB5UNUPwPc",
  "slink": "https://link.coupang.com/a/jB5U40JIv6",
  "ptitle": "클래파 DC모터 미니 핸디형 무선청소기, 그레이, BVC-H10",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/3639/ea5fa8ffecb7dd80693a5e90db3c6a8a0ec430028ea7158871c126419a09.jpg",
  "sort": 2790
 },
 {
  "code": "N10",
  "shelf": "viral",
  "name": "침구 청소기",
  "line": "매트리스와 이불 먼지를 털고 빨아들이는 청소기예요.",
  "checks": [
   "먼지통·필터 세척 방법",
   "무게(들고 쓰기)",
   "유선인지 무선인지"
  ],
  "guides": ["H15","H103"],
  "kw": "침구청소기",
  "link": "https://link.coupang.com/a/jB5ViZ9PdA",
  "slink": "https://link.coupang.com/a/jB5VA26zXU",
  "ptitle": "한경희생활과학 나이트클린 UV 침구 청소기 HEVS-D100, 쿨화이트",
  "pimg": "https://thumbnail12.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/da70/b1721c143b303cad983e066ac9efc27e00ba9b46525780dcfd2a2c6c0586.png",
  "sort": 2800
 },
 {
  "code": "N11",
  "shelf": "viral",
  "name": "세안 손목밴드",
  "line": "세수할 때 물이 팔로 흘러내리는 걸 막아 줘요.",
  "checks": [
   "흡수 소재(극세사·실리콘)",
   "손목 둘레",
   "세탁 방법"
  ],
  "guides": [],
  "kw": "세안 손목밴드",
  "link": "https://link.coupang.com/a/jB5VOXgchM",
  "slink": "https://link.coupang.com/a/jB5V65oS2C",
  "ptitle": "쿠캐치 손목 세안밴드, 6개, 블루·그레이·화이트",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/35884465541349-0f9bcdb9-2762-4a89-9bf9-6016d47af8f6.jpg",
  "sort": 2810
 },
 {
  "code": "N12",
  "shelf": "viral",
  "name": "입는 담요",
  "line": "어깨에 두르고 팔을 빼서 쓰는 담요라 소파에서 움직이기 편해요.",
  "checks": [
   "길이와 소재",
   "세탁기 사용 가능",
   "전기 온열 제품이면 KC 표시"
  ],
  "guides": [
   "H01",
   "H52"
  ],
  "kw": "입는 담요",
  "link": "https://link.coupang.com/a/jB5WgatTrg",
  "slink": "https://link.coupang.com/a/jB5WC4XNZs",
  "ptitle": "Misuko 입는 담요",
  "pimg": "https://thumbnail9.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/3b80/5e5a26f8fd18b4120aac03c92f46d76f9fd238b1a39076593104ab939a98.png",
  "sort": 2820
 },
 {
  "code": "N13",
  "shelf": "viral",
  "name": "기모 무릎 워머",
  "line": "무릎과 허벅지를 따뜻하게 덮는 겨울 워머예요.",
  "checks": [
   "사이즈",
   "흘러내리지 않는 밴드",
   "세탁 방법"
  ],
  "guides": [
   "H01"
  ],
  "kw": "무릎워머",
  "link": "https://link.coupang.com/a/jB5WMeW9gy",
  "slink": "https://link.coupang.com/a/jB5W9jujam",
  "ptitle": "레비오 기모 무릎 워머",
  "pimg": "https://t1a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/915b/dfad240056720fd97245be538861b9a182a5c4d2d5bcd3664d5279d5e850.png",
  "sort": 2830
 },
 {
  "code": "N14",
  "shelf": "viral",
  "name": "회전 미니 트리",
  "line": "책상이나 선반에 올려 두는 작은 크리스마스 트리예요.",
  "checks": [
   "크기와 전원 방식",
   "회전·조명 소음",
   "작은 장식은 아이 손에 닿지 않게"
  ],
  "guides": [],
  "kw": "미니 트리",
  "link": "https://link.coupang.com/a/jB5Xijlfqu",
  "slink": "https://link.coupang.com/a/jB5XFaORlk",
  "ptitle": "루시아이 회전 미니 트리",
  "pimg": "https://thumbnail9.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/1ffd/c941aa6fd5b26a154d64a950a9aa604d4d336a8cada2aaeb07108dfb27c9.jpg",
  "sort": 2840
 },
 {
  "code": "N15",
  "shelf": "viral",
  "name": "부착형 산타 장식",
  "line": "문이나 벽에 붙이는 크리스마스 장식이에요.",
  "checks": [
   "부착 방식과 떼어낼 때 자국",
   "크기",
   "보관 상자"
  ],
  "guides": [],
  "kw": "크리스마스 장식",
  "link": "https://link.coupang.com/a/jB5XOsHaLY",
  "slink": "https://link.coupang.com/a/jB5YbrpH52",
  "ptitle": "루시아이 부착형 산타 장식",
  "pimg": "https://thumbnail5.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/e2d8/ff3786ab4ab489f85b7682af2aa9b8b0cbe5b3927490a5a57ceafcd82048.jpg",
  "sort": 2850
 },
 {
  "code": "N16",
  "shelf": "viral",
  "name": "에어 펌프 목베개",
  "line": "버튼으로 공기를 넣는 목베개라 접으면 작아져요.",
  "checks": [
   "접었을 때 크기",
   "커버 분리 세탁",
   "아이용 크기 따로 있는지"
  ],
  "guides": [
   "F35",
   "F74"
  ],
  "kw": "에어 목베개",
  "link": "https://link.coupang.com/a/jB5YkKQYkC",
  "slink": "https://link.coupang.com/a/jB5YHokoAm",
  "ptitle": "BARYO 에어 펌프 목베개",
  "pimg": "https://t4c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/8aa5/08a489db296cb5e3fb234874fd98bb99bff1adbf2a6e1df55e4fd0130272.png",
  "sort": 2860
 },
 {
  "code": "N17",
  "shelf": "viral",
  "name": "자동 믹싱 텀블러",
  "line": "버튼을 누르면 안에서 저어 주는 텀블러라 단백질·코코아 타기 편해요.",
  "checks": [
   "충전 방식",
   "세척할 때 분리되는지",
   "뜨거운 음료 가능 여부"
  ],
  "guides": [],
  "kw": "자동 믹싱 텀블러",
  "link": "https://link.coupang.com/a/jB9UCJvXvE",
  "slink": "https://link.coupang.com/a/jB9UTosfQq",
  "ptitle": "유아이 충전식 3세대 오토쉐이커 텀블러 650ml, 화이트",
  "pimg": "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5b6c/29485396526c7059078141de29b5ebd059bba51364814dde0957fed160db.png",
  "sort": 2870
 },
 {
  "code": "N18",
  "shelf": "viral",
  "name": "순면 비누 거품망",
  "line": "비누를 넣고 문지르면 거품이 잘 나고 비누가 덜 물러요.",
  "checks": [
   "원단(순면·메시)",
   "걸어 말리기 쉬운지",
   "교체 주기"
  ],
  "guides": [
   "H18"
  ],
  "kw": "비누 거품망",
  "link": "https://link.coupang.com/a/jB9Pekexyu",
  "slink": "https://link.coupang.com/a/jB9PuPeSk0",
  "ptitle": "코멧 홈 순면 비누 거품망, 내추럴, 3개",
  "pimg": "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/948641000559055-23401c58-059a-4c17-8162-05272a0940b5.jpg",
  "sort": 2880
 },
 {
  "code": "N19",
  "shelf": "viral",
  "name": "나비 베개",
  "line": "옆으로 누우면 양쪽 날개가 목을 받쳐 주는 베개예요.",
  "checks": [
   "높이 조절",
   "커버 세탁",
   "속 재질"
  ],
  "guides": [],
  "kw": "나비 베개",
  "link": "https://link.coupang.com/a/jCTT98lre8",
  "slink": "https://link.coupang.com/a/jCTUwAPE5I",
  "ptitle": "루미피티 나비잠 옆잠 경추베개 메모리폼, 프러시안 블루",
  "pimg": "https://thumbnail9.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/8bf1/63a882be84941e4bfd145f8384473bcb44496d458338955652f35cbb32aa.png",
  "sort": 2890
 },
 {
  "code": "N20",
  "shelf": "viral",
  "name": "프로젝션 시계",
  "line": "누워서 천장에 시간이 비치는 시계예요.",
  "checks": [
   "밝기 조절",
   "전원 방식",
   "알람 소리"
  ],
  "guides": [],
  "kw": "프로젝션 시계",
  "link": "https://link.coupang.com/a/jCTeeOEbf2",
  "slink": "https://link.coupang.com/a/jCTeAaCtAi",
  "ptitle": "무아스 클리어빔 프로젝션 탁상시계, 그레이",
  "pimg": "https://t3a.coupangcdn.com/thumbnails/remote/212x212ex/image/rs_quotation_api/zzjzcfmu/a5c0db979aa046c1ab31aeddce08e237.jpg",
  "sort": 2900
 },
 {
  "code": "N21",
  "shelf": "viral",
  "name": "원터치 트리",
  "line": "기둥에서 내리기만 하면 펴지는 트리예요.",
  "checks": [
   "완성 높이",
   "조명 포함 여부",
   "보관 크기"
  ],
  "guides": [],
  "kw": "원터치 트리",
  "link": "https://link.coupang.com/a/jCTfa4zY84",
  "slink": "https://link.coupang.com/a/jCTfxHK3nU",
  "ptitle": "원터치 팝업 크리스마스트리 풀세트, 레드체크",
  "pimg": "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/d180/ee2f42da6930e134be3727132e525c83830109827020daa53b17c1eff822.jpg",
  "sort": 2910
 },
 {
  "code": "N22",
  "shelf": "viral",
  "name": "드래곤 무드등",
  "line": "불을 끄면 용이 빛나는 책상 조명이에요.",
  "checks": [
   "전원 방식",
   "밝기",
   "작은 부품은 아이 손 조심"
  ],
  "guides": [],
  "kw": "드래곤 무드등",
  "link": "https://link.coupang.com/a/jCTU8lRo5I",
  "slink": "https://link.coupang.com/a/jCTVudrL1U",
  "ptitle": "드래곤 브레스 무드등 (불 뿜는 용)",
  "pimg": "https://t1a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/94b3/fedacc5c2281abe703aff81d5ef53567b6461da83c762aada3b8d5b1d646.png",
  "sort": 2920
 },
 {
  "code": "N23",
  "shelf": "viral",
  "name": "해파리 가습기",
  "line": "해파리 모양 물안개가 떠오르는 가습기예요.",
  "checks": [
   "물통 용량",
   "세척하기 쉬운 구조",
   "가습량보다 관리 편한지"
  ],
  "guides": [
   "H14"
  ],
  "kw": "해파리 가습기",
  "link": "https://link.coupang.com/a/jCTV43viyi",
  "slink": "https://link.coupang.com/a/jCTWrIZXwa",
  "ptitle": "포른 해파리 무드등 미니 가습기 FLH001, 블랙",
  "pimg": "https://thumbnail12.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/advertiser/1761025059298/095c41c3-41b5-4cdf-9c0c-36ba400227f0.jpg",
  "sort": 2930
 },
 {
  "code": "N24",
  "shelf": "viral",
  "name": "구름 빗소리 가습기",
  "line": "물방울 떨어지는 소리가 나는 구름 모양 가습기예요.",
  "checks": [
   "소리 끄기 기능",
   "물통 세척",
   "가습량"
  ],
  "guides": [
   "H14"
  ],
  "kw": "구름 가습기",
  "link": "https://link.coupang.com/a/jCTW2K3bSm",
  "slink": "https://link.coupang.com/a/jCTXpvNAk1",
  "ptitle": "아오라 빗소리 가습기 비구름 무드등, 화이트",
  "pimg": "https://thumbnail2.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/d2dc/e04ab5186d1c6f83a10a2e10cc6510ce4fe9f007e99ca4db4ae0f1ddbde2.png",
  "sort": 2940
 },
 {
  "code": "N25",
  "shelf": "viral",
  "name": "달빛 별빛 무드등",
  "line": "천장에 달과 별을 비춰 주는 회전 무드등이에요.",
  "checks": [
   "밝기·타이머",
   "투사 거리",
   "전원 방식"
  ],
  "guides": [],
  "kw": "달 무드등",
  "link": "https://link.coupang.com/a/jCTywAj792",
  "slink": "https://link.coupang.com/a/jCTyNirOpM",
  "ptitle": "아이리버 우주 무드등 달빛 별빛 프로젝터 ISV-1",
  "pimg": "https://thumbnail12.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/stage/manual/abd024a3-924a-4ee8-a761-abb90675bafd_1784531234451.jpeg",
  "sort": 2950
 },
 {
  "code": "N26",
  "shelf": "viral",
  "name": "셀카봉 삼각대",
  "line": "길게 늘려 가족 사진을 찍고 삼각대로도 세우는 셀카봉이에요.",
  "checks": [
   "최대 길이",
   "리모컨 배터리",
   "휴대폰 거치 크기"
  ],
  "guides": [
   "F35"
  ],
  "kw": "셀카봉 삼각대",
  "link": "https://link.coupang.com/a/jCTy8Hf52G",
  "slink": "https://link.coupang.com/a/jCTzovo0bs",
  "ptitle": "셀루미 메가 스틱 셀카봉 삼각대 171.7cm",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2025/07/14/10/0/c57c920c-05a3-47d1-b59c-0b0977a8856f.jpg",
  "sort": 2960
 },
 {
  "code": "N27",
  "shelf": "viral",
  "name": "휴대폰 화면 확대기",
  "line": "작은 휴대폰 화면을 렌즈로 키워 보는 받침대예요.",
  "checks": [
   "화면 크기 배율",
   "접었을 때 크기",
   "선명도 후기"
  ],
  "guides": [
   "H31"
  ],
  "kw": "휴대폰 화면 확대기",
  "link": "https://link.coupang.com/a/jCTzIYkyMC",
  "slink": "https://link.coupang.com/a/jCTzY8EdR6",
  "ptitle": "루미에 스마트폰 확대 스크린 슈퍼클리어 16인치",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/78b7/fee0ee140d30472087d465e57a6df0444f81cfd9d0b18ed6e5b6ee686cea.png",
  "sort": 2970
 },
 {
  "code": "N28",
  "shelf": "viral",
  "name": "거치대 겸용 충전 케이블",
  "line": "충전하면서 휴대폰을 세워 두는 케이블이에요.",
  "checks": [
   "단자(C타입·라이트닝)",
   "충전 속도",
   "세웠을 때 안정감"
  ],
  "guides": [],
  "kw": "거치대 충전 케이블",
  "link": "https://link.coupang.com/a/jCT3xSztU5",
  "slink": "https://link.coupang.com/a/jCUflEmc4i",
  "ptitle": "유누엔 240W C타입 거치대 충전 케이블, 블랙",
  "pimg": "https://t1a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/87e4/3ad0efff79d90b284bdd42c6dc8ca46e98035fc6b2af882ad7365da8280b.png",
  "sort": 2980
 },
 {
  "code": "M1",
  "shelf": "diy",
  "name": "냉장고 자석 만들기 키트",
  "line": "그림을 넣어 나만의 냉장고 자석을 만들어요.",
  "checks": [
   "사용 연령과 필요한 도구",
   "자석 개수",
   "작은 자석은 어린아이가 삼키지 않게"
  ],
  "guides": [
   "H33",
   "H10"
  ],
  "kw": "냉장고 자석 만들기",
  "link": "https://link.coupang.com/a/jB5YQpydC8",
  "slink": "https://link.coupang.com/a/jB5Zdkim8i",
  "ptitle": "바시스 냉장고 자석 만들기 키트",
  "pimg": "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/0f41/a71bf8ed6d8f87afaac5acfd695f044e8c3c5def20844cd52eef1965239f.png",
  "sort": 2990
 },
 {
  "code": "M2",
  "shelf": "diy",
  "name": "워리스톤 만들기 키트",
  "line": "주머니에 넣고 만지작거리는 작은 돌을 직접 만들어요.",
  "checks": [
   "재료(점토·레진) 종류",
   "굳는 시간",
   "사용 연령"
  ],
  "guides": [
   "H10"
  ],
  "kw": "워리스톤 만들기",
  "link": "https://link.coupang.com/a/jB50xUNAbs",
  "slink": "https://link.coupang.com/a/jB6VwimMrQ",
  "ptitle": "워리스톤 만들기 키트",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/1621/d0648092ad30b5fb8e6738febfedc85ec48e6acb0ad05a752c1158178ff2.png",
  "sort": 3000
 },
 {
  "code": "M3",
  "shelf": "diy",
  "name": "우드 조립 미니어처",
  "line": "나무 조각을 맞춰 작은 정원과 집을 만드는 키트예요.",
  "checks": [
   "완성까지 걸리는 시간",
   "본드·도구 포함 여부",
   "작은 부품이 많아 아이와는 같이"
  ],
  "guides": [
   "H10"
  ],
  "kw": "우드 미니어처 키트",
  "link": "https://link.coupang.com/a/jB69aP3Doq",
  "slink": "https://link.coupang.com/a/jB6VOGDuKG",
  "ptitle": "로보타임 우드 조립 미니어처",
  "pimg": "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/f584/249e57d78b254650ccc6d1c82c711f630f7e6c10ef080631099ba1287025.jpg",
  "sort": 3010
 },
 {
  "code": "M4",
  "shelf": "diy",
  "name": "비즈 만들기 키트",
  "line": "팔찌와 키링을 꿰는 비즈 세트예요.",
  "checks": [
   "비즈 크기와 사용 연령",
   "정리 케이스",
   "끈·고리 포함"
  ],
  "guides": [
   "H33",
   "H10"
  ],
  "kw": "비즈 키트",
  "link": "https://link.coupang.com/a/jB6bUaEw6m",
  "slink": "https://link.coupang.com/a/jB6caEj1TU",
  "ptitle": "리니팜 비즈 만들기 키트",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/advertiser/1773729982874/57681b02-3bd2-4d30-a51b-a3962b15273d.jpg",
  "sort": 3020
 },
 {
  "code": "M5",
  "shelf": "diy",
  "name": "자석 미니 화병 점토",
  "line": "점토로 빚어 냉장고에 붙이는 작은 화병을 만들어요.",
  "checks": [
   "점토가 굳는 시간",
   "물 담기 가능한지",
   "자석 포함 여부"
  ],
  "guides": [
   "H10"
  ],
  "kw": "자석 화병 만들기",
  "link": "https://link.coupang.com/a/jB6cgzxOx2",
  "slink": "https://link.coupang.com/a/jB6cwvU5sG",
  "ptitle": "파디코 자석 미니 화병 점토",
  "pimg": "https://thumbnail1.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/0b0c/06b627947423a3b9df76d9da060370ba9dd05bc90c3708b7ced80d2e8300.jpg",
  "sort": 3030
 },
 {
  "code": "M6",
  "shelf": "diy",
  "name": "트리 비누 만들기",
  "line": "비누 베이스를 녹여 크리스마스 트리 모양 비누를 만들어요.",
  "checks": [
   "녹일 때 전자레인지·중탕 사용",
   "아이는 뜨거운 단계에서 같이",
   "향료·색소 표시"
  ],
  "guides": [
   "H10"
  ],
  "kw": "비누 만들기 키트",
  "link": "https://link.coupang.com/a/jB6cB8oETY",
  "slink": "https://link.coupang.com/a/jB6cSMRBgy",
  "ptitle": "비누야놀자 트리 비누 만들기",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/9d2b/221c1b387e576e2d2ce91363fd078e1b20e5ce208ab00074a1f659b9a0c7.jpg",
  "sort": 3040
 },
 {
  "code": "M7",
  "shelf": "diy",
  "name": "뜨개 트리 주머니 키트",
  "line": "코바늘로 트리 모양 작은 주머니를 떠요.",
  "checks": [
   "바늘 포함 여부",
   "도안(영상) 제공",
   "완성 크기"
  ],
  "guides": [],
  "kw": "코바늘 키트",
  "link": "https://link.coupang.com/a/jB6cYbKtgq",
  "slink": "https://link.coupang.com/a/jB6deIwcjA",
  "ptitle": "엔밋 뜨개 트리 주머니 키트",
  "pimg": "https://thumbnail11.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/6fac/ee3afaa61f1ae2e9b63920ec9aa0e6c58b154095c83eddbf8c3ae077afb5.png",
  "sort": 3050
 },
 {
  "code": "M8",
  "shelf": "diy",
  "name": "뜨개 핸드워머 키트",
  "line": "손가락이 나오는 핸드워머를 직접 떠요.",
  "checks": [
   "실 소재와 양",
   "대바늘·코바늘 중 무엇인지",
   "손 크기에 맞는 도안"
  ],
  "guides": [],
  "kw": "핸드워머 뜨개",
  "link": "https://link.coupang.com/a/jB6dkreWCi",
  "slink": "https://link.coupang.com/a/jB6dG2Ip4K",
  "ptitle": "뜨개 핸드워머 키트",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/936f/35c8beee7570cf3bcaf77ccfd26defa2316dbff85ac0e71bc2f8d3a46ccd.jpg",
  "sort": 3060
 },
 {
  "code": "M9",
  "shelf": "diy",
  "name": "코스터 뜨개 키트",
  "line": "작은 컵받침부터 시작하는 첫 뜨개 키트예요.",
  "checks": [
   "완성 개수",
   "바늘 포함",
   "도안 난이도"
  ],
  "guides": [],
  "kw": "코스터 뜨개 키트",
  "link": "https://link.coupang.com/a/jB6dP7fAom",
  "slink": "https://link.coupang.com/a/jB6ecQmbyS",
  "ptitle": "OVERTANG 코스터 뜨개 키트",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/b84a/12efd029b4162331e03105fb758037413af29d120966052ebc1551ac9d9c.jpg",
  "sort": 3070
 },
 {
  "code": "M10",
  "shelf": "diy",
  "name": "몽글 담요 뜨개 재료",
  "line": "손가락으로 떠서 만드는 도톰한 담요 실이에요.",
  "checks": [
   "담요 크기별 필요한 실 양",
   "세탁 방법",
   "털 빠짐 후기"
  ],
  "guides": [],
  "kw": "손뜨개 담요 실",
  "link": "https://link.coupang.com/a/jB6elWaHym",
  "slink": "https://link.coupang.com/a/jB6eIRHQXs",
  "ptitle": "미소털실 몽글 담요 뜨개 재료",
  "pimg": "https://t4c.coupangcdn.com/thumbnails/remote/212x212ex/image/rs_quotation_api/cgxwxoch/a3f6483c943444bdb6bbab05be649f51.jpg",
  "sort": 3080
 },
 {
  "code": "U1",
  "shelf": "stationery",
  "name": "심 안 부러지는 샤프",
  "line": "꾹 눌러 써도 심이 덜 부러지게 만든 샤프예요.",
  "checks": [
   "심 굵기(0.5·0.3)",
   "그립 굵기",
   "아이 손에 맞는 무게"
  ],
  "guides": [
   "H36"
  ],
  "kw": "심 안부러지는 샤프",
  "link": "https://link.coupang.com/a/jB6eR5cYX6",
  "slink": "https://link.coupang.com/a/jB6feOhPr2",
  "ptitle": "델가드 심 안 부러지는 샤프",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/d0b5/a02272c93f632b7d0c845640c5f2964c632a652a64c7428dfdfced932833.jpg",
  "sort": 3090
 },
 {
  "code": "U2",
  "shelf": "stationery",
  "name": "필압 조절 샤프",
  "line": "쓰는 힘에 맞춰 심이 나오는 샤프예요.",
  "checks": [
   "심 굵기",
   "필압에 맞는 모델",
   "교체 심 구하기"
  ],
  "guides": [
   "H36"
  ],
  "kw": "필압 조절 샤프",
  "link": "https://link.coupang.com/a/jB6fnZHans",
  "slink": "https://link.coupang.com/a/jB6fKQsV3I",
  "ptitle": "미쓰비시연필 필압 조절 샤프",
  "pimg": "https://t4c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/dd2f/c581da089566168e064f323a380c30d17a3394caf8daa530c480f6834245.jpg",
  "sort": 3100
 },
 {
  "code": "U3",
  "shelf": "stationery",
  "name": "지워지는 볼펜",
  "line": "마찰열로 지워지는 볼펜이라 다이어리와 오답 정리에 좋아요.",
  "checks": [
   "리필 심 값",
   "열에 약해 공문서·계약서에는 쓰지 않기",
   "색 구성"
  ],
  "guides": [],
  "kw": "지워지는 볼펜",
  "link": "https://link.coupang.com/a/jB6fT1AFQ6",
  "slink": "https://link.coupang.com/a/jB6ggVkobQ",
  "ptitle": "지워지는 볼펜",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/8785/895b8e94b99bb9d87de9808e22f0df8cb7042e080b889109562e01360fbc.png",
  "sort": 3110
 },
 {
  "code": "U4",
  "shelf": "stationery",
  "name": "자석 메모 패드",
  "line": "냉장고에 붙이고 쓰는 메모 패드예요.",
  "checks": [
   "자석 세기",
   "한 장씩 떼는지",
   "크기"
  ],
  "guides": [
   "H27"
  ],
  "kw": "자석 메모패드",
  "link": "https://link.coupang.com/a/jB6gp7Awvs",
  "slink": "https://link.coupang.com/a/jB6gM8kixE",
  "ptitle": "자석 메모 패드",
  "pimg": "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/7851/69ac58a40637a6861845efc11d69b572d41627b4299630219474e8ce444a.jpg",
  "sort": 3120
 },
 {
  "code": "U5",
  "shelf": "stationery",
  "name": "부풀어 오르는 팝콘 펜",
  "line": "그림을 그리고 열을 가하면 부풀어 올라 입체가 돼요.",
  "checks": [
   "드라이어·전자레인지 등 가열 방법",
   "어른이 같이 하기",
   "사용 연령"
  ],
  "guides": [
   "H10"
  ],
  "kw": "팝콘펜",
  "link": "https://link.coupang.com/a/jB6gWfY3hY",
  "slink": "https://link.coupang.com/a/jB6hjHQqIK",
  "ptitle": "부풀어 오르는 팝콘 펜",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/f46b/4dfccf5fc36fdb462938bdd89e6e27587a266b62fa083a8d496408baa9fe.jpg",
  "sort": 3130
 },
 {
  "code": "U6",
  "shelf": "stationery",
  "name": "다꾸용 데코 테이프",
  "line": "다이어리와 앨범을 꾸미는 종이 테이프예요.",
  "checks": [
   "폭과 길이",
   "다시 떼어지는지",
   "디자인 개수"
  ],
  "guides": [],
  "kw": "데코 테이프",
  "link": "https://link.coupang.com/a/jB6hsjRKF2",
  "slink": "https://link.coupang.com/a/jB6hO067hY",
  "ptitle": "쇼팡 다꾸용 데코 테이프",
  "pimg": "https://thumbnail12.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/64f9/2d8361d859b7f2cf9ffa5969bae5b8a375a1d9fffdd55ce01ce34d0e14b0.jpg",
  "sort": 3140
 },
 {
  "code": "U7",
  "shelf": "stationery",
  "name": "오일 색연필",
  "line": "부드럽게 칠해지는 유성 색연필이에요.",
  "checks": [
   "색 개수",
   "깎기 쉬운지",
   "케이스"
  ],
  "guides": [
   "H10"
  ],
  "kw": "오일 색연필",
  "link": "https://link.coupang.com/a/jB6mHw0eMC",
  "slink": "https://link.coupang.com/a/jB6V67cKMC",
  "ptitle": "오일 색연필",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1152653557546942-65117a80-8ea2-4275-b7cb-6e403ed1cf73.jpg",
  "sort": 3150
 },
 {
  "code": "U8",
  "shelf": "stationery",
  "name": "깎지 않는 무한 색연필",
  "line": "금속 심이라 깎지 않고 오래 쓰는 색연필이에요.",
  "checks": [
   "색 개수와 진하기",
   "지우개로 지워지는지",
   "케이스"
  ],
  "guides": [],
  "kw": "무한 색연필",
  "link": "https://link.coupang.com/a/jB69mif0PQ",
  "slink": "https://link.coupang.com/a/jB6WpuobqS",
  "ptitle": "깎지 않는 무한 색연필",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/4cac/3721f56fffc3555c8b15da570b12f97470065dcf8495fdec3876b47792df.png",
  "sort": 3160
 },
 {
  "code": "U9",
  "shelf": "stationery",
  "name": "인덱스 반원 펀치",
  "line": "노트 끝에 반원 홈을 뚫어 손가락으로 바로 펼쳐요.",
  "checks": [
   "뚫을 수 있는 종이 두께",
   "칸 개수",
   "날 커버"
  ],
  "guides": [],
  "kw": "인덱스 펀치",
  "link": "https://link.coupang.com/a/jB6w0D3M28",
  "slink": "https://link.coupang.com/a/jB6xg0lIs0",
  "ptitle": "썬스타 인덱스 반원 펀치",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/158a/182f13cd84b4b217b3cac5296d632f79ed466424930c9465308537fc4597.jpg",
  "sort": 3170
 },
 {
  "code": "U10",
  "shelf": "stationery",
  "name": "투두리스트 코팅 보드 재료",
  "line": "할 일을 쓰고 지우는 보드를 만드는 코팅 재료예요.",
  "checks": [
   "보드마카로 지워지는지",
   "크기",
   "벽 부착 방식"
  ],
  "guides": [
   "H27",
   "H10"
  ],
  "kw": "투두리스트 보드",
  "link": "https://link.coupang.com/a/jB6xmEk7Qz",
  "slink": "https://link.coupang.com/a/jB6xC35I8i",
  "ptitle": "쉴드 투두리스트 코팅 보드 재료",
  "pimg": "https://thumbnail14.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/35503386193903-7bdb8ec5-5f5d-479c-967c-2c0fceb6f90c.jpg",
  "sort": 3180
 },
 {
  "code": "U11",
  "shelf": "stationery",
  "name": "오답노트 스티커",
  "line": "틀린 문제 옆에 붙여 다시 볼 이유를 적는 스티커예요.",
  "checks": [
   "칸 구성",
   "매수",
   "학년에 맞는 디자인"
  ],
  "guides": [
   "H36"
  ],
  "kw": "오답노트 스티커",
  "link": "https://link.coupang.com/a/jB6xIKpI2D",
  "slink": "https://link.coupang.com/a/jB6xZGzH1o",
  "ptitle": "Pick Your 오답노트 스티커",
  "pimg": "https://thumbnail9.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/fe26/8c3529a7ce96bf530059d658e5d8139c1cb1dd653fd81405e468ba94c097.png",
  "sort": 3190
 },
 {
  "code": "U12",
  "shelf": "stationery",
  "name": "암기 메모지",
  "line": "가리고 외우는 방식으로 쓰는 메모지예요.",
  "checks": [
   "장수와 크기",
   "필기구 번짐",
   "단어장과 같이 쓸지"
  ],
  "guides": [
   "H36"
  ],
  "kw": "암기 메모지",
  "link": "https://link.coupang.com/a/jB6x4OL2PI",
  "slink": "https://link.coupang.com/a/jB6yllLzwG",
  "ptitle": "SORIA 암기 메모지",
  "pimg": "https://t3c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5384/b31ce36354eb283a1196a05c26006c775f41231c02ac385d921c9b4e16ac.jpg",
  "sort": 3200
 },
 {
  "code": "U13",
  "shelf": "stationery",
  "name": "물감 펜",
  "line": "물감처럼 발색되는 펜이라 붓 없이 그림을 그려요.",
  "checks": [
   "색 개수",
   "옷에 묻었을 때 지워지는지",
   "사용 연령"
  ],
  "guides": [
   "H10"
  ],
  "kw": "물감 펜",
  "link": "https://link.coupang.com/a/jB6yq52czk",
  "slink": "https://link.coupang.com/a/jB6yN0Z9Ii",
  "ptitle": "따블리에 물감 펜",
  "pimg": "https://t1a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5244/b7c036d20ed7264c036747a3d40f2674fc3563a51485c0f307ad9a747f58.jpg",
  "sort": 3210
 },
 {
  "code": "U14",
  "shelf": "stationery",
  "name": "컬러링북",
  "line": "색칠하며 집중하는 아이용 그림책이에요.",
  "checks": [
   "연령에 맞는 그림 크기",
   "종이 두께(사인펜 번짐)",
   "장수"
  ],
  "guides": [
   "H10",
   "H33"
  ],
  "kw": "유아 컬러링북",
  "link": "https://link.coupang.com/a/jB6yXjQRvE",
  "slink": "https://link.coupang.com/a/jB6zj5aseq",
  "ptitle": "제이랜드 컬러링북",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/59e6/d912679b80db1d1dfb267e95f3a74ebdfdbf80f1ed50468d524ef200f32a.png",
  "sort": 3220
 },
 {
  "code": "U15",
  "shelf": "stationery",
  "name": "멀티펜",
  "line": "색 볼펜과 샤프를 한 자루에 넣은 펜이에요.",
  "checks": [
   "들어간 색과 기능",
   "리필 구하기",
   "그립 굵기"
  ],
  "guides": [],
  "kw": "멀티펜",
  "link": "https://link.coupang.com/a/jB6ztoZULQ",
  "slink": "https://link.coupang.com/a/jB6zP4aaU8",
  "ptitle": "펜텔 멀티펜",
  "pimg": "https://t2c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/1259/2b5506b27037ce10194ffc63bab00183f2ed557da0482cff5a54065cba1a.jpg",
  "sort": 3230
 },
 {
  "code": "U16",
  "shelf": "stationery",
  "name": "자동 복원 스프링 책꽂이",
  "line": "책을 빼도 남은 책이 쓰러지지 않게 잡아 줘요.",
  "checks": [
   "책상 폭과 책 높이",
   "스프링 힘",
   "칸 개수"
  ],
  "guides": [
   "H36",
   "H33"
  ],
  "kw": "스프링 책꽂이",
  "link": "https://link.coupang.com/a/jB6zZipu9c",
  "slink": "https://link.coupang.com/a/jB6AmatFvg",
  "ptitle": "자동 복원 스프링 책꽂이",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/e999/3d81e5bfbb0b17dea9ece9bdea3264c2cd9b5249dc3c95618cd3cdedd5f6.png",
  "sort": 3240
 },
 {
  "code": "U17",
  "shelf": "stationery",
  "name": "전자 메모패드",
  "line": "버튼 하나로 지워지는 그림판이라 종이를 아껴요.",
  "checks": [
   "화면 크기",
   "지우기 잠금 기능",
   "배터리 교체 방법"
  ],
  "guides": [
   "H10"
  ],
  "kw": "전자 메모패드",
  "link": "https://link.coupang.com/a/jB6AzXR1zg",
  "slink": "https://link.coupang.com/a/jB6ASmOxi0",
  "ptitle": "아띠래빗 LCD 곰돌이 드로잉패드, LCDPAD_01, 베이지",
  "pimg": "https://thumbnail8.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/3232/c40219d7ac82e14314e57a6dfcf75b5d01eeac5e3b817fd33c8425be276a.jpg",
  "sort": 3250
 },
 {
  "code": "U18",
  "shelf": "stationery",
  "name": "새해 플래너",
  "line": "새해 목표와 매일 지킬 습관을 적는 플래너예요.",
  "checks": [
   "날짜형인지 만년형인지",
   "하루 칸 크기",
   "해빗 트래커 페이지가 있는지"
  ],
  "guides": [
   "H11"
  ],
  "kw": "해빗트래커",
  "link": "https://link.coupang.com/a/jB6A5147LV",
  "slink": "https://link.coupang.com/a/jB6BogFqQS",
  "ptitle": "2027 성공 다이어리 데일리 플래너 양장, 네이비",
  "pimg": "https://thumbnail2.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/be73/13df96c91eb93de5bc21e209385e3e09b7bf58d58be828a3520119097d31.jpg",
  "sort": 3260
 },
 {
  "code": "R1",
  "shelf": "beauty",
  "name": "멜팅 립밤",
  "line": "색이 은은하게 도는 촉촉한 립밤이에요.",
  "checks": [
   "색상 번호",
   "향 유무",
   "개봉 후 사용기한"
  ],
  "guides": [],
  "kw": "멜팅 립밤",
  "link": "https://link.coupang.com/a/jB6Bxp5zRQ",
  "slink": "https://link.coupang.com/a/jB6BUlCJgW",
  "ptitle": "롬앤 멜팅 립밤",
  "pimg": "https://thumbnail9.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/8470/79641b925a3d31138b06176d63a1d28cbb50a5d475dae7b27df20121a433.jpg",
  "sort": 3270
 },
 {
  "code": "R2",
  "shelf": "beauty",
  "name": "바세린 립 테라피",
  "line": "작은 틴 케이스라 주머니에 넣고 다니기 좋아요.",
  "checks": [
   "향 종류",
   "용량",
   "개봉 후 사용기한"
  ],
  "guides": [],
  "kw": "바세린 립테라피",
  "link": "https://link.coupang.com/a/jB6B3wsRWe",
  "slink": "https://link.coupang.com/a/jB6Cqirvc4",
  "ptitle": "바세린 립 테라피 컬러 케어 립밤",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/649972774105900-712d2052-d069-4ed5-877b-b6f820ec8230.jpg",
  "sort": 3280
 },
 {
  "code": "R3",
  "shelf": "beauty",
  "name": "풋 필링 팩",
  "line": "양말처럼 신고 있다가 각질을 정리하는 발 팩이에요.",
  "checks": [
   "상처가 있으면 쓰지 않기",
   "사용 시간·주기",
   "성분 표시"
  ],
  "guides": [],
  "kw": "풋필링",
  "link": "https://link.coupang.com/a/jB6CzyF1lA",
  "slink": "https://link.coupang.com/a/jB6WHT9rK8",
  "ptitle": "에피엘르 풋 필링 팩",
  "pimg": "https://t4a.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/511b/b47106681a0ccd62b292e6725b76308e3c44994268a11db0cb87a51ae260.jpg",
  "sort": 3290
 },
 {
  "code": "R4",
  "shelf": "beauty",
  "name": "코 팩",
  "line": "코에 붙였다 떼는 팩이에요.",
  "checks": [
   "피부가 예민하면 사용 시간 짧게",
   "매수",
   "성분 표시"
  ],
  "guides": [],
  "kw": "코팩",
  "link": "https://link.coupang.com/a/jB65jqmOxo",
  "slink": "https://link.coupang.com/a/jB6W0gIzhA",
  "ptitle": "일소 코 팩",
  "pimg": "https://thumbnail12.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/31756397205263-3650ff09-64ea-4664-b2a8-947053dab2c1.jpg",
  "sort": 3300
 },
 {
  "code": "R5",
  "shelf": "beauty",
  "name": "바디 크림 대용량",
  "line": "온 가족이 겨울에 같이 바르는 바디 크림이에요.",
  "checks": [
   "용량당 가격",
   "향 유무",
   "아이와 같이 쓸지(사용 연령)"
  ],
  "guides": [
   "H07"
  ],
  "kw": "바디크림",
  "link": "https://link.coupang.com/a/jB6RjFeesK",
  "slink": "https://link.coupang.com/a/jB6Rz3LAJ2",
  "ptitle": "더마비 바디 크림 대용량",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/221788246795992-4411e647-4e90-4467-9ded-14d002ad9279.jpg",
  "sort": 3310
 },
 {
  "code": "R6",
  "shelf": "beauty",
  "name": "물결 고데기",
  "line": "물결 웨이브를 만드는 고데기예요.",
  "checks": [
   "배럴 크기",
   "온도 단계와 자동 꺼짐",
   "KC 표시"
  ],
  "guides": [
   "H80"
  ],
  "kw": "물결고데기",
  "link": "https://link.coupang.com/a/jB6RFI7chE",
  "slink": "https://link.coupang.com/a/jB6RV6NLaK",
  "ptitle": "보다나 물결 고데기",
  "pimg": "https://thumbnail13.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/777c/645248cad8da47178d057ae543e63b19c2ee9f4e60022635abc934f531d4.jpg",
  "sort": 3320
 },
 {
  "code": "R7",
  "shelf": "beauty",
  "name": "미니 앞머리 고데기",
  "line": "앞머리만 빠르게 손질하는 작은 고데기예요.",
  "checks": [
   "충전식인지 유선인지",
   "온도",
   "기내 반입 기준(배터리)"
  ],
  "guides": [
   "H49"
  ],
  "kw": "미니 고데기",
  "link": "https://link.coupang.com/a/jB6R1HnYZw",
  "slink": "https://link.coupang.com/a/jB6Sh74xkO",
  "ptitle": "미니 앞머리 고데기",
  "pimg": "https://thumbnail10.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/a7ca/5b1d27c7bf9d4e4ee6fbb8604daa6de1c3e72eceac258da7976c692daa8d.jpg",
  "sort": 3330
 },
 {
  "code": "R8",
  "shelf": "beauty",
  "name": "온도 변화 매니큐어",
  "line": "손 온도에 따라 색이 바뀌는 매니큐어예요.",
  "checks": [
   "색 구성",
   "리무버로 지워지는지",
   "아이용은 수성 제품으로"
  ],
  "guides": [],
  "kw": "컬러체인지 매니큐어",
  "link": "https://link.coupang.com/a/jB6SnLgWOq",
  "slink": "https://link.coupang.com/a/jB6SEb6sjk",
  "ptitle": "위드샨 온도 변화 매니큐어",
  "pimg": "https://t3c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1165025796152468-ce4ddbe4-7025-47f2-8f0d-2bf0a30af7d4.jpg",
  "sort": 3340
 },
 {
  "code": "R9",
  "shelf": "beauty",
  "name": "치크 블러셔",
  "line": "작은 크기라 파우치에 넣고 다니는 블러셔예요.",
  "checks": [
   "색상 번호",
   "제형(파우더·크림)",
   "개봉 후 사용기한"
  ],
  "guides": [],
  "kw": "블러셔",
  "link": "https://link.coupang.com/a/jB6SJHoTPE",
  "slink": "https://link.coupang.com/a/jB6S0c4hae",
  "ptitle": "삐아 치크 블러셔",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/798322849240280-05eb0a96-b71e-4ca4-ab85-cba05de4ee75.jpg",
  "sort": 3350
 },
 {
  "code": "R10",
  "shelf": "beauty",
  "name": "지우개 폼 클렌징",
  "line": "올리브영·다이소에서 많이 찾는 거품형 세안제예요.",
  "checks": [
   "용량",
   "피부에 맞는지 소량 먼저",
   "성분 표시"
  ],
  "guides": [],
  "kw": "셀리맥스 클렌징폼",
  "link": "https://link.coupang.com/a/jB6S9oLddI",
  "slink": "https://link.coupang.com/a/jB6TkQz9e8",
  "ptitle": "셀리맥스 베이킹 소다 딥 포어 지우개 폼 클렌징, 150ml",
  "pimg": "https://t3c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1046773635656631-1568af87-e602-4cda-a23f-1d855c895c2f.jpg",
  "sort": 3360
 },
 {
  "code": "R11",
  "shelf": "beauty",
  "name": "리들샷 앰플",
  "line": "SNS에서 많이 보인 앰플이에요. 따끔한 사용감이 있어 처음엔 낮은 단계부터 써요.",
  "checks": [
   "단계(숫자)별 차이",
   "피부에 맞는지 소량 먼저",
   "개봉 후 사용기한"
  ],
  "guides": [],
  "kw": "리들샷",
  "link": "https://link.coupang.com/a/jB6TuXdRgO",
  "slink": "https://link.coupang.com/a/jB6TFCv4FM",
  "ptitle": "브이티코스메틱 리들샷 100, 50ml",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/5df1/aba40cc969504cc4dce7baa63c130f9263e57b2eff31f6b7fc0b0e9d63df.jpg",
  "sort": 3370
 },
 {
  "code": "H1",
  "shelf": "nook",
  "name": "드라이기 거치대",
  "line": "벽에 붙여 드라이기를 걸어 두면 욕실 선반이 비어요.",
  "checks": [
   "드라이기 손잡이 굵기",
   "부착 방식(무타공·나사)",
   "전선 정리 고리"
  ],
  "guides": [
   "H18",
   "H39"
  ],
  "kw": "드라이기 거치대",
  "link": "https://link.coupang.com/a/jB9x2Zxemq",
  "slink": "https://link.coupang.com/a/jB9yjaXfau",
  "ptitle": "청년리빙 드라이기 거치대, 실버",
  "pimg": "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/1076302932877302-942fd406-fe47-4048-b4ee-1ef313a9d67c.jpg",
  "sort": 3380
 },
 {
  "code": "H2",
  "shelf": "nook",
  "name": "욕실장 수납 정리함",
  "line": "욕실장 안을 칸으로 나눠 작은 물건이 쓰러지지 않게 해요.",
  "checks": [
   "욕실장 안쪽 치수",
   "물 빠지는 구멍",
   "쌓을 수 있는지"
  ],
  "guides": [
   "H18",
   "H39"
  ],
  "kw": "욕실장 정리함",
  "link": "https://link.coupang.com/a/jB9yFbddMO",
  "slink": "https://link.coupang.com/a/jB9yTV4n0K",
  "ptitle": "수납킹 다용도 욕실 수납 정리함, 12개, 반투명",
  "pimg": "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/638c/9131eda097951e6fa9c3aff61c160d16dfe70d7ea2e78cc6743bc62a819f.png",
  "sort": 3390
 },
 {
  "code": "H3",
  "shelf": "nook",
  "name": "틈새 이동식 선반",
  "line": "냉장고 옆, 세탁기 옆 좁은 틈에 밀어 넣는 바퀴 달린 선반이에요.",
  "checks": [
   "틈의 폭과 깊이",
   "바퀴 잠금",
   "층마다 견디는 무게"
  ],
  "guides": [
   "H39"
  ],
  "kw": "틈새 이동식 선반",
  "link": "https://link.coupang.com/a/jB9zeeTAoC",
  "slink": "https://link.coupang.com/a/jB9zCZPDQ4",
  "ptitle": "코멧 이동식 틈새 선반, 그레이",
  "pimg": "https://t5c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/530963526039703-910aa9f2-aa65-4c24-a976-55939f741d55.jpg",
  "sort": 3400
 },
 {
  "code": "H4",
  "shelf": "nook",
  "name": "칸막이 의류 정리함",
  "line": "티셔츠·속옷을 칸마다 세워 넣어 한눈에 보여요.",
  "checks": [
   "서랍 안쪽 치수",
   "칸 크기",
   "접어서 보관 가능한지"
  ],
  "guides": [
   "H39",
   "H15"
  ],
  "kw": "칸막이 옷 정리함",
  "link": "https://link.coupang.com/a/jB9AdFMcRU",
  "slink": "https://link.coupang.com/a/jB9AAwo1oy",
  "ptitle": "디오셀 칸칸이 통풍 옷장 정리함 세트, 화이트, 4개",
  "pimg": "https://t2c.coupangcdn.com/thumbnails/remote/212x212ex/image/1025_amir_coupang_oct_80k/0ecb/6e213aec4c410f5e1f7c8e6fad70d6318f450fe79535b0a0a8419dfd72ac.jpg",
  "sort": 3410
 },
 {
  "code": "H5",
  "shelf": "nook",
  "name": "자석 벽걸이 랩 커팅기",
  "line": "냉장고에 붙여 두고 랩·호일을 깔끔하게 자르는 케이스예요.",
  "checks": [
   "쓰는 랩 폭(30cm 등)",
   "자석 세기",
   "칼날 안전 커버"
  ],
  "guides": [
   "H46"
  ],
  "kw": "자석 랩 커터",
  "link": "https://link.coupang.com/a/jB9Bbi9XwW",
  "slink": "https://link.coupang.com/a/jB9BybtGdo",
  "ptitle": "홈바내쓰 접착식 주방 랩 커터기 호일 커팅기, 2단, 다크그레이",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/a905/5561b52761b471f924515f1b9630898b83a6e7557760f69efba69ac965e7.jpg",
  "sort": 3420
 },
 {
  "code": "H6",
  "shelf": "nook",
  "name": "주방 리프트 선반",
  "line": "상부장 높은 칸 물건을 아래로 내려 꺼내는 선반이에요.",
  "checks": [
   "상부장 안쪽 치수",
   "버틸 수 있는 무게",
   "설치 방법"
  ],
  "guides": [
   "H39",
   "H79"
  ],
  "kw": "주방 리프트 선반",
  "link": "https://link.coupang.com/a/jB9SbJtXrM",
  "slink": "https://link.coupang.com/a/jB9SsbPiSW",
  "ptitle": "Mexholin 주방 리프팅 선반 상부장 수납 선반장, 31.5cm 그레이",
  "pimg": "https://thumbnail6.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/761b/914a1b276e298f607bd5a5ef7f71e3794f126854749ed29bc118b11b2374.jpg",
  "sort": 3430
 },
 {
  "code": "H7",
  "shelf": "nook",
  "name": "싱크대 하부장 선반",
  "line": "배수관을 피해 하부장 공간을 두 층으로 써요.",
  "checks": [
   "배수관 위치와 하부장 치수",
   "폭 조절 범위",
   "물에 강한 재질"
  ],
  "guides": [
   "H39",
   "H46"
  ],
  "kw": "싱크대 하부장 선반",
  "link": "https://link.coupang.com/a/jB9C6y88vA",
  "slink": "https://link.coupang.com/a/jB9Dtfab24",
  "ptitle": "디위닉 무타공 슬라이딩 싱크대 하부장 레일 선반",
  "pimg": "https://t1a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/fd34/b49c7a76b4d2bd2e1fff8ed59ec4ab46d8116c7ab4fc617dfebfaf0e4e43.jpg",
  "sort": 3440
 },
 {
  "code": "H8",
  "shelf": "nook",
  "name": "멀티탭 벽걸이 홀더",
  "line": "바닥에 굴러다니던 멀티탭을 벽이나 책상 옆에 걸어요.",
  "checks": [
   "멀티탭 크기",
   "부착 방식",
   "먼지 쌓이지 않는 자리"
  ],
  "guides": [
   "H39"
  ],
  "kw": "멀티탭 거치대 무타공",
  "link": "https://link.coupang.com/a/jCRMWD81a8",
  "slink": "https://link.coupang.com/a/jCRNddnh6W",
  "ptitle": "코지드 무타공 멀티탭 정리 거치대 브라켓 세트, 20개",
  "pimg": "https://thumbnail14.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/images/fd9a906d-3034-4b5d-9d64-3a2d24133cc27797478866735444611.jpg",
  "sort": 3450
 },
 {
  "code": "H9",
  "shelf": "nook",
  "name": "냄비 뚜껑 정리 걸이",
  "line": "쌓아 두던 냄비 뚜껑을 문이나 벽에 세워 걸어요.",
  "checks": [
   "뚜껑 크기",
   "부착 위치",
   "견디는 무게"
  ],
  "guides": [
   "H46"
  ],
  "kw": "냄비뚜껑 거치대",
  "link": "https://link.coupang.com/a/jCRNxUzbZQ",
  "slink": "https://link.coupang.com/a/jCRNTy2T5o",
  "ptitle": "블루무역 냄비 뚜껑 및 조리도구 받침대",
  "pimg": "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/70fc/04a25c4f1b0d00591878659db93d570b7f6d332c368ab5f191461c046d36.jpg",
  "sort": 3460
 },
 {
  "code": "H10",
  "shelf": "nook",
  "name": "흡착 무타공 욕실 선반",
  "line": "구멍 안 뚫고 타일에 붙이는 진공 흡착 선반이에요.",
  "checks": [
   "붙일 면(매끈한 타일인지)",
   "견디는 무게",
   "흡착 다시 조이는 방법"
  ],
  "guides": [
   "H18"
  ],
  "kw": "흡착 욕실선반",
  "link": "https://link.coupang.com/a/jCROufZdD2",
  "slink": "https://link.coupang.com/a/jCROQ9aqlg",
  "ptitle": "리틀보이 초강력 진공흡착 무타공 욕실선반",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/c445/e6d9465b2235924355d3ac4e12eb6e4c2f62e7d632bb9f1ee39dee497afc.png",
  "sort": 3470
 },
 {
  "code": "H11",
  "shelf": "nook",
  "name": "자석 케이블 홀더",
  "line": "충전 케이블 끝을 자석으로 잡아 침대 뒤나 바닥으로 떨어지지 않게 해요.",
  "checks": [
   "케이블 굵기",
   "부착 방식",
   "개수"
  ],
  "guides": [],
  "kw": "자석 케이블 홀더",
  "link": "https://link.coupang.com/a/jCRPrO084a",
  "slink": "https://link.coupang.com/a/jCRPPfXaJE",
  "ptitle": "신지모루 마그네틱 케이블 홀더 캡, 4개",
  "pimg": "https://thumbnail3.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/72498291507887-59bf8715-06e0-4851-a468-3c05ec74f94e.jpg",
  "sort": 3480
 },
 {
  "code": "J1",
  "shelf": "car",
  "name": "차 문턱 스크래치 방지 테이프",
  "line": "타고 내릴 때 신발에 긁히는 문턱에 붙이는 투명 보호 테이프예요.",
  "checks": [
   "차종별 문턱 길이",
   "붙이기 전 기름기 닦기",
   "떼어낼 때 자국"
  ],
  "guides": [
   "F74"
  ],
  "kw": "차량 문턱 보호 테이프",
  "link": "https://link.coupang.com/a/jCRqVsehUG",
  "slink": "https://link.coupang.com/a/jCRrb32ZOK",
  "ptitle": "자동차 도어스텝 스크래치 방지 보호 테이프, 투명",
  "pimg": "https://thumbnail2.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/7552/c8b6526f73dc8de61457fda108ef383aefb3be01154142523558e1c09293.jpg",
  "sort": 3490
 },
 {
  "code": "J2",
  "shelf": "car",
  "name": "가죽 보수 시트",
  "line": "찢어진 시트나 소파 가죽 위에 붙여 가리는 시트예요.",
  "checks": [
   "원래 가죽과 비슷한 색",
   "크기(잘라 쓰기)",
   "열·물에 견디는지"
  ],
  "guides": [],
  "kw": "가죽 보수 시트",
  "link": "https://link.coupang.com/a/jCRrwV8fOS",
  "slink": "https://link.coupang.com/a/jCRrM8f6Rw",
  "ptitle": "러블리팜 리노 가죽 보수 시트지, 다크그레이",
  "pimg": "https://t3c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/52333801204954-c95f79cb-0a7b-44a6-bb44-eb32a4a79fa7.png",
  "sort": 3500
 },
 {
  "code": "J3",
  "shelf": "car",
  "name": "차량 컵홀더 확장 고정대",
  "line": "큰 텀블러도 흔들리지 않게 컵홀더를 넓혀 줘요.",
  "checks": [
   "차 컵홀더 지름",
   "넣을 텀블러 지름",
   "기어 조작을 방해하지 않는지"
  ],
  "guides": [
   "F74"
  ],
  "kw": "차량용 컵홀더 확장",
  "link": "https://link.coupang.com/a/jCRr7dNXCC",
  "slink": "https://link.coupang.com/a/jCRstSaxfo",
  "ptitle": "벤오토 2in1 차량용 사이즈 조절 컵홀더, 블랙",
  "pimg": "https://thumbnail2.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/962630076932388-46dd4189-46b6-4873-8d8d-5d99f0eb438a.jpg",
  "sort": 3510
 },
 {
  "code": "J4",
  "shelf": "car",
  "name": "차량 도어 스텝",
  "line": "문고리에 걸고 밟아 지붕 눈이나 루프 짐을 정리해요.",
  "checks": [
   "견디는 무게",
   "문고리 걸쇠 호환",
   "차 도장 긁힘 방지 패드"
  ],
  "guides": [
   "F74"
  ],
  "kw": "차량용 도어스텝",
  "link": "https://link.coupang.com/a/jCRs4LSutM",
  "slink": "https://link.coupang.com/a/jCRtrNWpSm",
  "ptitle": "타이탄 루프탑 도어 스텝, 오렌지",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/image_audit/prod/fcbbc85f-7000-56a2-a0af-4ce3935808bb_fixing_v2.png",
  "sort": 3520
 },
 {
  "code": "J5",
  "shelf": "car",
  "name": "문콕 덴트 흡착기",
  "line": "작은 문콕 자국을 흡착판으로 당겨 보는 셀프 도구예요.",
  "checks": [
   "작은 찌그러짐에만(도장 손상은 정비소)",
   "흡착판 크기 구성",
   "날씨가 따뜻할 때 작업"
  ],
  "guides": [
   "F74"
  ],
  "kw": "덴트 복원 흡착기",
  "link": "https://link.coupang.com/a/jCRt2mhBRI",
  "slink": "https://link.coupang.com/a/jCRuo1ieeO",
  "ptitle": "유용몰 자동차 찌그러짐 복원 셀프 흡착기 덴트플러, 블랙",
  "pimg": "https://t2c.coupangcdn.com/thumbnails/remote/212x212ex/image/vendor_inventory/e9f3/4f31de645568b7fc876e0ad2b47c35945c369874c47c320212216e09d431.png",
  "sort": 3530
 },
 {
  "code": "J6",
  "shelf": "car",
  "name": "핸들 거치 차량 테이블",
  "line": "주차 중 핸들에 걸어 식사나 노트북 받침으로 써요.",
  "checks": [
   "운전 전에는 꼭 빼기",
   "핸들 크기 호환",
   "상판 크기"
  ],
  "guides": [
   "F74"
  ],
  "kw": "차량용 핸들 테이블",
  "link": "https://link.coupang.com/a/jCRuZDpmAm",
  "slink": "https://link.coupang.com/a/jCRvmC3xMO",
  "ptitle": "카템 다용도 차량용 핸들 테이블 CT019, 블랙",
  "pimg": "https://t2a.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/10596316694338-e3ddee8e-1b04-46b1-8927-ba4b847a0415.jpg",
  "sort": 3540
 },
 {
  "code": "J7",
  "shelf": "car",
  "name": "자석 문콕 방지 가드",
  "line": "주차할 때 문에 붙여 옆 차 문에 부딪히는 걸 막아요.",
  "checks": [
   "자석 세기와 도장 긁힘",
   "주행 전 떼기",
   "길이"
  ],
  "guides": [
   "F74"
  ],
  "kw": "자석 문콕방지 가드",
  "link": "https://link.coupang.com/a/jCRvXat8TI",
  "slink": "https://link.coupang.com/a/jCRwj3wHCu",
  "ptitle": "벤딕트 차량용 문콕방지 도어가드 ver 2 자석형, 매트 블랙",
  "pimg": "https://thumbnail1.coupangcdn.com/thumbnails/remote/212x212ex/image/rs_quotation_api/o0fgtyzm/f9e5962cdf204f249afbbbc6a40c0005.jpg",
  "sort": 3550
 },
 {
  "code": "J8",
  "shelf": "car",
  "name": "사이드미러 스퀴지",
  "line": "비 오는 날 차 안에서 사이드미러 물방울을 닦아요.",
  "checks": [
   "손잡이 길이",
   "고무날 교체",
   "보관 위치"
  ],
  "guides": [
   "F74"
  ],
  "kw": "사이드미러 스퀴지",
  "link": "https://link.coupang.com/a/jCTR046aJw",
  "slink": "https://link.coupang.com/a/jCTShDqxps",
  "ptitle": "리빙메이커 차량용 길이조절 사이드미러 빗물 제거 스퀴지, 4개",
  "pimg": "https://t1c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/4a2fb121-b677-4d9a-9cca-a69193bbfab59580435268536111975.png",
  "sort": 3560
 },
 {
  "code": "J9",
  "shelf": "car",
  "name": "무선 타이어 공기주입기",
  "line": "타이어 공기압을 혼자 맞추는 충전식 펌프예요.",
  "checks": [
   "차량 권장 공기압 확인",
   "충전 방식과 사용 시간",
   "자전거·공 노즐 포함"
  ],
  "guides": [
   "F74"
  ],
  "kw": "무선 타이어 공기주입기",
  "link": "https://link.coupang.com/a/jCRMl2BogS",
  "slink": "https://link.coupang.com/a/jCRMCcqptk",
  "ptitle": "벤딕트 무선 타이어 공기압 주입기 7500mAh",
  "pimg": "https://t3c.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/45978030157430-69cb431b-6219-44a1-9e58-d92e3cf90f7a.jpg",
  "sort": 3570
 }
];
