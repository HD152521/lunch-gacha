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
  m("kimchi-jjim", "김치찜", "🥘", "korean", "LD", "SPG", "N", ["rice", "spicy", "hearty"], "푹 익은 김치에 고기 한 덩이 돌돌 말아서."),
  m("cheonggukjang", "청국장", "🥣", "korean", "BLD", "SPG", "L", ["soup", "rice", "hearty"], "냄새는 강해도 맛은 더 강한 구수함."),
  m("dongtae-jjigae", "동태찌개", "🐟", "korean", "LD", "SPG", "N", ["soup", "spicy", "rice"], "칼칼한 국물에 이리까지 건져 먹는 맛."),
  m("gochujang-jjigae", "고추장찌개", "🍲", "korean", "LD", "SPG", "L", ["soup", "spicy", "rice"], "감자 듬뿍, 밥 비벼 먹기 딱 좋은 칼칼함."),
  m("kongnamul-gukbap", "콩나물국밥", "🥣", "korean", "BLN", "S", "L", ["soup", "rice", "light"], "수란 하나 톡, 해장 끝판왕 등장."),
  m("someori-gukbap", "소머리국밥", "🍲", "korean", "BLD", "SPG", "N", ["soup", "hearty", "rice"], "뽀얀 국물에 고기 듬뿍, 든든함 보장."),
  m("gomtang", "곰탕", "🥣", "korean", "BLD", "SPG", "N", ["soup", "hearty", "rice"], "맑고 진한 국물에 파 송송, 몸이 데워져요."),
  m("doganitang", "도가니탕", "🦴", "korean", "LD", "SP", "F", ["soup", "hearty"], "쫀득한 도가니로 무릎에도 효도하는 날."),
  m("chueotang", "추어탕", "🥣", "korean", "LD", "SP", "N", ["soup", "hearty", "rice"], "산초 가루 솔솔, 기운 나는 한 그릇."),
  m("altang", "알탕", "🍲", "korean", "LD", "SP", "N", ["soup", "spicy", "rice"], "톡톡 터지는 알에 얼큰한 국물 한 숟갈."),
  m("daegutang", "대구탕", "🐟", "korean", "LD", "SPG", "NF", ["soup", "spicy"], "시원한 대구 국물에 속이 확 풀려요."),
  m("ojingeo-bokkeum", "오징어볶음", "🦑", "korean", "LD", "SP", "L", ["spicy", "rice"], "매콤한 양념 남김없이 밥에 쓱쓱."),
  m("dwaeji-galbi", "돼지갈비", "🍖", "korean", "DN", "PG", "N", ["hearty"], "숯불에 달달하게, 냉면까지 시키면 완벽."),
  m("la-galbi", "LA갈비", "🍖", "korean", "D", "PG", "F", ["hearty", "rice"], "명절 아니어도 LA갈비 뜯는 날."),
  m("chadolbagi", "차돌박이", "🥩", "korean", "DN", "PG", "F", ["hearty"], "얇아서 금방 익으니 눈 떼지 마세요."),
  m("dak-hanmari", "닭한마리", "🐔", "korean", "DN", "PG", "N", ["soup", "hearty", "noodle"], "칼국수 사리로 마무리까지 알차게."),
  m("dakbal", "닭발", "🔥", "korean", "N", "PG", "N", ["spicy"], "맵다 맵다 하면서 손은 계속 가요."),
  m("odolppyeo", "오돌뼈", "🔥", "korean", "N", "PG", "N", ["spicy"], "오독오독 씹는 맛에 밤이 짧아져요."),
  m("makchang", "막창", "🔥", "korean", "DN", "PG", "N", ["hearty"], "쫄깃하게 구워서 된장 소스에 콕."),
  m("yangnyeom-gejang", "양념게장", "🦀", "korean", "LD", "PG", "N", ["rice", "spicy"], "양념 쪽쪽, 밥 한 공기 순삭 주의."),
  m("galchi-jorim", "갈치조림", "🐟", "korean", "LD", "PG", "NF", ["rice", "spicy"], "무 한 조각까지 양념이 쏙 배었어요."),
  m("kodari-jorim", "코다리조림", "🐟", "korean", "LD", "PG", "N", ["rice", "spicy"], "꾸덕한 살에 매콤달콤한 양념 듬뿍."),
  m("agujjim", "아구찜", "🌶️", "korean", "DN", "PG", "F", ["spicy", "hearty"], "콩나물 아삭, 매콤함에 콧등이 땀범벅."),
  m("haemuljjim", "해물찜", "🦐", "korean", "DN", "PG", "F", ["spicy", "hearty"], "꽃게, 새우, 오징어가 한 판에 가득."),
  m("mulhoe", "물회", "🐟", "korean", "L", "SP", "N", ["light", "spicy"], "살얼음 육수에 회 한 젓가락, 여름의 맛."),
  m("yukhoe", "육회", "🥩", "korean", "DN", "PG", "F", ["light"], "배 채 썰어 올리고 노른자 톡."),
  m("jangeo-gui", "장어구이", "🔥", "korean", "D", "PG", "F", ["hearty"], "기력 충전이 필요할 땐 장어가 답."),
  m("boribap", "보리밥", "🌾", "korean", "LD", "S", "L", ["rice", "light"], "나물 넣고 열무김치 얹어 쓱쓱."),
  m("ssambap", "쌈밥 정식", "🥬", "korean", "LD", "SPG", "N", ["rice", "light", "hearty"], "쌈 채소 한 바구니, 크게 한 쌈 앙."),
  m("dubu-kimchi", "두부김치", "🥢", "korean", "DN", "PG", "L", ["spicy", "light"], "따끈한 두부에 볶음김치 올려 한 입."),
  m("nakgopsae", "낙곱새", "🐙", "korean", "LD", "PG", "N", ["spicy", "hearty", "rice"], "낙지, 곱창, 새우가 한 냄비에 모였어요."),
  m("ori-bulgogi", "오리불고기", "🦆", "korean", "LD", "PG", "N", ["spicy", "hearty", "rice"], "매콤하게 볶은 오리에 볶음밥은 필수."),
  m("dak-baeksuk", "닭백숙", "🐔", "korean", "D", "PG", "NF", ["soup", "hearty"], "푹 고은 닭에 녹두죽까지 든든하게."),
  m("beoseot-jeongol", "버섯전골", "🍄", "korean", "D", "PG", "N", ["soup", "light"], "버섯 향 가득, 속 편한 저녁 한 냄비."),
  m("gul-gukbap", "굴국밥", "🦪", "korean", "BL", "S", "N", ["soup", "rice", "light"], "바다 향 가득한 굴로 시원하게 한 그릇."),
  m("miyeokguk", "미역국 정식", "🥣", "korean", "BL", "S", "L", ["soup", "rice", "light"], "생일 아니어도 미역국은 늘 반가워요."),
  m("tteok-manduguk", "떡만둣국", "🥟", "korean", "BLD", "S", "L", ["soup", "hearty"], "떡도 만두도 포기 못 하는 날엔 둘 다."),
  m("yachae-juk", "소고기야채죽", "🥣", "korean", "B", "S", "L", ["light", "rice"], "빈속에 부드럽게, 한 숟갈씩 천천히."),
  m("patjuk", "팥죽", "🥣", "korean", "B", "S", "L", ["light"], "새알심 쫀득, 달게 먹을까 짭짤하게 먹을까."),
  m("kongguksu", "콩국수", "🥛", "korean", "L", "SP", "L", ["noodle", "light"], "설탕파냐 소금파냐, 오늘도 논쟁 중."),
  m("milmyeon", "밀면", "🍜", "korean", "L", "SP", "L", ["noodle", "light"], "부산의 여름을 한 그릇에 담았어요."),
  m("yeolmu-guksu", "열무국수", "🥬", "korean", "L", "S", "L", ["noodle", "light", "spicy"], "아삭한 열무에 새콤한 국물, 입맛 살리기."),
  m("gondeurebap", "곤드레밥", "🌿", "korean", "LD", "S", "N", ["rice", "light"], "양념장 한 숟갈이면 산나물 향이 확."),
  m("kkomak-bibimbap", "꼬막비빔밥", "🐚", "korean", "LD", "SP", "N", ["rice", "spicy"], "쫄깃한 꼬막을 매콤하게 비벼서 한가득."),
  m("yukjeon", "육전", "🥩", "korean", "DN", "PG", "N", ["hearty"], "얇게 부친 소고기 전, 파채랑 같이 드세요."),
  m("modeum-jeon", "모둠전", "🍳", "korean", "DN", "PG", "N", ["hearty"], "동그랑땡부터 깻잎전까지, 골라 먹는 재미."),
  m("kimchijeon", "김치전", "🥞", "korean", "LN", "SP", "L", ["spicy"], "비 오는 날 부침개 소리는 반칙이에요."),
  m("gamjajeon", "감자전", "🥔", "korean", "LN", "SP", "L", ["light"], "겉은 바삭, 속은 쫀득한 감자의 변신."),
  m("hongeo-samhap", "홍어삼합", "🐟", "korean", "D", "G", "F", ["hearty"], "코끝이 찡해야 진짜, 도전 정신 필요."),
  m("dakgomtang", "닭곰탕", "🐔", "korean", "BL", "S", "L", ["soup", "rice", "light"], "맑은 닭 국물에 밥 말아 후루룩."),
  m("galbijjim", "갈비찜", "🍖", "korean", "D", "PG", "F", ["hearty", "rice"], "달큰한 양념에 갈비가 사르르 녹아요."),
  m("kkotgetang", "꽃게탕", "🦀", "korean", "D", "PG", "F", ["soup", "spicy"], "꽃게 다리 쪽쪽, 국물은 시원 칼칼."),
  m("gogi-guksu", "고기국수", "🍜", "korean", "L", "SP", "L", ["noodle", "soup", "hearty"], "제주 감성 담은 진한 돼지 육수 한 그릇."),
  m("osam-bulgogi", "오삼불고기", "🦑", "korean", "LD", "SP", "N", ["spicy", "rice"], "오징어와 삼겹살, 둘 다 먹는 욕심쟁이 메뉴."),
  m("tteokgalbi", "떡갈비", "🍖", "korean", "LD", "SP", "N", ["rice", "hearty"], "도톰하게 다진 고기에 달큰한 양념."),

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
  m("kkoma-gimbap", "꼬마김밥", "🍙", "snack", "BL", "S", "L", ["light", "rice"], "겨자 소스에 콕, 멈출 수 없는 한 입 크기."),
  m("chungmu-gimbap", "충무김밥", "🍙", "snack", "BL", "S", "L", ["rice", "spicy", "light"], "맨 김밥에 오징어무침, 따로 먹어야 맛있어요."),
  m("rose-tteokbokki", "로제떡볶이", "🥘", "snack", "LDN", "SPG", "LN", ["spicy", "hearty"], "꾸덕한 로제 소스에 중국당면 추가는 필수."),
  m("tteokkochi", "떡꼬치", "🍡", "snack", "LN", "S", "L", ["spicy", "light"], "달콤한 양념 발라 바삭하게, 추억의 맛."),
  m("sotteok", "소떡소떡", "🍢", "snack", "LN", "S", "L", ["hearty"], "소시지 하나 떡 하나, 휴게소 감성 그대로."),
  m("bibim-mandu", "비빔만두", "🥟", "snack", "LN", "SP", "L", ["spicy", "light"], "바삭한 납작만두에 새콤한 채소무침."),
  m("gyeranppang", "계란빵", "🥚", "snack", "B", "S", "L", ["light"], "호호 불어 먹는 계란 한 알의 행복."),
  m("chicken-mayo", "치킨마요 덮밥", "🍚", "snack", "LDN", "S", "L", ["rice", "hearty"], "치킨, 마요, 김 가루 삼박자 혼밥 공식."),
  m("jumeokbap", "주먹밥", "🍙", "snack", "BL", "S", "L", ["rice", "light"], "한 손에 쏙, 바쁜 아침 든든하게."),
  m("sundae-bokkeum", "순대볶음", "🌶️", "snack", "DN", "SP", "L", ["spicy", "hearty"], "깻잎 듬뿍 넣고 볶아 철판째로."),
  m("dak-kkochi", "닭꼬치", "🍢", "snack", "LN", "S", "L", ["hearty", "spicy"], "불향 입힌 꼬치에 매운 소스 한 겹 더."),
  m("old-dosirak", "추억의 도시락", "🍱", "snack", "L", "S", "L", ["rice", "hearty"], "뚜껑 닫고 흔들흔들, 소시지 반찬은 국룰."),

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
  m("ulmyeon", "울면", "🍜", "chinese", "LD", "S", "L", ["noodle", "soup", "light"], "걸쭉하고 순한 국물, 짬뽕이 부담될 때."),
  m("gochu-japchae", "고추잡채", "🌶️", "chinese", "D", "PG", "N", ["spicy", "hearty"], "꽃빵 하나 펼쳐 고추잡채 듬뿍 싸서."),
  m("yusanseul", "유산슬", "🥢", "chinese", "D", "PG", "F", ["light"], "해산물이 부드럽게 어우러진 고급진 한 접시."),
  m("palbochae", "팔보채", "🦐", "chinese", "D", "PG", "F", ["hearty"], "여덟 가지 보물이 한 접시에, 이름값 해요."),
  m("kkanshorimp", "깐쇼새우", "🍤", "chinese", "DN", "PG", "F", ["spicy", "hearty"], "탱글한 새우에 달콤매콤 소스가 착."),
  m("cream-shrimp", "크림새우", "🍤", "chinese", "DN", "PG", "NF", ["hearty"], "고소한 크림 소스에 바삭한 새우튀김."),
  m("guobaorou", "꿔바로우", "🍖", "chinese", "DN", "PG", "N", ["hearty"], "찹쌀 반죽이 쫀득바삭, 새콤달콤한 소스."),
  m("dongpayuk", "동파육", "🥩", "chinese", "D", "PG", "F", ["hearty", "rice"], "젓가락만 대도 무너지는 부드러운 삼겹살."),
  m("yuringi", "유린기", "🍗", "chinese", "DN", "PG", "N", ["hearty", "light"], "바삭한 닭튀김에 새콤한 간장 소스."),
  m("lajogi", "라조기", "🌶️", "chinese", "DN", "PG", "N", ["spicy", "hearty"], "고추기름 향이 확, 매콤한 닭 요리."),
  m("dandanmyeon", "탄탄면", "🥜", "chinese", "LD", "S", "N", ["noodle", "spicy"], "고소한 깨 소스에 얼얼함 한 스푼."),
  m("niuroumian", "우육면", "🐮", "chinese", "LD", "S", "N", ["noodle", "soup", "hearty"], "큼직한 소고기에 진한 국물, 대만 감성 한 그릇."),
  m("daoxiaomian", "도삭면", "🍜", "chinese", "LD", "S", "N", ["noodle", "spicy"], "칼로 깎아 낸 넓적한 면, 씹는 맛이 달라요."),
  m("tomato-egg", "토마토 달걀볶음", "🍅", "chinese", "LD", "S", "L", ["rice", "light"], "새콤달콤 토달볶 하나면 밥 한 공기 뚝딱."),
  m("lamb-rack", "양갈비", "🍖", "chinese", "D", "PG", "F", ["hearty"], "쯔란 콕 찍은 양갈비, 냄새 걱정은 넣어 두세요."),
  m("ohyang-jangyuk", "오향장육", "🥢", "chinese", "DN", "PG", "N", ["light"], "차갑게 썬 오향 고기에 파채 듬뿍."),
  m("japtangbap", "잡탕밥", "🍚", "chinese", "LD", "S", "N", ["rice", "hearty"], "해물 가득 걸쭉한 소스를 밥 위에 듬뿍."),
  m("nurungji-tang", "해물 누룽지탕", "🥘", "chinese", "D", "PG", "N", ["soup", "light"], "치익 소리와 함께 붓는 순간이 하이라이트."),
  m("chinese-naengmyeon", "중국냉면", "🍜", "chinese", "L", "S", "N", ["noodle", "light"], "땅콩 소스 고소한 여름 한정 별미."),
  m("kungpao", "궁보계정", "🥜", "chinese", "LD", "SP", "N", ["spicy", "rice"], "땅콩 고소, 고추 매콤, 밥이 술술 넘어가요."),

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
  m("yubu-chobap", "유부초밥", "🍣", "japanese", "BL", "S", "L", ["rice", "light"], "달콤한 유부에 새콤한 밥, 소풍 기분."),
  m("tendon", "텐동", "🍤", "japanese", "LD", "S", "N", ["rice", "hearty"], "튀김 탑 쌓기, 어디부터 먹을지 고민."),
  m("kaisendon", "카이센동", "🐟", "japanese", "LD", "S", "NF", ["rice", "light"], "바다를 그대로 얹은 알록달록 해산물 덮밥."),
  m("unagidon", "장어덮밥", "🍱", "japanese", "LD", "S", "F", ["rice", "hearty"], "윤기 좔좔 장어 한 판, 오늘은 보양 데이."),
  m("tsukemen", "츠케멘", "🍜", "japanese", "LD", "S", "N", ["noodle", "hearty"], "진한 소스에 굵은 면 푹 찍어 후루룩."),
  m("mazesoba", "마제소바", "🍜", "japanese", "LD", "S", "N", ["noodle", "hearty", "spicy"], "국물 없이 쓱쓱, 남은 소스엔 밥 추가."),
  m("yakisoba", "야끼소바", "🍝", "japanese", "LDN", "S", "L", ["noodle"], "철판에 볶은 소스 면, 축제 노점의 맛."),
  m("sukiyaki", "스키야키", "🥘", "japanese", "D", "PG", "F", ["soup", "hearty"], "달달한 국물에 익힌 고기, 날계란에 콕."),
  m("oyakodon", "오야코동", "🍳", "japanese", "LD", "S", "L", ["rice", "hearty"], "닭고기와 달걀이 몽글몽글, 순한 한 그릇."),
  m("motsunabe", "모츠나베", "🍲", "japanese", "DN", "PG", "N", ["soup", "hearty"], "곱창 넣은 일본식 전골, 짬뽕면으로 마무리."),
  m("gyukatsu", "규카츠", "🥩", "japanese", "LD", "SP", "N", ["hearty", "rice"], "돌판에 살짝 구워 원하는 굽기로."),
  m("karaage", "가라아게", "🍗", "japanese", "DN", "SP", "L", ["hearty"], "레몬 살짝 뿌린 일본식 닭튀김에 하이볼."),
  m("steak-don", "스테이크 덮밥", "🥩", "japanese", "LD", "S", "N", ["rice", "hearty"], "미디엄 레어 고기가 밥 위에 꽃처럼."),
  m("ochazuke", "오차즈케", "🍵", "japanese", "BN", "S", "L", ["rice", "light", "soup"], "따뜻한 차 부어 후루룩, 속 편한 한 그릇."),
  m("chashu-don", "차슈동", "🍚", "japanese", "LD", "S", "L", ["rice", "hearty"], "불향 입힌 차슈를 밥 위에 도톰하게."),
  m("yakiniku", "야키니쿠", "🔥", "japanese", "D", "PG", "F", ["hearty"], "한 점씩 구워 소스에 콕, 일본식 고기 파티."),
  m("katsu-sando", "카츠산도", "🥪", "japanese", "BL", "S", "N", ["hearty"], "두툼한 돈까스를 부드러운 식빵 사이에."),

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
  m("rose-pasta", "로제 파스타", "🍝", "western", "LD", "SP", "N", ["noodle", "hearty"], "크림과 토마토 사이, 고민될 땐 둘 다."),
  m("vongole", "봉골레 파스타", "🐚", "western", "LD", "SP", "N", ["noodle", "light"], "바지락 듬뿍, 국물까지 떠먹고 싶은 맛."),
  m("pesto-pasta", "바질 페스토 파스타", "🌿", "western", "LD", "SP", "N", ["noodle", "light"], "초록빛 바질 향에 기분까지 산뜻해져요."),
  m("lasagna", "라자냐", "🧀", "western", "LD", "SP", "N", ["hearty"], "켜켜이 쌓인 치즈와 미트 소스의 위로."),
  m("gnocchi", "뇨끼", "🥔", "western", "LD", "SP", "N", ["hearty"], "쫀득한 감자 반죽에 소스 듬뿍."),
  m("gambas", "감바스 알 아히요", "🦐", "western", "DN", "PG", "N", ["light"], "마늘 오일에 바게트 콕, 와인이 당기는 밤."),
  m("fish-and-chips", "피시앤칩스", "🐟", "western", "LD", "SP", "N", ["hearty"], "바삭한 생선튀김에 타르타르 소스 듬뿍."),
  m("french-toast", "프렌치토스트", "🍞", "western", "B", "S", "L", ["light"], "달걀물 흠뻑, 메이플 시럽 주르륵."),
  m("pancake", "팬케이크", "🥞", "western", "B", "SP", "LN", ["light"], "폭신하게 쌓은 팬케이크에 버터 한 조각."),
  m("panini", "파니니", "🥪", "western", "BL", "S", "L", ["light"], "꾹 눌러 구운 빵 사이로 치즈가 주르륵."),
  m("mushroom-soup", "양송이 수프", "🍄", "western", "B", "S", "L", ["soup", "light"], "빵 찍어 먹는 진한 수프로 아침을 시작해요."),
  m("pork-ribs", "폭립", "🍖", "western", "D", "PG", "F", ["hearty"], "바비큐 소스 범벅, 체면은 잠시 내려놓기."),
  m("chicken-steak", "치킨 스테이크", "🍗", "western", "LD", "S", "N", ["hearty"], "겉은 바삭, 속은 촉촉한 닭다리살 한 판."),
  m("gratin", "그라탕", "🧀", "western", "LD", "S", "N", ["hearty"], "노릇하게 구운 치즈 아래 뜨끈한 속."),
  m("quesadilla", "퀘사디아", "🌮", "western", "LN", "S", "L", ["hearty"], "치즈 쭉 늘어나는 바삭한 또띠아."),
  m("nachos", "나초", "🧀", "western", "N", "PG", "L", ["light"], "치즈 소스 듬뿍, 영화 한 편 틀어 놓고."),
  m("beef-stew", "비프 스튜", "🍲", "western", "D", "SP", "N", ["soup", "hearty"], "푹 끓인 소고기 스튜에 빵 하나 곁들여서."),
  m("omelette", "오믈렛", "🍳", "western", "B", "S", "L", ["light"], "보들보들 달걀 이불 속에 치즈 한 겹."),
  m("chicken-wrap", "치킨 랩", "🌯", "western", "BL", "S", "L", ["light"], "닭가슴살에 채소 듬뿍, 들고 다니며 한 입."),
  m("salmon-steak", "연어 스테이크", "🐟", "western", "D", "SP", "N", ["light"], "레몬 한 조각 짜서 담백하게."),
  m("paella", "빠에야", "🥘", "western", "D", "PG", "F", ["rice", "hearty"], "해산물 가득 노란 쌀, 팬째로 나눠 먹어요."),
  m("croque-monsieur", "크로크무슈", "🥪", "western", "B", "S", "N", ["light"], "햄과 치즈를 구운 빵에, 카페 브런치 감성."),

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
  m("bun-bo-hue", "분보후에", "🌶️", "asian", "LD", "S", "N", ["noodle", "soup", "spicy"], "매콤한 레몬그라스 국물의 쌀국수."),
  m("banh-xeo", "반쎄오", "🥞", "asian", "LD", "PG", "N", ["light"], "바삭한 베트남 부침개를 채소에 싸서."),
  m("cha-gio", "짜조", "🥢", "asian", "LDN", "SP", "L", ["light"], "바삭한 베트남 튀김 만두, 피시소스에 콕."),
  m("mi-goreng", "미고랭", "🍝", "asian", "LD", "S", "L", ["noodle", "spicy"], "달콤짭짤 인도네시아 볶음면."),
  m("pu-phat-pong", "푸팟퐁커리", "🦀", "asian", "D", "PG", "F", ["rice", "hearty"], "부드러운 커리 소스에 소프트쉘크랩 한가득."),
  m("khao-pad", "카오팟", "🍳", "asian", "LD", "S", "L", ["rice"], "라임 쭉 짜 먹는 태국식 볶음밥."),
  m("som-tam", "쏨땀", "🥗", "asian", "LD", "SP", "L", ["light", "spicy"], "아삭한 파파야 샐러드에 매콤새콤."),
  m("green-curry", "그린커리", "🍛", "asian", "LD", "SP", "N", ["rice", "spicy"], "코코넛 향 속에 숨은 매운맛."),
  m("tandoori", "탄두리 치킨", "🍗", "asian", "DN", "PG", "N", ["hearty", "spicy"], "화덕에 구운 빨간 치킨, 요거트 소스에 콕."),
  m("biryani", "비리야니", "🍛", "asian", "LD", "SP", "N", ["rice", "spicy", "hearty"], "향신료 가득 인도식 쌀 요리."),
  m("satay", "사테", "🍢", "asian", "DN", "SP", "N", ["hearty"], "땅콩 소스 듬뿍 찍어 먹는 동남아 꼬치."),
  m("laksa", "락사", "🍜", "asian", "LD", "S", "N", ["noodle", "soup", "spicy"], "코코넛 커리 국물에 면 한가득."),
  m("khao-man-gai", "카오만까이", "🍚", "asian", "LD", "S", "N", ["rice", "light"], "닭 육수로 지은 밥에 부드러운 닭고기."),
  m("pad-see-ew", "팟씨유", "🍜", "asian", "LD", "S", "N", ["noodle"], "넓적한 쌀국수를 간장에 달달하게 볶았어요."),
  m("khao-kha-moo", "카오카무", "🍖", "asian", "LD", "S", "N", ["rice", "hearty"], "태국식 족발 덮밥, 삶은 달걀은 덤."),
  m("lu-rou-fan", "루러우판", "🍚", "asian", "BLD", "S", "L", ["rice", "hearty"], "간장에 조린 고기를 밥 위에, 대만식 소울푸드."),
  m("ji-pai", "지파이", "🍗", "asian", "N", "S", "L", ["hearty"], "얼굴만 한 대만식 닭튀김, 야시장 기분."),
  m("kaya-toast", "카야 토스트", "🍞", "asian", "B", "S", "L", ["light"], "달콤한 카야잼에 반숙 달걀 콕, 싱가포르식 아침."),

  // 패스트푸드
  m("burger", "햄버거", "🍔", "fastfood", "LDN", "SP", "L", ["hearty"], "감튀는 케첩에 콕, 콜라는 제로로."),
  m("fried-chicken", "치킨", "🍗", "fastfood", "DN", "PG", "N", ["hearty"], "치킨은 언제나 옳아요. 반반 무 많이."),
  m("pizza", "피자", "🍕", "fastfood", "LDN", "PG", "N", ["hearty"], "치즈 늘어나는 순간은 꼭 사진으로."),
  m("hotdog", "핫도그", "🌭", "fastfood", "LN", "S", "L", ["light"], "설탕 솔솔, 케첩은 지그재그."),
  m("craft-burger", "수제버거", "🍔", "fastfood", "LD", "SP", "NF", ["hearty"], "두툼한 패티에 육즙 폭발, 오늘은 제대로."),
  m("morning-set", "모닝 버거 세트", "🥞", "fastfood", "B", "S", "L", ["light"], "출근길에 빠르게 챙기는 아침 세트."),
  m("chicken-burger", "치킨버거", "🍔", "fastfood", "LN", "S", "L", ["hearty", "spicy"], "바삭한 치킨 패티에 매콤한 소스 한 겹."),
  m("nuggets", "치킨너겟", "🍗", "fastfood", "LN", "S", "L", ["light"], "소스 두 개는 기본, 하나씩 골라 찍어요."),
  m("fries", "감자튀김", "🍟", "fastfood", "N", "S", "L", ["light"], "갓 튀긴 감튀는 무조건 옳아요."),
  m("buffalo-wings", "버팔로윙", "🍗", "fastfood", "DN", "PG", "N", ["spicy", "hearty"], "손가락까지 쪽쪽, 매콤한 윙 한 바구니."),
  m("shrimp-burger", "새우버거", "🦐", "fastfood", "LN", "S", "L", ["hearty"], "탱글한 새우 패티, 변함없는 스테디셀러."),
  m("bulgogi-burger", "불고기버거", "🍔", "fastfood", "LN", "S", "L", ["hearty"], "달짝지근한 불고기 소스, 한국인의 버거."),
  m("padak", "파닭", "🍗", "fastfood", "DN", "PG", "N", ["hearty"], "파채 수북이 얹은 치킨, 느끼함은 파가 잡아요."),
  m("tongdak", "옛날통닭", "🐓", "fastfood", "DN", "PG", "L", ["hearty"], "종이봉투에 담긴 바삭한 추억 한 마리."),
  m("donut", "도넛", "🍩", "fastfood", "B", "S", "L", ["light"], "커피 한 잔에 도넛 하나, 달달한 아침."),
  m("oven-chicken", "오븐구이 치킨", "🍗", "fastfood", "DN", "PG", "N", ["hearty", "light"], "기름기 쏙 뺀 치킨, 덜 미안한 야식."),
];

export const MENU_BY_ID: Record<string, Menu> = Object.fromEntries(MENUS.map((menu) => [menu.id, menu]));

/** 받침 유무에 따라 조사를 고른다. 예) josa("김치찌개", "을", "를") → "를" */
export function josa(word: string, withBatchim: string, withoutBatchim: string): string {
  const code = word.charCodeAt(word.length - 1);
  if (code < 0xac00 || code > 0xd7a3) return withoutBatchim;
  return (code - 0xac00) % 28 > 0 ? withBatchim : withoutBatchim;
}
