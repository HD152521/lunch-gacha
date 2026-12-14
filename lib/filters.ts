import {
  CATEGORIES,
  MENUS,
  type BudgetKey,
  type CategoryKey,
  type Menu,
  type PeopleKey,
  type TimeKey,
  type VibeKey,
  BUDGETS,
  PEOPLE,
  TIMES,
  VIBES,
} from "./menus";

export type Filters = {
  time: TimeKey | "any";
  people: PeopleKey | "any";
  budget: BudgetKey | "any";
  vibes: VibeKey[];
  exclude: CategoryKey[];
  avoidRecent: boolean;
  favoritesOnly: boolean;
};

export const DEFAULT_FILTERS: Filters = {
  time: "any",
  people: "any",
  budget: "any",
  vibes: [],
  exclude: [],
  avoidRecent: false,
  favoritesOnly: false,
};

export type FilterContext = {
  recentIds: ReadonlySet<string>;
  rejectedIds: ReadonlySet<string>;
  favoriteIds: ReadonlySet<string>;
};

export function timeFromHour(hour: number): TimeKey {
  if (hour >= 5 && hour < 10) return "breakfast";
  if (hour >= 10 && hour < 15) return "lunch";
  if (hour >= 15 && hour < 21) return "dinner";
  return "latenight";
}

export function matchMenu(menu: Menu, f: Filters, ctx: FilterContext): boolean {
  if (f.time !== "any" && !menu.times.includes(f.time)) return false;
  if (f.people !== "any" && !menu.people.includes(f.people)) return false;
  if (f.budget !== "any" && !menu.budget.includes(f.budget)) return false;
  if (f.vibes.length > 0 && !f.vibes.some((v) => menu.vibes.includes(v))) return false;
  if (f.exclude.includes(menu.category)) return false;
  if (f.avoidRecent && ctx.recentIds.has(menu.id)) return false;
  if (f.favoritesOnly && !ctx.favoriteIds.has(menu.id)) return false;
  if (ctx.rejectedIds.has(menu.id)) return false;
  return true;
}

export function applyFilters(f: Filters, ctx: FilterContext, menus: Menu[] = MENUS): Menu[] {
  return menus.filter((menu) => matchMenu(menu, f, ctx));
}

export type Relaxation = {
  id: string;
  label: string;
  /** 새 필터 (rejected 초기화는 clearRejected로 표시) */
  filters: Filters;
  clearRejected: boolean;
  count: number;
};

/**
 * 결과가 0개일 때, 한 번의 클릭으로 결과를 살릴 수 있는 완화 방법을 찾는다.
 * 덜 과감한 것부터 순서대로.
 */
export function findRelaxations(f: Filters, ctx: FilterContext): Relaxation[] {
  const candidates: Omit<Relaxation, "count">[] = [];
  const noRejected: FilterContext = { ...ctx, rejectedIds: new Set() };

  if (ctx.rejectedIds.size > 0) {
    candidates.push({ id: "rejected", label: `'별로' 한 메뉴 ${ctx.rejectedIds.size}개 다시 넣기`, filters: f, clearRejected: true });
  }
  if (f.favoritesOnly) {
    candidates.push({ id: "favorites", label: "찜한 메뉴만 보기 끄기", filters: { ...f, favoritesOnly: false }, clearRejected: false });
  }
  if (f.avoidRecent) {
    candidates.push({ id: "recent", label: "최근 먹은 메뉴도 포함하기", filters: { ...f, avoidRecent: false }, clearRejected: false });
  }
  if (f.vibes.length > 0) {
    candidates.push({ id: "vibes", label: "원하는 느낌 비우기", filters: { ...f, vibes: [] }, clearRejected: false });
  }
  if (f.exclude.length > 0) {
    candidates.push({ id: "exclude", label: "제외한 종류 되돌리기", filters: { ...f, exclude: [] }, clearRejected: false });
  }
  if (f.budget !== "any") {
    candidates.push({ id: "budget", label: "예산 상관없음으로", filters: { ...f, budget: "any" }, clearRejected: false });
  }
  if (f.people !== "any") {
    candidates.push({ id: "people", label: "인원 상관없음으로", filters: { ...f, people: "any" }, clearRejected: false });
  }
  if (f.time !== "any") {
    candidates.push({ id: "time", label: "식사 시간 상관없음으로", filters: { ...f, time: "any" }, clearRejected: false });
  }

  return candidates
    .map((c) => ({ ...c, count: applyFilters(c.filters, c.clearRejected ? noRejected : ctx).length }))
    .filter((c) => c.count > 0);
}

export function describeFilters(f: Filters): string[] {
  const parts: string[] = [];
  if (f.time !== "any") parts.push(TIMES.find((o) => o.key === f.time)!.label);
  if (f.people !== "any") parts.push(PEOPLE.find((o) => o.key === f.people)!.label);
  if (f.budget !== "any") parts.push(`예산 ${BUDGETS.find((o) => o.key === f.budget)!.label}`);
  if (f.vibes.length > 0) parts.push(f.vibes.map((v) => VIBES.find((o) => o.key === v)!.label).join("·"));
  if (f.exclude.length > 0)
    parts.push(`${f.exclude.map((c) => CATEGORIES.find((o) => o.key === c)!.label).join("·")} 제외`);
  if (f.avoidRecent) parts.push("최근 3일 제외");
  if (f.favoritesOnly) parts.push("찜한 메뉴만");
  return parts;
}

/** 찜한 메뉴는 살짝 더 잘 나오도록 가중치를 준다. avoidId는 가능하면 피한다. */
export function weightedPick(pool: Menu[], favoriteIds: ReadonlySet<string>, avoidId?: string): Menu {
  const candidates = pool.length > 1 && avoidId ? pool.filter((m) => m.id !== avoidId) : pool;
  const weights = candidates.map((m) => (favoriteIds.has(m.id) ? 1.6 : 1));
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < candidates.length; i++) {
    r -= weights[i];
    if (r <= 0) return candidates[i];
  }
  return candidates[candidates.length - 1];
}
