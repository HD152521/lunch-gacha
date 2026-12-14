export type CategoryKey =
  | "korean"
  | "chinese"
  | "japanese"
  | "western"
  | "snack"
  | "asian"
  | "fastfood";
export type TimeKey = "breakfast" | "lunch" | "dinner" | "latenight";
export type PeopleKey = "solo" | "pair" | "group";
export type BudgetKey = "light" | "normal" | "flex";
export type VibeKey = "soup" | "spicy" | "light" | "hearty" | "noodle" | "rice";

export type Menu = {
  id: string;
  name: string;
  emoji: string;
  category: CategoryKey;
  times: TimeKey[];
  people: PeopleKey[];
  budget: BudgetKey[];
  vibes: VibeKey[];
  line: string;
};

type Option<K extends string> = { key: K; label: string; emoji: string; hint?: string };

export const CATEGORIES: Option<CategoryKey>[] = [
  { key: "korean", label: "한식", emoji: "🍚" },
  { key: "chinese", label: "중식", emoji: "🥢" },
  { key: "japanese", label: "일식", emoji: "🍣" },
  { key: "western", label: "양식", emoji: "🍝" },
  { key: "snack", label: "분식", emoji: "🍢" },
  { key: "asian", label: "아시안", emoji: "🌿" },
  { key: "fastfood", label: "패스트푸드", emoji: "🍔" },
];

export const TIMES: Option<TimeKey>[] = [
  { key: "breakfast", label: "아침", emoji: "🌅" },
  { key: "lunch", label: "점심", emoji: "☀️" },
  { key: "dinner", label: "저녁", emoji: "🌆" },
  { key: "latenight", label: "야식", emoji: "🌙" },
];

export const PEOPLE: Option<PeopleKey>[] = [
  { key: "solo", label: "혼밥", emoji: "🙋" },
  { key: "pair", label: "2인", emoji: "👫" },
  { key: "group", label: "여럿", emoji: "👨‍👩‍👧‍👦" },
];

export const BUDGETS: Option<BudgetKey>[] = [
  { key: "light", label: "가볍게", emoji: "🪙", hint: "1만 원 안팎" },
  { key: "normal", label: "보통", emoji: "💵", hint: "1~2만 원" },
  { key: "flex", label: "플렉스", emoji: "💎", hint: "2만 원 이상" },
];

export const VIBES: Option<VibeKey>[] = [
  { key: "soup", label: "국물", emoji: "🥣" },
  { key: "spicy", label: "매운", emoji: "🌶️" },
  { key: "light", label: "가벼운", emoji: "🥗" },
  { key: "hearty", label: "든든한", emoji: "💪" },
  { key: "noodle", label: "면", emoji: "🍜" },
  { key: "rice", label: "밥", emoji: "🍚" },
];

export const labelOf = {
  category: Object.fromEntries(CATEGORIES.map((o) => [o.key, o.label])) as Record<CategoryKey, string>,
  time: Object.fromEntries(TIMES.map((o) => [o.key, o.label])) as Record<TimeKey, string>,
  people: Object.fromEntries(PEOPLE.map((o) => [o.key, o.label])) as Record<PeopleKey, string>,
  budget: Object.fromEntries(BUDGETS.map((o) => [o.key, o.label])) as Record<BudgetKey, string>,
  vibe: Object.fromEntries(VIBES.map((o) => [o.key, o.label])) as Record<VibeKey, string>,
};

const TIME_CODE: Record<string, TimeKey> = { B: "breakfast", L: "lunch", D: "dinner", N: "latenight" };
const PEOPLE_CODE: Record<string, PeopleKey> = { S: "solo", P: "pair", G: "group" };
const BUDGET_CODE: Record<string, BudgetKey> = { L: "light", N: "normal", F: "flex" };

function decode<T>(codes: string, table: Record<string, T>): T[] {
  return codes.split("").map((c) => {
    const value = table[c];
    if (!value) throw new Error(`Unknown code: ${c}`);
    return value;
  });
}

