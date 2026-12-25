import assert from "node:assert/strict";
import { test } from "node:test";
import { letters } from "../src/data/letters.ts";
import { checkField, renderLetter, todayInTaipei } from "../src/lib/letter.ts";

const get = (id: string) => letters.find((letter) => letter.id === id)!;
const base = { name: "Roger Lin", fields: {}, ownShots: false, confirmed: false, today: "2027-02-03" };

test("用本站截圖時，信裡是截圖真正的日期，不是寄信當天", () => {
  const { text } = renderLetter(get("mofa"), base);
  assert.match(text, /截圖日 2026-12-01/);
  assert.match(text, /截圖日 2026-12-25/);
  assert.doesNotMatch(text, /2027-02-03/);
});

test("改用自己的截圖時，日期才換成今天，而且要先勾選看過", () => {
  const before = renderLetter(get("sars"), { ...base, ownShots: true });
  assert.deepEqual(before.missing.map((item) => item.target), ["confirm"]);
  const after = renderLetter(get("sars"), { ...base, ownShots: true, confirmed: true });
  assert.equal(after.missing.length, 0);
  assert.match(after.text, /2027-02-03/);
  assert.doesNotMatch(after.text, /2026-12-25/);
});

test("Mastersportal 自己截圖時，不會還寫成從美國看到", () => {
  const own = renderLetter(get("mastersportal"), { ...base, ownShots: true, confirmed: true }).text;
  assert.doesNotMatch(own, /United States/);
  assert.match(own, /set to a country other than Taiwan/);
});

test("沒填名字，每一封都不能寄，而且信裡看得到缺口", () => {
  for (const letter of letters) {
    const { missing, text, segments } = renderLetter(letter, { ...base, name: "   " });
    assert.equal(missing[0]?.target, "name", letter.id);
    assert.match(text, /〔你的名字〕/, letter.id);
    assert.ok(segments.some((segment) => segment.state === "missing"), letter.id);
  }
});

test("沒有存證截圖的信，沒勾選親眼看過就不能寄", () => {
  const { missing } = renderLetter(get("amazon"), base);
  assert.deepEqual(missing.map((item) => item.target), ["confirm"]);
});

test("航空公司的信：原文和網址亂填會被擋", () => {
  const [phrase, page] = get("airline").fields!;
  assert.match(checkField(phrase, "Chinese Taipei")!, /另一件事/);
  assert.match(checkField(phrase, "Taiwan")!, /沒有 China/);
  assert.match(checkField(phrase, "Beijing, China")!, /沒有提到台灣/);
  assert.equal(checkField(phrase, "Taipei, Taiwan, China"), null);
  assert.match(checkField(page, "example.com")!, /https/);
  assert.equal(checkField(page, "https://example.com/tw"), null);
  const ok = renderLetter(get("airline"), {
    ...base,
    confirmed: true,
    fields: { phrase: "Taiwan, China", page: "https://example.com/tw" },
  });
  assert.equal(ok.missing.length, 0);
  assert.match(ok.text, /listed Taiwan as "Taiwan, China"/);
});

test("今天用台灣時間算，不會因為人在國外差一天", () => {
  assert.equal(todayInTaipei(new Date("2026-12-25T15:59:00Z")), "2026-12-25");
  assert.equal(todayInTaipei(new Date("2026-12-25T16:01:00Z")), "2026-12-26");
});
