import { DEFAULT_FILTERS, timeFromHour, type Filters } from "./filters";
import { BUDGETS, CATEGORIES, MENU_BY_ID, PEOPLE, TIMES, VIBES } from "./menus";

/**
 * localStorage 기반의 작은 외부 스토어.
 * useSyncExternalStore와 함께 써서 SSR/하이드레이션 불일치를 막는다.
 */

const STORAGE_KEY = "menu-roulette:state";
const SCHEMA_VERSION = 1;
export const HISTORY_LIMIT = 10;
export const FAVORITES_LIMIT = 50;

export type HistoryEntry = { id: string; at: number };

export type StoredState = {
  version: typeof SCHEMA_VERSION;
  history: HistoryEntry[];
  favorites: string[];
  /** 사용자가 직접 고른 적이 없으면 null (현재 시간대 기준 추천값 사용) */
  filters: Filters | null;
};

export type AppState = StoredState & {
  /** 저장소 접근 가능 여부 */
  persistent: boolean;
  /** 사용자가 필터를 아직 건드리지 않아 시간대를 자동으로 골랐는지 */
  autoTime: boolean;
  /** 실제로 적용할 필터 */
  activeFilters: Filters;
};

const SERVER_STATE: AppState = {
  version: SCHEMA_VERSION,
  history: [],
  favorites: [],
  filters: null,
  persistent: true,
  autoTime: false,
  activeFilters: DEFAULT_FILTERS,
};

let cache: AppState | null = null;
const listeners = new Set<() => void>();

function isStringIn<T extends string>(value: unknown, keys: readonly T[]): value is T {
  return typeof value === "string" && (keys as readonly string[]).includes(value);
}

function sanitizeFilters(raw: unknown): Filters | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const timeKeys = TIMES.map((o) => o.key);
  const peopleKeys = PEOPLE.map((o) => o.key);
  const budgetKeys = BUDGETS.map((o) => o.key);
  const vibeKeys = VIBES.map((o) => o.key);
  const catKeys = CATEGORIES.map((o) => o.key);
  return {
    time: isStringIn(r.time, timeKeys) ? r.time : "any",
    people: isStringIn(r.people, peopleKeys) ? r.people : "any",
    budget: isStringIn(r.budget, budgetKeys) ? r.budget : "any",
    vibes: Array.isArray(r.vibes) ? Array.from(new Set(r.vibes.filter((v) => isStringIn(v, vibeKeys)))) : [],
    exclude: Array.isArray(r.exclude) ? Array.from(new Set(r.exclude.filter((v) => isStringIn(v, catKeys)))) : [],
    avoidRecent: r.avoidRecent === true,
    favoritesOnly: r.favoritesOnly === true,
  };
}

function sanitize(raw: unknown): StoredState {
  const base: StoredState = { version: SCHEMA_VERSION, history: [], favorites: [], filters: null };
  if (!raw || typeof raw !== "object") return base;
  const r = raw as Record<string, unknown>;
  // 이후 스키마가 바뀌면 여기에서 버전별 마이그레이션을 수행한다.
  if (r.version !== SCHEMA_VERSION) return base;

  const history = Array.isArray(r.history)
    ? r.history
        .filter(
          (h): h is HistoryEntry =>
            !!h &&
            typeof h === "object" &&
            typeof (h as HistoryEntry).id === "string" &&
            !!MENU_BY_ID[(h as HistoryEntry).id] &&
            typeof (h as HistoryEntry).at === "number" &&
            Number.isFinite((h as HistoryEntry).at),
        )
        .slice(0, HISTORY_LIMIT)
    : [];
  const favorites = Array.isArray(r.favorites)
    ? Array.from(new Set(r.favorites.filter((id): id is string => typeof id === "string" && !!MENU_BY_ID[id]))).slice(
        0,
        FAVORITES_LIMIT,
      )
    : [];
  return { version: SCHEMA_VERSION, history, favorites, filters: sanitizeFilters(r.filters) };
}

function derive(stored: StoredState, persistent: boolean): AppState {
  const autoTime = stored.filters === null;
  const activeFilters = stored.filters ?? { ...DEFAULT_FILTERS, time: timeFromHour(new Date().getHours()) };
  return { ...stored, persistent, autoTime, activeFilters };
}

function load(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    return derive(sanitize(parsed), true);
  } catch {
    // 손상된 JSON이거나 저장소 접근이 막힌 경우 (사파리 개인정보 보호 모드 등)
    let persistent = true;
    try {
      window.localStorage.getItem(STORAGE_KEY);
    } catch {
      persistent = false;
    }
    return derive(sanitize(null), persistent);
  }
}

function emit() {
  listeners.forEach((l) => l());
}

export function getSnapshot(): AppState {
  if (cache === null) cache = load();
  return cache;
}

export function getServerSnapshot(): AppState {
  return SERVER_STATE;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) {
      cache = null;
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** 상태를 갱신하고 저장한다. 저장 실패 시 false (메모리 상태는 갱신됨). */
export function updateState(updater: (prev: StoredState) => StoredState): boolean {
  const prev = getSnapshot();
  const { version, history, favorites, filters } = prev;
  const next = sanitize(updater({ version, history, favorites, filters }));
  let ok = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    ok = false;
  }
  cache = derive(next, ok && prev.persistent);
  emit();
  return ok;
}

export function addHistory(id: string, at: number): boolean {
  return updateState((s) => ({
    ...s,
    history: [{ id, at }, ...s.history].slice(0, HISTORY_LIMIT),
  }));
}

export function removeHistory(at: number, id: string): boolean {
  return updateState((s) => ({ ...s, history: s.history.filter((h) => !(h.at === at && h.id === id)) }));
}

export function clearHistory(): boolean {
  return updateState((s) => ({ ...s, history: [] }));
}

export function toggleFavorite(id: string): boolean {
  return updateState((s) => ({
    ...s,
    favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [id, ...s.favorites],
  }));
}

export function setFilters(filters: Filters): boolean {
  return updateState((s) => ({ ...s, filters }));
}

export function resetFilters(): boolean {
  return updateState((s) => ({ ...s, filters: null }));
}

/* ---------- 분 단위 시계 (최근 3일 계산, 상대 시간 표시용) ---------- */

let now = 0;
const clockListeners = new Set<() => void>();
let clockTimer: ReturnType<typeof setInterval> | null = null;

export function subscribeClock(listener: () => void): () => void {
  clockListeners.add(listener);
  if (clockTimer === null) {
    clockTimer = setInterval(() => {
      now = Date.now();
      clockListeners.forEach((l) => l());
    }, 60_000);
  }
  return () => {
    clockListeners.delete(listener);
    if (clockListeners.size === 0 && clockTimer !== null) {
      clearInterval(clockTimer);
      clockTimer = null;
    }
  };
}

export function getClockSnapshot(): number {
  if (now === 0) now = Date.now();
  return now;
}

export function getClockServerSnapshot(): number {
  return 0;
}

/** 기록 직후처럼 시계를 즉시 맞춰야 할 때 */
export function tickClock(): number {
  now = Date.now();
  clockListeners.forEach((l) => l());
  return now;
}
