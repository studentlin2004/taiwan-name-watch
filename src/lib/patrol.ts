import { useEffect, useState } from "react";

/**
 * 每週一自動巡檢的結果。檔案由 .github/workflows/weekly-check.yml 寫到 patrol-data 分支，
 * 頁面打開時讀一次。讀不到就不顯示巡檢日期，不會拿舊日期充數。
 */
const PATROL_URL =
  "https://raw.githubusercontent.com/studentlin2004/taiwan-name-watch/patrol-data/patrol.json";

/** present＝仍看得到原文；changed＝頁面讀到了但沒看到原文；unreadable＝讀不到，不能當成已改正 */
export type PatrolState = "present" | "changed" | "unreadable";

export type Patrol = {
  checkedOn: string;
  results: Record<string, PatrolState>;
};

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const STATES: PatrolState[] = ["present", "changed", "unreadable"];

export function parsePatrol(data: unknown): Patrol | null {
  if (typeof data !== "object" || data === null) return null;
  const raw = data as { checkedOn?: unknown; results?: unknown };
  if (typeof raw.checkedOn !== "string" || !DAY.test(raw.checkedOn)) return null;
  if (typeof raw.results !== "object" || raw.results === null) return null;
  const results: Record<string, PatrolState> = {};
  for (const [id, value] of Object.entries(raw.results)) {
    const state = (value as { state?: unknown } | null)?.state;
    if (typeof state === "string" && STATES.includes(state as PatrolState)) {
      results[id] = state as PatrolState;
    }
  }
  return Object.keys(results).length > 0 ? { checkedOn: raw.checkedOn, results } : null;
}

export const PATROL_LABEL: Record<PatrolState, string> = {
  present: "仍看得到原文，還沒改",
  changed: "沒看到原文，站長確認中（確認前不算已改正）",
  unreadable: "機器這次讀不到頁面，以上面的人工核對日為準",
};

let cached: Patrol | null = null;
let inflight: Promise<Patrol | null> | null = null;

function loadPatrol(): Promise<Patrol | null> {
  inflight ??= fetch(PATROL_URL, { signal: AbortSignal.timeout(8000) })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      cached = parsePatrol(data);
      return cached;
    })
    .catch(() => null);
  return inflight;
}

export function usePatrol(): Patrol | null {
  const [patrol, setPatrol] = useState<Patrol | null>(cached);
  useEffect(() => {
    let alive = true;
    loadPatrol().then((value) => {
      if (alive) setPatrol(value);
    });
    return () => {
      alive = false;
    };
  }, []);
  return patrol;
}
