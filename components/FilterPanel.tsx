"use client";

import { RotateCcw } from "lucide-react";
import type { Filters } from "@/lib/filters";
import { BUDGETS, CATEGORIES, PEOPLE, TIMES, VIBES, labelOf } from "@/lib/menus";

type ChipProps = {
  type: "radio" | "checkbox";
  name: string;
  checked: boolean;
  onChange: () => void;
  emoji?: string;
  label: string;
  hint?: string;
  tone?: "default" | "exclude";
};

function Chip({ type, name, checked, onChange, emoji, label, hint, tone = "default" }: ChipProps) {
  const checkedStyle =
    tone === "exclude"
      ? "peer-checked:border-cocoa-700 peer-checked:bg-cocoa-700 peer-checked:text-white peer-checked:line-through peer-checked:decoration-2"
      : "peer-checked:border-tomato-600 peer-checked:bg-tomato-600 peer-checked:text-white peer-checked:shadow-md peer-checked:shadow-tomato-600/25";
  return (
    <label className="relative inline-flex cursor-pointer select-none">
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-cream-300 bg-white px-3.5 py-2 text-[15px] font-semibold text-cocoa-800 transition-all duration-150 hover:border-tomato-300 hover:bg-cream-50 active:scale-95 peer-focus-visible:ring-4 peer-focus-visible:ring-tomato-500/40 peer-focus-visible:ring-offset-1 ${checkedStyle}`}
      >
        {emoji && (
          <span aria-hidden className="text-base leading-none">
            {emoji}
          </span>
        )}
        <span>{label}</span>
        {hint && <span className="sr-only">({hint})</span>}
      </span>
    </label>
  );
}

function Group({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2.5 flex w-full items-baseline justify-between gap-2">
        <span className="text-[15px] font-bold text-cocoa-900">{title}</span>
        {description && <span className="text-xs font-medium text-cocoa-600">{description}</span>}
      </legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Toggle({
  checked,
  onChange,
  label,
  description,
  disabled,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description: string;
  disabled?: boolean;
}) {
  return (
    <label
      className={`flex items-center justify-between gap-4 rounded-2xl bg-cream-100 px-4 py-3 ${
        disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
      }`}
    >
      <span className="min-w-0">
        <span className="block text-[15px] font-bold text-cocoa-900">{label}</span>
        <span className="block text-xs font-medium text-cocoa-600">{description}</span>
      </span>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className="relative h-7 w-12 shrink-0 rounded-full bg-cream-300 transition-colors peer-checked:bg-tomato-600 peer-focus-visible:ring-4 peer-focus-visible:ring-tomato-500/40 after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-5"
      />
    </label>
  );
}

type Props = {
  filters: Filters;
  autoTime: boolean;
  recentCount: number;
  favoritesCount: number;
  onChange: (next: Filters) => void;
  onReset: () => void;
  isDefault: boolean;
};

export default function FilterPanel({
  filters,
  autoTime,
  recentCount,
  favoritesCount,
  onChange,
  onReset,
  isDefault,
}: Props) {
  const toggleIn = <T extends string>(list: T[], key: T) =>
    list.includes(key) ? list.filter((k) => k !== key) : [...list, key];

  return (
    <section aria-labelledby="filter-title" className="card p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 id="filter-title" className="text-lg font-extrabold text-cocoa-900">
            오늘의 상황은?
          </h2>
          <p className="text-sm text-cocoa-600">조건을 고를수록 딱 맞는 메뉴가 나와요.</p>
        </div>
        <button
          type="button"
          onClick={onReset}
          disabled={isDefault}
          className="btn-ghost shrink-0 text-sm disabled:invisible"
        >
          <RotateCcw aria-hidden className="size-4" />
          초기화
        </button>
      </div>

      <div className="space-y-6">
        <Group
          title="식사 시간"
          description={
            autoTime && filters.time !== "any" ? `지금 시간 기준으로 ${labelOf.time[filters.time]}을 골랐어요` : undefined
          }
        >
          <Chip
            type="radio"
            name="time"
            label="상관없음"
            checked={filters.time === "any"}
            onChange={() => onChange({ ...filters, time: "any" })}
          />
          {TIMES.map((o) => (
            <Chip
              key={o.key}
              type="radio"
              name="time"
              emoji={o.emoji}
              label={o.label}
              checked={filters.time === o.key}
              onChange={() => onChange({ ...filters, time: o.key })}
            />
          ))}
        </Group>

        <Group title="인원">
          <Chip
            type="radio"
            name="people"
            label="상관없음"
            checked={filters.people === "any"}
            onChange={() => onChange({ ...filters, people: "any" })}
          />
          {PEOPLE.map((o) => (
            <Chip
              key={o.key}
              type="radio"
              name="people"
              emoji={o.emoji}
              label={o.label}
              checked={filters.people === o.key}
              onChange={() => onChange({ ...filters, people: o.key })}
            />
          ))}
        </Group>

        <Group
          title="예산"
          description={filters.budget !== "any" ? `1인 ${BUDGETS.find((b) => b.key === filters.budget)?.hint}` : undefined}
        >
          <Chip
            type="radio"
            name="budget"
            label="상관없음"
            checked={filters.budget === "any"}
            onChange={() => onChange({ ...filters, budget: "any" })}
          />
          {BUDGETS.map((o) => (
            <Chip
              key={o.key}
              type="radio"
              name="budget"
              emoji={o.emoji}
              label={o.label}
              hint={o.hint}
              checked={filters.budget === o.key}
              onChange={() => onChange({ ...filters, budget: o.key })}
            />
          ))}
        </Group>

        <Group title="원하는 느낌" description="여러 개 고르면 하나라도 맞는 메뉴">
          {VIBES.map((o) => (
            <Chip
              key={o.key}
              type="checkbox"
              name="vibes"
              emoji={o.emoji}
              label={o.label}
              checked={filters.vibes.includes(o.key)}
              onChange={() => onChange({ ...filters, vibes: toggleIn(filters.vibes, o.key) })}
            />
          ))}
        </Group>

        <Group title="이건 빼주세요" description="선택 사항">
          {CATEGORIES.map((o) => (
            <Chip
              key={o.key}
              type="checkbox"
              name="exclude"
              tone="exclude"
              emoji={o.emoji}
              label={o.label}
              checked={filters.exclude.includes(o.key)}
              onChange={() => onChange({ ...filters, exclude: toggleIn(filters.exclude, o.key) })}
            />
          ))}
        </Group>

        <div className="space-y-2">
          <Toggle
            checked={filters.avoidRecent}
            onChange={(v) => onChange({ ...filters, avoidRecent: v })}
            label="최근 3일 먹은 메뉴 빼기"
            description={recentCount > 0 ? `최근 3일 동안 ${recentCount}가지를 먹었어요` : "아직 최근 기록이 없어요"}
          />
          <Toggle
            checked={filters.favoritesOnly}
            onChange={(v) => onChange({ ...filters, favoritesOnly: v })}
            label="찜한 메뉴 중에서만"
            description={favoritesCount > 0 ? `찜한 메뉴 ${favoritesCount}개 중에서 뽑아요` : "하트를 눌러 메뉴를 찜해 보세요"}
            disabled={favoritesCount === 0 && !filters.favoritesOnly}
          />
        </div>
      </div>
    </section>
  );
}
