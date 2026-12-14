"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Dices } from "lucide-react";
import FilterPanel from "./FilterPanel";
import RoulettePanel, { type Phase } from "./RoulettePanel";
import { FavoritesPanel, HistoryPanel } from "./HistoryPanel";
import { useToast } from "./Toast";
import {
  DEFAULT_FILTERS,
  applyFilters,
  describeFilters,
  findRelaxations,
  weightedPick,
  type FilterContext,
  type Filters,
  type Relaxation,
} from "@/lib/filters";
import { MENUS, MENU_BY_ID, josa, type Menu } from "@/lib/menus";
import {
  addHistory,
  clearHistory,
  getClockServerSnapshot,
  getClockSnapshot,
  getServerSnapshot,
  getSnapshot,
  removeHistory,
  resetFilters,
  setFilters,
  subscribe,
  subscribeClock,
  tickClock,
  toggleFavorite,
} from "@/lib/storage";
import { prefersReducedMotion, shareOrCopy } from "@/lib/share";

const RECENT_WINDOW = 3 * 24 * 60 * 60 * 1000;
const noopSubscribe = () => () => {};

function sameFilters(a: Filters, b: Filters) {
  return JSON.stringify(a) === JSON.stringify(b);
}

/** 감속하는 슬롯 틱 간격 (ms) */
function buildTickDelays(): number[] {
  const delays: number[] = [];
  let d = 55;
  let total = 0;
  while (total < 1900) {
    delays.push(d);
    total += d;
    d = d < 120 ? d + 6 : d * 1.18;
  }
  return delays;
}