/**
 * 메뉴 정의 헬퍼
 * times: B(아침) L(점심) D(저녁) N(야식)
 * people: S(혼밥) P(2인) G(여럿)
 * budget: L(가볍게) N(보통) F(플렉스)
 */
function m(
  id: string,
  name: string,
  emoji: string,
  category: CategoryKey,
  times: string,
  people: string,
  budget: string,
  vibes: VibeKey[],
  line: string,
): Menu {
  return {
    id,
    name,
    emoji,
    category,
    times: decode(times, TIME_CODE),
    people: decode(people, PEOPLE_CODE),
    budget: decode(budget, BUDGET_CODE),
    vibes,
    line,
  };
}

export const MENUS: Menu[] = [
  // 한식
  m("kimchi-jjigae", "김치찌개", "🍲", "korean", "LD", "SPG", "LN", ["soup", "spicy", "rice", "hearty"], "묵은지 한 숟갈이면 오늘 하루 리셋 완료."),
  m("doenjang-jjigae", "된장찌개", "🥘", "korean", "BLD", "SPG", "LN", ["soup", "rice", "hearty"], "엄마 밥상이 생각날 땐 역시 구수한 된장."),
  m("sundubu", "순두부찌개", "🍲", "korean", "BLD", "SPG", "L", ["soup", "spicy", "rice"], "보들보들 순두부에 날계란 하나 톡."),
  m("budae-jjigae", "부대찌개", "🍲", "korean", "LDN", "PG", "N", ["soup", "spicy", "hearty", "noodle"], "라면사리 추가는 국룰이죠."),
  m("dwaeji-gukbap", "돼지국밥", "🍲", "korean", "BLDN", "SPG", "L", ["soup", "hearty", "rice"], "부추 듬뿍 넣은 뜨끈한 국물에 속이 확 풀려요."),
  m("sundae-gukbap", "순대국밥", "🍲", "korean", "BLDN", "SPG", "L", ["soup", "hearty", "rice"], "다대기 풀고 들깨가루 솔솔, 완벽해요."),
  m("seolleongtang", "설렁탕", "🥣", "korean", "BLD", "SPG", "N", ["soup", "hearty", "rice"], "깍두기 국물 살짝 부어 먹는 바로 그 맛."),
  m("galbitang", "갈비탕", "🍖", "korean", "LD", "SPG", "NF", ["soup", "hearty", "rice"], "뼈에서 살이 쏙 빠지는 날엔 기분도 쏙."),
  m("haejangguk", "해장국", "🍲", "korean", "BLN", "SPG", "L", ["soup", "spicy", "hearty", "rice"], "어젯밤의 나에게 건네는 따뜻한 사과."),
  m("bibimbap", "비빔밥", "🍚", "korean", "BLD", "SPG", "L", ["rice", "light"], "고추장 한 숟갈, 쓱쓱 비비면 끝."),
  m("jeyuk", "제육볶음", "🐷", "korean", "LD", "SPG", "L", ["rice", "spicy", "hearty"], "공깃밥 추가는 미리 각오하세요."),
  m("bulgogi", "불고기", "🥩", "korean", "LD", "SPG", "NF", ["rice", "hearty"], "달짝지근한 불고기는 실패가 없어요."),
  m("samgyeopsal", "삼겹살", "🥓", "korean", "DN", "PG", "NF", ["hearty"], "지글지글 소리부터 맛있는 저녁."),
  m("dakgalbi", "닭갈비", "🍗", "korean", "LD", "PG", "N", ["spicy", "hearty", "rice"], "마무리 볶음밥까지가 한 세트예요."),
  m("jjimdak", "찜닭", "🍗", "korean", "LD", "PG", "N", ["hearty", "rice", "noodle"], "당면 건져 먹는 재미가 쏠쏠해요."),
  m("bossam", "보쌈", "🥬", "korean", "DN", "PG", "F", ["hearty"], "야들야들 수육에 김치 한 점 올려서."),
  m("jokbal", "족발", "🍖", "korean", "DN", "PG", "NF", ["hearty"], "쫀득한 콜라겐, 오늘은 피부 관리하는 날."),
  m("naengmyeon", "냉면", "🍜", "korean", "LD", "SPG", "LN", ["noodle", "light"], "살얼음 동동, 속까지 시원하게."),
  m("kalguksu", "칼국수", "🍜", "korean", "LD", "SPG", "L", ["soup", "noodle"], "바지락 넉넉한 국물에 쫄깃한 면발."),
  m("sujebi", "수제비", "🥣", "korean", "LD", "SP", "L", ["soup", "light"], "비 오는 날엔 역시 얇게 뜯은 수제비."),
  m("yukgaejang", "육개장", "🌶️", "korean", "LD", "SPG", "N", ["soup", "spicy", "hearty", "rice"], "얼큰하게 땀 한 번 쭉 빼고 가요."),
  m("samgyetang", "삼계탕", "🐔", "korean", "LD", "SP", "NF", ["soup", "hearty"], "보양이 필요할 땐 닭 한 마리 통째로."),
  m("gamjatang", "감자탕", "🥔", "korean", "DN", "PG", "N", ["soup", "spicy", "hearty"], "뼈 발라 먹다 보면 대화가 사라져요."),
  m("nakji-bokkeum", "낙지볶음", "🐙", "korean", "LD", "SP", "N", ["spicy", "rice"], "매콤한 낙지에 콩나물 넣고 비벼 한 입."),
  m("godeungeo", "고등어구이 백반", "🐟", "korean", "BLD", "SP", "L", ["rice", "light"], "바삭한 껍질에 하얀 쌀밥, 백반의 정석."),
  m("haemul-pajeon", "해물파전", "🥞", "korean", "DN", "PG", "N", ["hearty"], "지글지글 부치는 소리에 막걸리가 당겨요."),
  m("gopchang", "곱창", "🔥", "korean", "DN", "PG", "F", ["hearty"], "오늘 고생했어요, 곱창 한 점 하고 가요."),
  m("modeum-hoe", "모둠회", "🐟", "korean", "DN", "PG", "F", ["light"], "쫄깃한 광어 한 점에 초장 콕."),
  m("kimchi-bokkeumbap", "김치볶음밥", "🍳", "korean", "LDN", "S", "L", ["rice", "spicy"], "계란 프라이 하나 올리면 완성."),
  m("ganjang-gejang", "간장게장", "🦀", "korean", "LD", "PG", "F", ["rice"], "밥도둑 검거 실패, 오늘도 밥 털렸어요."),
  m("bukeoguk", "북엇국", "🥣", "korean", "BL", "S", "L", ["soup", "light", "rice"], "아침 속을 부드럽게 깨우는 한 그릇."),
  m("jeonbokjuk", "전복죽", "🥣", "korean", "BL", "S", "N", ["light", "rice"], "속이 편해야 하루가 편해요."),
  m("makguksu", "막국수", "🍜", "korean", "LD", "SP", "L", ["noodle", "light"], "메밀 향 솔솔, 담백하게 한 그릇."),
  m("dakbokkeumtang", "닭볶음탕", "🍗", "korean", "DN", "PG", "N", ["spicy", "hearty", "soup", "rice"], "감자 하나 으깨서 국물에 비비면 끝."),
  m("yukhoe-bibimbap", "육회비빔밥", "🥩", "korean", "LD", "SP", "NF", ["rice", "light"], "고소한 육회와 참기름의 찰떡 만남."),
  m("hoedeopbap", "회덮밥", "🐠", "korean", "L", "S", "N", ["rice", "light"], "새콤달콤 초고추장에 쓱쓱 비벼요."),
  m("bibim-guksu", "비빔국수", "🍜", "korean", "LN", "SP", "L", ["noodle", "spicy", "light"], "새콤매콤 비빔국수로 입맛 살리기."),
  m("janchi-guksu", "잔치국수", "🍜", "korean", "LD", "S", "L", ["noodle", "soup", "light"], "멸치 육수 한 모금에 마음이 편해져요."),
  m("ganjang-gyeranbap", "간장계란밥", "🍳", "korean", "BN", "S", "L", ["rice", "light"], "버터 한 조각 넣으면 호텔 조식 부럽지 않아요."),
  m("nurungji", "누룽지", "🍚", "korean", "B", "S", "L", ["light", "soup"], "구수한 누룽지로 빈속을 살살 달래요."),
  m("galbi", "소갈비구이", "🥩", "korean", "D", "PG", "F", ["hearty"], "오늘은 기념일 아니어도 갈비 먹는 날."),
  m("daege", "대게찜", "🦀", "korean", "DN", "PG", "F", ["hearty"], "살 바르느라 손은 바빠도 마음은 행복한 밤."),
  m("jjukkumi", "쭈꾸미볶음", "🐙", "korean", "LD", "PG", "N", ["spicy", "rice"], "불맛 가득 쭈꾸미, 치즈 사리는 선택이 아닌 필수."),

  // 분식
  m("tteokbokki", "떡볶이", "🌶️", "snack", "LDN", "SPG", "L", ["spicy"], "매콤달달, 스트레스엔 떡볶이가 약이에요."),
  m("gimbap", "김밥", "🍙", "snack", "BL", "S", "L", ["light", "rice"], "한 줄이면 든든, 두 줄이면 행복."),
  m("ramyeon", "라면", "🍜", "snack", "LDN", "S", "L", ["noodle", "soup", "spicy"], "물 550ml, 그 어려운 걸 오늘도 해냅니다."),
  m("rabokki", "라볶이", "🍝", "snack", "LDN", "SP", "L", ["noodle", "spicy"], "떡볶이와 라면, 둘 다 포기 못 해요."),
  m("sundae", "순대", "🌭", "snack", "LN", "SP", "L", ["hearty"], "떡볶이 국물에 콕 찍어 드세요."),
  m("eomuktang", "어묵탕", "🍢", "snack", "DN", "SP", "L", ["soup", "light"], "뜨끈한 국물 한 컵이 위로가 되는 밤."),
  m("twigim", "모둠 튀김", "🍤", "snack", "LN", "SP", "L", ["hearty"], "오징어튀김, 김말이… 고르는 게 제일 어려워요."),
  m("jjolmyeon", "쫄면", "🍜", "snack", "L", "SP", "L", ["noodle", "spicy", "light"], "새콤매콤 쫄깃쫄깃, 입맛이 확 살아나요."),
  m("mandu", "만두", "🥟", "snack", "BLN", "SPG", "L", ["light"], "속이 꽉 찬 찐만두냐, 바삭한 군만두냐."),
  m("toast", "길거리 토스트", "🥪", "snack", "B", "S", "L", ["light"], "아침엔 달달한 계란 토스트가 국룰."),
  m("omurice", "오므라이스", "🍳", "snack", "LD", "S", "L", ["rice", "light"], "케첩으로 하트 하나 그려서 드세요."),
  m("dakgangjeong", "닭강정", "🍗", "snack", "DN", "SPG", "L", ["hearty", "spicy"], "달콤바삭, 식어도 맛있는 반전 매력."),
  m("convenience", "편의점 꿀조합", "🏪", "snack", "N", "S", "L", ["noodle", "hearty"], "삼각김밥 + 컵라면, 야식계의 스테디셀러."),
  m("cupbap", "컵밥", "🥡", "snack", "LN", "S", "L", ["rice", "hearty"], "빠르고 든든하게, 바쁜 날의 해결사."),

  // 중식
  m("jjajangmyeon", "짜장면", "🍜", "chinese", "LD", "SPG", "L", ["noodle", "hearty"], "이삿날 아니어도 먹어도 돼요."),
  m("jjamppong", "짬뽕", "🍜", "chinese", "LD", "SPG", "L", ["noodle", "soup", "spicy"], "불맛 가득 얼큰한 국물에 홍합 한가득."),
  m("tangsuyuk", "탕수육", "🍖", "chinese", "DN", "PG", "N", ["hearty"], "부먹이냐 찍먹이냐, 그것이 문제로다."),
  m("malatang", "마라탕", "🌶️", "chinese", "LDN", "SPG", "LN", ["soup", "spicy", "noodle"], "얼얼한 그 맛, 한 번 빠지면 못 나와요."),
  m("malaxiangguo", "마라샹궈", "🌶️", "chinese", "LD", "PG", "NF", ["spicy", "hearty"], "꿔바로우까지 시키면 완벽한 조합."),
  m("bokkeumbap", "중화 볶음밥", "🍳", "chinese", "LD", "S", "L", ["rice"], "고슬고슬 볶음밥에 짜장 소스 살짝."),
  m("japchaebap", "잡채밥", "🍚", "chinese", "LD", "S", "L", ["rice", "hearty"], "윤기 좔좔 잡채를 밥 위에 듬뿍."),
  m("kkanpunggi", "깐풍기", "🍗", "chinese", "DN", "PG", "NF", ["spicy", "hearty"], "달콤매콤한 소스에 바삭한 닭고기."),
  m("yangjangpi", "양장피", "🥢", "chinese", "D", "PG", "F", ["light"], "알록달록 해산물에 톡 쏘는 겨자."),
  m("mapo-dubu", "마파두부밥", "🌶️", "chinese", "LD", "S", "L", ["spicy", "rice"], "두부로 가볍게, 마라 향은 진하게."),
  m("xiaolongbao", "샤오롱바오", "🥟", "chinese", "LD", "SP", "NF", ["light"], "육즙이 터지니 숟가락은 꼭 받치세요."),
  m("huoguo", "훠궈", "🫕", "chinese", "DN", "PG", "F", ["soup", "spicy", "hearty"], "끓이면서 먹는 재미, 다 같이 둘러앉아요."),
  m("yangkkochi", "양꼬치", "🍢", "chinese", "DN", "PG", "NF", ["hearty"], "쯔란 콕콕, 시원한 음료 한 잔 곁들여서."),

  // 일식
  m("donkatsu", "돈까스", "🍖", "japanese", "LD", "SPG", "LN", ["hearty", "rice"], "겉바속촉, 소스 듬뿍 찍어서 한 입."),
  m("sushi", "초밥", "🍣", "japanese", "LD", "SPG", "NF", ["light", "rice"], "회전초밥 레일 앞에서 고민하는 즐거움."),
  m("ramen", "라멘", "🍜", "japanese", "LDN", "SP", "N", ["soup", "noodle", "hearty"], "진한 돈코츠 국물에 차슈 한 장."),
  m("udon", "우동", "🍜", "japanese", "LDN", "SP", "L", ["soup", "noodle", "light"], "탱글한 면발에 따끈한 국물 한 모금."),
  m("soba", "냉메밀소바", "🍜", "japanese", "L", "SP", "L", ["noodle", "light"], "시원한 쯔유에 메밀면 퐁당."),
  m("katsudon", "가츠동", "🍱", "japanese", "LD", "S", "LN", ["rice", "hearty"], "돈까스 위에 몽글몽글 계란 이불."),
  m("gyudon", "규동", "🍚", "japanese", "BLD", "S", "L", ["rice", "hearty"], "빠르고 든든하게, 혼밥의 영원한 친구."),
  m("japanese-curry", "일본식 카레", "🍛", "japanese", "LD", "SP", "L", ["rice", "hearty"], "하루 지난 카레가 더 맛있다는 건 비밀."),
  m("okonomiyaki", "오코노미야키", "🥞", "japanese", "DN", "PG", "N", ["hearty"], "가쓰오부시가 춤추는 걸 구경하세요."),
  m("takoyaki", "타코야키", "🐙", "japanese", "N", "SP", "L", ["light"], "입천장 조심! 겉은 바삭, 속은 촉촉."),
  m("yakitori", "야키토리", "🍢", "japanese", "DN", "SPG", "NF", ["hearty"], "이자카야 감성으로 하이볼 한 잔."),
  m("sakedon", "연어덮밥", "🍣", "japanese", "LD", "S", "N", ["light", "rice"], "윤기 흐르는 연어가 밥 위에 한가득."),
  m("shabu", "샤브샤브", "🥘", "japanese", "D", "PG", "NF", ["soup", "light"], "채소 듬뿍, 마지막 죽까지 알차게."),
  m("omakase", "스시 오마카세", "🍣", "japanese", "D", "SP", "F", ["light", "rice"], "오늘은 나를 위한 작은 사치."),

  // 양식
  m("cream-pasta", "크림 파스타", "🍝", "western", "LD", "SP", "N", ["noodle", "hearty"], "꾸덕한 크림 소스, 빵으로 싹싹 닦아 먹기."),
  m("tomato-pasta", "토마토 파스타", "🍝", "western", "LD", "SP", "N", ["noodle", "light"], "새콤한 토마토 소스로 기분 전환."),
  m("aglio-olio", "알리오 올리오", "🧄", "western", "LD", "SP", "N", ["noodle", "light"], "마늘 향 가득, 심플해서 더 맛있어요."),
  m("steak", "스테이크", "🥩", "western", "D", "SP", "F", ["hearty"], "오늘은 플렉스, 미디엄 레어로 부탁해요."),
  m("risotto", "치즈 리조또", "🧀", "western", "LD", "SP", "N", ["rice", "hearty"], "부드럽게 퍼지는 치즈의 위로."),
  m("salad", "샐러드", "🥗", "western", "BL", "S", "LN", ["light"], "가볍게 먹고 오후를 산뜻하게."),
  m("brunch", "브런치 플레이트", "🍳", "western", "BL", "SP", "NF", ["light"], "느긋한 아침, 에그 베네딕트 한 접시."),
  m("sandwich", "샌드위치", "🥪", "western", "BL", "S", "L", ["light"], "한 손에 들고 가볍게 한 끼."),
  m("hamburg-steak", "함박스테이크", "🍖", "western", "LD", "SP", "N", ["hearty", "rice"], "칼을 대면 육즙이 주르륵, 반숙 계란은 필수."),
  m("bbq-platter", "바비큐 플래터", "🍖", "western", "D", "G", "F", ["hearty"], "다 같이 손으로 뜯어 먹는 날."),
  m("poke", "포케", "🥗", "western", "L", "S", "N", ["light", "rice"], "알록달록 건강하게, 소스는 넉넉히."),
  m("tacos", "타코", "🌮", "western", "LDN", "SPG", "N", ["light", "spicy"], "라임 한 번 쭉 짜서 한입에 앙."),
  m("burrito", "부리또", "🌯", "western", "L", "S", "LN", ["hearty", "rice"], "한 손으로 해결하는 든든한 한 끼."),
  m("bagel", "베이글", "🥯", "western", "B", "S", "L", ["light"], "크림치즈 듬뿍, 커피랑 찰떡궁합."),
  m("hotel-buffet", "호텔 조식 뷔페", "🥐", "western", "B", "SPG", "F", ["hearty", "light"], "오늘 아침만큼은 내가 VIP."),
  m("cereal", "그릭요거트 볼", "🥣", "western", "B", "S", "L", ["light"], "바쁜 아침엔 3분 컷 한 그릇."),

  // 아시안
  m("pho", "쌀국수", "🍜", "asian", "BLDN", "SP", "LN", ["soup", "noodle", "light"], "고수는 넣을까 말까, 그게 고민이죠."),
  m("pad-thai", "팟타이", "🍝", "asian", "LD", "SP", "N", ["noodle"], "땅콩 가루 솔솔, 새콤달콤 볶음면."),
  m("tom-yum", "똠얌꿍", "🍤", "asian", "LD", "SP", "NF", ["soup", "spicy"], "시고 맵고 달고, 혀가 바빠지는 맛."),
  m("indian-curry", "인도 커리", "🍛", "asian", "LD", "SPG", "N", ["rice", "hearty", "spicy"], "갓 구운 난에 커리 듬뿍 찍어서."),
  m("nasi-goreng", "나시고랭", "🍳", "asian", "LD", "S", "N", ["rice", "spicy"], "인도네시아식 볶음밥에 계란 프라이 하나."),
  m("banh-mi", "반미", "🥖", "asian", "BL", "S", "L", ["light"], "바삭한 바게트에 고수 향 한가득."),
  m("bun-cha", "분짜", "🍜", "asian", "L", "SP", "N", ["noodle", "light"], "숯불 향 고기를 새콤한 소스에 퐁당."),
  m("wolnamssam", "월남쌈", "🥬", "asian", "LD", "PG", "N", ["light"], "싸 먹는 재미에 채소는 덤으로 듬뿍."),
  m("kapow", "태국식 바질 덮밥", "🌿", "asian", "L", "S", "N", ["rice", "spicy"], "바질 향 솔솔, 매콤한 태국식 한 접시."),
  m("kebab", "케밥", "🥙", "asian", "LN", "S", "L", ["hearty"], "든든한 고기에 소스 듬뿍, 늦은 밤에도 딱."),
  m("dimsum", "딤섬", "🥟", "asian", "BL", "PG", "N", ["light"], "한 입 크기 행복을 골라 먹는 재미."),

  // 패스트푸드
  m("burger", "햄버거", "🍔", "fastfood", "LDN", "SP", "L", ["hearty"], "감튀는 케첩에 콕, 콜라는 제로로."),
  m("fried-chicken", "치킨", "🍗", "fastfood", "DN", "PG", "N", ["hearty"], "치킨은 언제나 옳아요. 반반 무 많이."),
  m("pizza", "피자", "🍕", "fastfood", "LDN", "PG", "N", ["hearty"], "치즈 늘어나는 순간은 꼭 사진으로."),
  m("hotdog", "핫도그", "🌭", "fastfood", "LN", "S", "L", ["light"], "설탕 솔솔, 케첩은 지그재그."),
  m("craft-burger", "수제버거", "🍔", "fastfood", "LD", "SP", "NF", ["hearty"], "두툼한 패티에 육즙 폭발, 오늘은 제대로."),
  m("morning-set", "모닝 버거 세트", "🥞", "fastfood", "B", "S", "L", ["light"], "출근길에 빠르게 챙기는 아침 세트."),
  m("chicken-burger", "치킨버거", "🍔", "fastfood", "LN", "S", "L", ["hearty", "spicy"], "바삭한 치킨 패티에 매콤한 소스 한 겹."),
];

export const MENU_BY_ID: Record<string, Menu> = Object.fromEntries(MENUS.map((menu) => [menu.id, menu]));

/** 받침 유무에 따라 조사를 고른다. 예) josa("김치찌개", "을", "를") → "를" */
export function josa(word: string, withBatchim: string, withoutBatchim: string): string {
  const code = word.charCodeAt(word.length - 1);
  if (code < 0xac00 || code > 0xd7a3) return withoutBatchim;
  return (code - 0xac00) % 28 > 0 ? withBatchim : withoutBatchim;
}
