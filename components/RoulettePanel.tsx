"use client";

import { forwardRef } from "react";
import { Check, Dices, Heart, MapPin, RotateCcw, Share2, ThumbsDown, Undo2 } from "lucide-react";
import type { Relaxation } from "@/lib/filters";
import { labelOf, type Menu } from "@/lib/menus";
import { naverMapUrl } from "@/lib/share";

export type Phase = "idle" | "spinning" | "result";

type Props = {
  phase: Phase;
  reel: { menu: Menu; tick: number; duration: number } | null;
  result: Menu | null;
  poolSize: number;
  hydrated: boolean;
  isFavorite: boolean;
  decided: boolean;
  rejectedCount: number;
  activeFilterLabels: string[];
  relaxations: Relaxation[];
  onSpin: () => void;
  onReject: () => void;
  onDecide: () => void;
  onShare: () => void;
  onToggleFavorite: () => void;
  onRelax: (r: Relaxation) => void;
  onResetAll: () => void;
  onClearRejected: () => void;
};

const RoulettePanel = forwardRef<HTMLButtonElement, Props>(function RoulettePanel(
  {
    phase,
    reel,
    result,
    poolSize,
    hydrated,
    isFavorite,
    decided,
    rejectedCount,
    activeFilterLabels,
    relaxations,
    onSpin,
    onReject,
    onDecide,
    onShare,
    onToggleFavorite,
    onRelax,
    onResetAll,
    onClearRejected,
  },
  spinButtonRef,
) {
  const spinning = phase === "spinning";
  const empty = hydrated && poolSize === 0 && !spinning;
  const showDetail = phase === "result" || (spinning && result !== null);

  return (
    <section aria-labelledby="roulette-title" className="card relative overflow-hidden p-5 sm:p-6">
      <h2 id="roulette-title" className="sr-only">
        메뉴 뽑기
      </h2>

      {/* 슬롯 창 */}
      <div className="slot-window relative mx-auto flex h-56 flex-col items-center justify-center overflow-hidden rounded-3xl px-4 text-center sm:h-60">
        <div aria-hidden className="slot-shine pointer-events-none absolute inset-x-0 top-0 h-10" />
        <div aria-hidden className="slot-shine-bottom pointer-events-none absolute inset-x-0 bottom-0 h-10" />

        {spinning && reel && (
          <div
            key={reel.tick}
            aria-hidden
            className="animate-slot-in flex flex-col items-center"
            style={{ animationDuration: `${reel.duration}ms` }}
          >
            <span className="text-7xl leading-none blur-[0.3px] sm:text-8xl">{reel.menu.emoji}</span>
            <span className="mt-3 text-xl font-extrabold text-cocoa-800">{reel.menu.name}</span>
          </div>
        )}

        {phase === "result" && result && (
          <div key={result.id} className="flex w-full flex-col items-center">
            <span aria-hidden className="animate-pop text-8xl leading-none drop-shadow-sm sm:text-[7rem]">
              {result.emoji}
            </span>
            <p className="animate-fade-up mt-3 text-sm font-bold tracking-wide text-tomato-700">오늘의 메뉴는</p>
            <p className="animate-fade-up text-3xl font-black text-cocoa-900 sm:text-4xl">{result.name}</p>
          </div>
        )}

        {phase === "idle" && !empty && (
          <div className="flex flex-col items-center">
            <span aria-hidden className="animate-float text-7xl leading-none sm:text-8xl">
              🍽️
            </span>
            <p className="mt-4 text-lg font-extrabold text-cocoa-900">뭐 먹을지 고민될 땐</p>
            <p className="text-sm text-cocoa-600">아래 버튼을 눌러 운명에 맡겨 보세요!</p>
          </div>
        )}

        {empty && phase !== "result" && (
          <div className="flex flex-col items-center px-2">
            <span aria-hidden className="text-6xl leading-none">
              🤔
            </span>
            <p className="mt-3 text-lg font-extrabold text-cocoa-900">조건에 맞는 메뉴가 없어요</p>
            <p className="text-sm text-cocoa-600">조건을 조금만 풀어 볼까요?</p>
          </div>
        )}
      </div>

      {/* 스크린리더 알림 */}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {spinning
          ? "메뉴를 고르는 중이에요."
          : phase === "result" && result
            ? `오늘의 메뉴는 ${result.name}! ${result.line}`
            : ""}
      </p>

      {/* 결과 상세 (다시 뽑는 동안에도 자리를 유지해 레이아웃이 흔들리지 않게) */}
      {showDetail && result && (
        <div
          key={`detail-${result.id}`}
          inert={spinning}
          aria-hidden={spinning}
          className={`mt-4 text-center transition-opacity ${spinning ? "opacity-30" : "animate-fade-up"}`}
        >
          <p className="text-[15px] font-medium text-cocoa-700">“{result.line}”</p>
          <ul className="mt-3 flex flex-wrap justify-center gap-1.5" aria-label="메뉴 특징">
            <li className="tag tag-strong">{labelOf.category[result.category]}</li>
            {result.vibes.map((v) => (
              <li key={v} className="tag">
                #{labelOf.vibe[v]}
              </li>
            ))}
            <li className="tag">#{result.budget.map((b) => labelOf.budget[b]).join("·")}</li>
          </ul>
        </div>
      )}

      {/* 빈 상태: 완화 제안 */}
      {empty && (
        <div className="mt-4 rounded-2xl bg-cream-100 p-4">
          {activeFilterLabels.length > 0 && (
            <p className="text-sm text-cocoa-700">
              지금 조건: <strong className="font-bold text-cocoa-900">{activeFilterLabels.join(" / ")}</strong>
              {rejectedCount > 0 && <> / 별로 {rejectedCount}개</>}
            </p>
          )}
          <p className="mt-1 text-sm text-cocoa-700">
            {relaxations.length > 0 ? "이렇게 바꾸면 바로 뽑을 수 있어요." : "조건을 처음부터 다시 골라 볼까요?"}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {relaxations.slice(0, 3).map((r) => (
              <button key={r.id} type="button" onClick={() => onRelax(r)} className="btn-soft text-sm">
                {r.label}
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-tomato-700">
                  {r.count}개
                </span>
              </button>
            ))}
            <button type="button" onClick={onResetAll} className="btn-ghost text-sm">
              <RotateCcw aria-hidden className="size-4" />
              조건 모두 풀기
            </button>
          </div>
        </div>
      )}

      {/* 메인 버튼 */}
      <div className="mt-5">
        <button
          ref={spinButtonRef}
          type="button"
          onClick={onSpin}
          disabled={spinning || empty || !hydrated}
          aria-describedby="pool-count"
          className="btn-primary w-full text-lg"
        >
          <Dices aria-hidden className={`size-6 ${spinning ? "animate-spin-slow" : ""}`} />
          {spinning ? "두구두구…" : phase === "result" ? "다시 뽑기" : "메뉴 뽑기"}
        </button>
        <p id="pool-count" className="mt-2 text-center text-sm text-cocoa-600" aria-live="polite">
          {!hydrated ? (
            <span className="inline-block h-4 w-40 animate-pulse rounded bg-cream-200 align-middle" />
          ) : poolSize > 0 ? (
            <>
              조건에 맞는 메뉴 <strong className="font-extrabold text-tomato-700">{poolSize}개</strong> 중에서 골라요
            </>
          ) : (
            "후보가 없어서 뽑을 수 없어요"
          )}
        </p>
        {rejectedCount > 0 && !empty && (
          <p className="mt-1 text-center text-xs text-cocoa-600">
            이번에 &lsquo;별로&rsquo; 한 메뉴 {rejectedCount}개는 빼고 있어요.{" "}
            <button
              type="button"
              onClick={onClearRejected}
              className="inline-flex items-center gap-0.5 rounded font-bold text-tomato-700 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tomato-500/50"
            >
              <Undo2 aria-hidden className="size-3" />
              되돌리기
            </button>
          </p>
        )}
      </div>

      {/* 결과 액션 */}
      {showDetail && result && (
        <div
          inert={spinning}
          aria-hidden={spinning}
          className={`mt-4 grid grid-cols-2 gap-2 transition-opacity ${spinning ? "opacity-30" : ""}`}
        >
          <button
            type="button"
            onClick={onDecide}
            disabled={decided}
            className="btn-accent col-span-2"
          >
            {decided ? (
              <>
                <Check aria-hidden className="size-5" />
                최근 먹은 것에 기록했어요
              </>
            ) : (
              <>
                <span aria-hidden>🍴</span>
                이걸로 먹을래요
              </>
            )}
          </button>
          <button type="button" onClick={onReject} className="btn-soft">
            <ThumbsDown aria-hidden className="size-4" />
            이건 별로
          </button>
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-pressed={isFavorite}
            className={`btn-soft ${isFavorite ? "!bg-rose-100 !text-rose-700" : ""}`}
          >
            <Heart aria-hidden className={`size-4 ${isFavorite ? "animate-heart fill-current" : ""}`} />
            {isFavorite ? "찜했어요" : "찜하기"}
          </button>
          <a
            href={naverMapUrl(result.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-soft"
          >
            <MapPin aria-hidden className="size-4" />
            근처 맛집 검색
            <span className="sr-only">(네이버 지도, 새 창)</span>
          </a>
          <button type="button" onClick={onShare} className="btn-soft">
            <Share2 aria-hidden className="size-4" />
            결과 공유
          </button>
        </div>
      )}
    </section>
  );
});

export default RoulettePanel;