export default function MenuApp() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const now = useSyncExternalStore(subscribeClock, getClockSnapshot, getClockServerSnapshot);
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const toast = useToast();

  const filters = state.activeFilters;
  const [rejected, setRejected] = useState<string[]>([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [reel, setReel] = useState<{ menu: Menu; tick: number; duration: number } | null>(null);
  const [result, setResult] = useState<Menu | null>(null);
  const [decidedKey, setDecidedKey] = useState<string | null>(null);
  const [spinCount, setSpinCount] = useState(0);
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const spinButtonRef = useRef<HTMLButtonElement>(null);
  const rouletteRef = useRef<HTMLDivElement>(null);
  const warnedStorage = useRef(false);
  const spinningRef = useRef(false);

  const favoriteIds = useMemo(() => new Set(state.favorites), [state.favorites]);
  const recentIds = useMemo(() => {
    const set = new Set<string>();
    if (now === 0) return set;
    for (const h of state.history) if (now - h.at < RECENT_WINDOW) set.add(h.id);
    return set;
  }, [state.history, now]);
  const rejectedIds = useMemo(() => new Set(rejected), [rejected]);
  const ctx: FilterContext = useMemo(
    () => ({ recentIds, rejectedIds, favoriteIds }),
    [recentIds, rejectedIds, favoriteIds],
  );

  const pool = useMemo(() => applyFilters(filters, ctx), [filters, ctx]);
  const relaxations = useMemo(() => (pool.length === 0 ? findRelaxations(filters, ctx) : []), [pool, filters, ctx]);
  const filterLabels = useMemo(() => describeFilters(filters), [filters]);

  // 언마운트 시 타이머 정리
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
    },
    [],
  );

  // 저장소를 쓸 수 없는 환경이면 한 번 알려준다
  useEffect(() => {
    if (hydrated && !state.persistent && !warnedStorage.current) {
      warnedStorage.current = true;
      toast("이 브라우저에서는 기록이 저장되지 않아요 (개인정보 보호 모드 등)", "error");
    }
  }, [hydrated, state.persistent, toast]);

  // 메인 뽑기 버튼이 화면 밖이면 모바일 하단 고정 버튼 노출
  useEffect(() => {
    const el = spinButtonRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setShowFloatingCta(!entry.isIntersecting), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const persist = useCallback(
    (ok: boolean) => {
      if (!ok && !warnedStorage.current) {
        warnedStorage.current = true;
        toast("저장 공간에 접근할 수 없어 이번 변경은 기록되지 않아요", "error");
      }
    },
    [toast],
  );

  const updateFilters = useCallback((next: Filters) => persist(setFilters(next)), [persist]);

  const land = useCallback((menu: Menu) => {
    spinningRef.current = false;
    setReel(null);
    setResult(menu);
    setPhase("result");
    setDecidedKey(null);
    setSpinCount((c) => c + 1);
    if (typeof navigator !== "undefined" && "vibrate" in navigator && !prefersReducedMotion()) {
      try {
        navigator.vibrate?.(30);
      } catch {
        // 진동 미지원 기기는 무시
      }
    }
  }, []);

  const spin = useCallback(
    (sourcePool: Menu[] = pool, avoidId: string | undefined = result?.id) => {
      if (spinningRef.current || sourcePool.length === 0) return;
      timers.current.forEach(clearTimeout);
      timers.current = [];

      const target = weightedPick(sourcePool, favoriteIds, avoidId);

      if (prefersReducedMotion()) {
        land(target);
        return;
      }

      spinningRef.current = true;
      // 후보가 적으면 전체 메뉴를 섞어 보여줘서 릴이 심심하지 않게
      const reelSource = sourcePool.length >= 6 ? sourcePool : MENUS;
      const delays = buildTickDelays();
      setPhase("spinning");
      let elapsed = 0;
      let last: Menu | null = null;
      delays.forEach((delay, i) => {
        const isLast = i === delays.length - 1;
        timers.current.push(
          setTimeout(() => {
            if (isLast) {
              setReel({ menu: target, tick: i, duration: Math.min(delay, 260) });
              return;
            }
            let next = reelSource[Math.floor(Math.random() * reelSource.length)];
            if (last && next.id === last.id && reelSource.length > 1) {
              next = reelSource[(reelSource.indexOf(next) + 1) % reelSource.length];
            }
            last = next;
            setReel({ menu: next, tick: i, duration: Math.min(delay, 260) });
          }, elapsed),
        );
        elapsed += delay;
      });
      timers.current.push(setTimeout(() => land(target), elapsed + 280));
    },
    [pool, result, favoriteIds, land],
  );

  const handleSpinFromFloating = () => {
    rouletteRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    spin();
  };

  const handleReject = () => {
    if (!result) return;
    const nextRejected = [...rejected, result.id];
    setRejected(nextRejected);
    const nextPool = applyFilters(filters, { ...ctx, rejectedIds: new Set(nextRejected) });
    if (nextPool.length === 0) {
      setPhase("idle");
      setResult(null);
      toast("후보를 모두 제외했어요. 조건을 조금 풀어 볼까요?", "info");
      return;
    }
    spin(nextPool, undefined);
  };

  const handleDecide = () => {
    if (!result) return;
    const at = tickClock();
    persist(addHistory(result.id, at));
    setDecidedKey(`${spinCount}-${result.id}`);
    toast(`맛있게 드세요! ${result.emoji} 최근 먹은 것에 기록했어요`);
  };

  const handleShare = async () => {
    if (!result) return;
    const url = window.location.origin + window.location.pathname;
    const outcome = await shareOrCopy({
      title: "오늘 뭐 먹지?",
      text: `오늘 뭐 먹지? 룰렛이 골라준 메뉴는 ${result.emoji} ${result.name}! — ${result.line}`,
      url,
    });
    if (outcome === "copied") toast("결과를 클립보드에 복사했어요");
    else if (outcome === "failed") toast("공유하지 못했어요. 다시 시도해 주세요", "error");
  };

  const handleToggleFavorite = (menu: Menu) => {
    const wasFav = favoriteIds.has(menu.id);
    persist(toggleFavorite(menu.id));
    toast(wasFav ? `${menu.name} 찜을 해제했어요` : `${menu.emoji} ${menu.name}${josa(menu.name, "을", "를")} 찜했어요`);
    if (wasFav && filters.favoritesOnly && state.favorites.length === 1) {
      updateFilters({ ...filters, favoritesOnly: false });
    }
  };

  const showMenu = (menu: Menu) => {
    if (phase === "spinning") return;
    timers.current.forEach(clearTimeout);
    land(menu);
    rouletteRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  };

  const handleRelax = (r: Relaxation) => {
    if (r.clearRejected) setRejected([]);
    if (!sameFilters(r.filters, filters)) updateFilters(r.filters);
    toast(`조건을 바꿨어요 · 후보 ${r.count}개`, "info");
  };

  const handleResetAll = () => {
    setRejected([]);
    persist(resetFilters());
    toast("조건을 모두 풀었어요", "info");
  };

  const isDefaultFilters = sameFilters(filters, DEFAULT_FILTERS) || state.filters === null;
  const decided = !!result && decidedKey === `${spinCount}-${result.id}`;

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-start lg:gap-6">
        <div ref={rouletteRef} className="scroll-mt-4 space-y-5 lg:sticky lg:top-6 lg:order-2">
          <RoulettePanel
            ref={spinButtonRef}
            phase={phase}
            reel={reel}
            result={result}
            poolSize={pool.length}
            hydrated={hydrated}
            isFavorite={!!result && favoriteIds.has(result.id)}
            decided={decided}
            rejectedCount={rejected.length}
            activeFilterLabels={filterLabels}
            relaxations={relaxations}
            onSpin={() => spin()}
            onReject={handleReject}
            onDecide={handleDecide}
            onShare={handleShare}
            onToggleFavorite={() => result && handleToggleFavorite(result)}
            onRelax={handleRelax}
            onResetAll={handleResetAll}
            onClearRejected={() => setRejected([])}
          />
          <div className="hidden space-y-5 lg:block">
            <FavoritesPanel
              hydrated={hydrated}
              favorites={state.favorites}
              onPick={showMenu}
              onRemove={(id) => handleToggleFavorite(MENU_BY_ID[id])}
            />
          </div>
        </div>

        <div className="space-y-5 lg:order-1">
          <FilterPanel
            filters={filters}
            autoTime={state.autoTime && hydrated}
            recentCount={recentIds.size}
            favoritesCount={state.favorites.length}
            onChange={updateFilters}
            onReset={handleResetAll}
            isDefault={isDefaultFilters}
          />
          <HistoryPanel
            hydrated={hydrated}
            history={state.history}
            now={now}
            onPick={showMenu}
            onRemove={(entry) => persist(removeHistory(entry.at, entry.id))}
            onClear={() => {
              persist(clearHistory());
              toast("기록을 모두 지웠어요", "info");
            }}
          />
          <div className="lg:hidden">
            <FavoritesPanel
              hydrated={hydrated}
              favorites={state.favorites}
              onPick={showMenu}
              onRemove={(id) => handleToggleFavorite(MENU_BY_ID[id])}
            />
          </div>
        </div>
      </div>

      {/* 모바일 하단 고정 뽑기 버튼 */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-all duration-300 lg:hidden ${
          showFloatingCta && hydrated
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-full opacity-0"
        } bg-gradient-to-t from-cream-100 via-cream-100/95 to-cream-100/0`}
        aria-hidden={!(showFloatingCta && hydrated)}
      >
        <button
          type="button"
          onClick={handleSpinFromFloating}
          disabled={phase === "spinning" || pool.length === 0}
          tabIndex={showFloatingCta && hydrated ? 0 : -1}
          className="btn-primary w-full text-base shadow-xl shadow-tomato-700/30"
        >
          <Dices aria-hidden className="size-5" />
          {pool.length === 0 ? "조건에 맞는 메뉴가 없어요" : `메뉴 뽑기 · 후보 ${pool.length}개`}
        </button>
      </div>
    </>
  );
}
