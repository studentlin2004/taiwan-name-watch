// 巡檢的判斷規則，獨立出來才測得到（scripts/patrol.test.mjs）。

/** 頁面沒讀到就是 unreadable，絕對不能當成已改正。 */
export function classify({ text, marker, phrase }) {
  if (!text || !marker.test(text)) return "unreadable";
  return text.toLowerCase().includes(phrase.toLowerCase()) ? "present" : "changed";
}

/** 把這次結果併進上次紀錄：連續讀不到幾次、上次讀得到是哪一天 */
export function mergeResults(previous, checkedOn, outcomes) {
  const results = {};
  for (const [id, outcome] of Object.entries(outcomes)) {
    const before = previous?.results?.[id];
    results[id] = {
      state: outcome.state,
      note: outcome.note ?? "",
      lastReadOn: outcome.state === "unreadable" ? (before?.lastReadOn ?? null) : checkedOn,
      unreadableInARow: outcome.state === "unreadable" ? (before?.unreadableInARow ?? 0) + 1 : 0,
    };
  }
  return { checkedOn, results };
}

/** 哪些要通知站長：這次才變成「沒看到原文」的，以及每連續四次（約一個月）讀不到的 */
export function needsAttention(previous, current) {
  const alerts = [];
  for (const [id, now] of Object.entries(current.results)) {
    const before = previous?.results?.[id];
    if (now.state === "changed" && before?.state !== "changed") {
      alerts.push({ id, reason: "頁面讀得到，但沒看到原文。請打開原頁確認是不是已改正" });
    }
    if (now.unreadableInARow > 0 && now.unreadableInARow % 4 === 0) {
      alerts.push({ id, reason: `連續 ${now.unreadableInARow} 週讀不到頁面（多半是對方擋程式）。請人工打開核對一次` });
    }
  }
  return alerts;
}
