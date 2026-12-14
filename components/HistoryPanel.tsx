"use client";

import { useState } from "react";
import { Heart, History, Trash2, X } from "lucide-react";
import type { HistoryEntry } from "@/lib/storage";
import { MENU_BY_ID, type Menu } from "@/lib/menus";

const DAY = 24 * 60 * 60 * 1000;

function startOfDay(ts: number) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function relativeDay(at: number, now: number): string {
  if (now === 0) return "";
  const diff = Math.round((startOfDay(now) - startOfDay(at)) / DAY);
  if (diff <= 0) {
    const mins = Math.floor((now - at) / 60000);
    if (mins < 1) return "방금";
    if (mins < 60) return `${mins}분 전`;
    return "오늘";
  }
  if (diff === 1) return "어제";
  if (diff < 7) return `${diff}일 전`;
  const d = new Date(at);
  return `${d.getMonth() + 1}월 ${d.getDate()}일`;
}

function Skeleton() {
  return (
    <div className="space-y-2" aria-hidden>
      {[0, 1].map((i) => (
        <div key={i} className="h-12 animate-pulse rounded-2xl bg-cream-100" />
      ))}
    </div>
  );
}

type HistoryProps = {
  hydrated: boolean;
  history: HistoryEntry[];
  now: number;
  onPick: (menu: Menu) => void;
  onRemove: (entry: HistoryEntry) => void;
  onClear: () => void;
};

export function HistoryPanel({ hydrated, history, now, onPick, onRemove, onClear }: HistoryProps) {
  const [confirming, setConfirming] = useState(false);

  return (
    <section aria-labelledby="history-title" className="card p-5 sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 id="history-title" className="flex items-center gap-2 text-lg font-extrabold text-cocoa-900">
          <History aria-hidden className="size-5 text-tomato-600" />
          최근 먹은 것
        </h2>
        {history.length > 0 &&
          (confirming ? (
            <span className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  onClear();
                  setConfirming(false);
                }}
                className="btn-ghost text-sm !text-rose-700"
              >
                정말 지울게요
              </button>
              <button type="button" onClick={() => setConfirming(false)} className="btn-ghost text-sm">
                취소
              </button>
            </span>
          ) : (
            <button type="button" onClick={() => setConfirming(true)} className="btn-ghost text-sm">
              <Trash2 aria-hidden className="size-4" />
              전체 삭제
            </button>
          ))}
      </div>

      {!hydrated ? (
        <Skeleton />
      ) : history.length === 0 ? (
        <p className="rounded-2xl bg-cream-100 px-4 py-5 text-center text-sm text-cocoa-600">
          <span aria-hidden className="mb-1 block text-2xl">
            📝
          </span>
          메뉴를 뽑고 <strong className="font-bold text-cocoa-800">&lsquo;이걸로 먹을래요&rsquo;</strong>를 누르면
          <br />
          여기에 기록돼요. 최근 10개까지 보관해요.
        </p>
      ) : (
        <ul className="space-y-1.5">
          {history.map((entry) => {
            const menu = MENU_BY_ID[entry.id];
            if (!menu) return null;
            return (
              <li key={`${entry.at}-${entry.id}`} className="group flex items-center gap-1 rounded-2xl bg-cream-50 pr-1">
                <button
                  type="button"
                  onClick={() => onPick(menu)}
                  className="flex min-h-12 flex-1 items-center gap-3 rounded-2xl px-3 py-2 text-left transition-colors hover:bg-cream-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-tomato-500/40"
                  aria-label={`${menu.name} 다시 보기`}
                >
                  <span aria-hidden className="text-2xl leading-none">
                    {menu.emoji}
                  </span>
                  <span className="flex-1 truncate font-bold text-cocoa-900">{menu.name}</span>
                  <span className="shrink-0 text-xs font-medium text-cocoa-600">{relativeDay(entry.at, now)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(entry)}
                  className="icon-btn"
                  aria-label={`${menu.name} 기록 삭제`}
                >
                  <X aria-hidden className="size-4" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

type FavoritesProps = {
  hydrated: boolean;
  favorites: string[];
  onPick: (menu: Menu) => void;
  onRemove: (id: string) => void;
};

export function FavoritesPanel({ hydrated, favorites, onPick, onRemove }: FavoritesProps) {
  return (
    <section aria-labelledby="fav-title" className="card p-5 sm:p-6">
      <h2 id="fav-title" className="mb-3 flex items-center gap-2 text-lg font-extrabold text-cocoa-900">
        <Heart aria-hidden className="size-5 fill-rose-500 text-rose-500" />
        찜한 메뉴
        {favorites.length > 0 && <span className="text-sm font-bold text-cocoa-600">{favorites.length}</span>}
      </h2>
      {!hydrated ? (
        <Skeleton />
      ) : favorites.length === 0 ? (
        <p className="rounded-2xl bg-cream-100 px-4 py-5 text-center text-sm text-cocoa-600">
          <span aria-hidden className="mb-1 block text-2xl">
            💝
          </span>
          결과 카드에서 <strong className="font-bold text-cocoa-800">찜하기</strong>를 누르면 모아 볼 수 있어요.
          <br />
          찜한 메뉴는 룰렛에서 조금 더 자주 나와요.
        </p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {favorites.map((id) => {
            const menu = MENU_BY_ID[id];
            if (!menu) return null;
            return (
              <li key={id} className="flex items-center rounded-full border-2 border-rose-100 bg-rose-50">
                <button
                  type="button"
                  onClick={() => onPick(menu)}
                  className="flex min-h-10 items-center gap-1.5 rounded-full py-1.5 pr-1 pl-3 text-sm font-bold text-cocoa-900 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-tomato-500/40"
                  aria-label={`${menu.name} 보기`}
                >
                  <span aria-hidden>{menu.emoji}</span>
                  {menu.name}
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(id)}
                  className="mr-1 grid size-8 place-items-center rounded-full text-rose-700/70 transition-colors hover:bg-rose-100 hover:text-rose-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-tomato-500/40"
                  aria-label={`${menu.name} 찜 해제`}
                >
                  <X aria-hidden className="size-3.5" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
