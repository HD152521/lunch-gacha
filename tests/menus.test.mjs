import { test } from "node:test";
import assert from "node:assert/strict";
import { MENUS, CATEGORIES, TIMES, PEOPLE, BUDGETS, VIBES } from "../lib/menus.ts";

const keysOf = (options) => new Set(options.map((o) => o.key));
const CATEGORY_KEYS = keysOf(CATEGORIES);
const TIME_KEYS = keysOf(TIMES);
const PEOPLE_KEYS = keysOf(PEOPLE);
const BUDGET_KEYS = keysOf(BUDGETS);
const VIBE_KEYS = keysOf(VIBES);

/** 띄어쓰기·대소문자 차이만 있는 이름도 같은 메뉴로 본다. 예) "김치찌개" = "김치 찌개" */
const normalizeName = (name) => name.replace(/\s+/g, "").toLowerCase();

function duplicates(values) {
  const seen = new Set();
  return values.filter((v) => (seen.has(v) ? true : (seen.add(v), false)));
}

test("메뉴 id가 모두 고유하다", () => {
  assert.deepEqual(duplicates(MENUS.map((m) => m.id)), []);
});

test("메뉴 이름이 띄어쓰기를 무시해도 모두 고유하다", () => {
  assert.deepEqual(duplicates(MENUS.map((m) => normalizeName(m.name))), []);
});

test("모든 메뉴가 필수 필드를 올바른 값으로 채우고 있다", () => {
  for (const menu of MENUS) {
    const where = `메뉴 ${menu.id}`;
    assert.match(menu.id, /^[a-z0-9-]+$/, `${where}: id 형식`);
    assert.ok(menu.name.trim().length > 0, `${where}: name`);
    assert.ok(menu.emoji.trim().length > 0, `${where}: emoji`);
    assert.ok(menu.line.trim().length > 0, `${where}: line`);
    assert.ok(CATEGORY_KEYS.has(menu.category), `${where}: category`);
    for (const [field, allowed] of [
      ["times", TIME_KEYS],
      ["people", PEOPLE_KEYS],
      ["budget", BUDGET_KEYS],
      ["vibes", VIBE_KEYS],
    ]) {
      const values = menu[field];
      assert.ok(Array.isArray(values) && values.length > 0, `${where}: ${field} 비어 있음`);
      assert.deepEqual(duplicates(values), [], `${where}: ${field} 중복`);
      for (const v of values) assert.ok(allowed.has(v), `${where}: ${field} 값 ${v}`);
    }
  }
});

test("식사 시간×인원 조합마다 고를 메뉴가 충분하다", () => {
  for (const time of TIME_KEYS) {
    for (const people of PEOPLE_KEYS) {
      const count = MENUS.filter((m) => m.times.includes(time) && m.people.includes(people)).length;
      assert.ok(count >= 10, `${time}+${people}: ${count}개`);
    }
  }
});

test("카테고리마다 메뉴가 있다", () => {
  for (const category of CATEGORY_KEYS) {
    assert.ok(MENUS.some((m) => m.category === category), category);
  }
});
