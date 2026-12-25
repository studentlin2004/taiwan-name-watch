import assert from "node:assert/strict";
import { test } from "node:test";
import { classify, mergeResults, needsAttention } from "../.github/scripts/patrol-lib.mjs";

const marker = /degrees in Taiwan/;
const phrase = "Taiwan (China)";

test("頁面被擋、空白、換成別的內容，都算讀不到，不算已改正", () => {
  for (const text of ["", undefined, "Access denied", "Just a moment..."]) {
    assert.equal(classify({ text, marker, phrase }), "unreadable");
  }
});

test("讀得到頁面才判斷有沒有改", () => {
  assert.equal(classify({ text: "236 Master's degrees in Taiwan (China)", marker, phrase }), "present");
  assert.equal(classify({ text: "236 Master's degrees in Taiwan", marker, phrase }), "changed");
});

test("讀不到不會每週吵；每連續四週才提醒一次人工核對", () => {
  let previous = null;
  const alerts = [];
  for (let week = 1; week <= 9; week++) {
    const current = mergeResults(previous, `2027-01-0${week}`, { a: { state: "unreadable" } });
    alerts.push(needsAttention(previous, current).length);
    previous = current;
  }
  assert.deepEqual(alerts, [0, 0, 0, 1, 0, 0, 0, 1, 0]);
});

test("原文消失只通知一次，不會每週重開一張", () => {
  const first = mergeResults(null, "2027-01-04", { a: { state: "present" } });
  const second = mergeResults(first, "2027-01-11", { a: { state: "changed" } });
  const third = mergeResults(second, "2027-01-18", { a: { state: "changed" } });
  assert.equal(needsAttention(null, first).length, 0);
  assert.equal(needsAttention(first, second).length, 1);
  assert.equal(needsAttention(second, third).length, 0);
  assert.equal(second.results.a.lastReadOn, "2027-01-11");
});
