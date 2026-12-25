import { useCallback, useEffect, useState } from "react";
import { letters } from "@/data/letters";
import { todayInTaipei } from "@/lib/letter";

const NAMESPACE = "studentlin2004-taiwan-name-watch";
const BASE_URL = "https://abacus.jasoncameron.dev";
const ACTED_STORAGE_KEY = "tnw-acted-v1";
/** 只存在這台瀏覽器：哪一天寄過哪封，用來提醒不要重複寄 */
const ACTED_AT_STORAGE_KEY = "tnw-acted-at-v1";

type Listener = () => void;

const countsStore: Record<string, number | null> = {};
const inflightLoads: Record<string, Promise<void> | undefined> = {};
const listeners = new Set<Listener>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function ensureCounterLoaded(counterKey: string): void {
  if (typeof window === "undefined") return;
  if (counterKey in countsStore || inflightLoads[counterKey]) return;

  inflightLoads[counterKey] = fetch(
    `${BASE_URL}/get/${NAMESPACE}/${encodeURIComponent(counterKey)}`,
  )
    .then(async (res) => {
      if (res.status === 404) {
        countsStore[counterKey] = 0;
        emitChange();
        return;
      }
      if (!res.ok) return;
      const data = (await res.json()) as { value?: unknown };
      if (typeof data.value === "number") {
        countsStore[counterKey] = data.value;
        emitChange();
      }
    })
    .catch(() => {
      // Offline or blocked by privacy extension: degrade silently
    })
    .finally(() => {
      delete inflightLoads[counterKey];
    });
}

function readActedKeys(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ACTED_STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function saveActedKey(key: string): boolean {
  if (typeof window === "undefined") return false;
  const current = readActedKeys();
  if (current.includes(key)) return false;
  try {
    window.localStorage.setItem(ACTED_STORAGE_KEY, JSON.stringify([...current, key]));
  } catch {
    // Ignore storage quota errors
  }
  return true;
}

function readActedAt(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const parsed = JSON.parse(window.localStorage.getItem(ACTED_AT_STORAGE_KEY) ?? "{}") as unknown;
    return typeof parsed === "object" && parsed !== null ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function saveActedAt(key: string): void {
  try {
    const current = readActedAt();
    if (current[key]) return;
    window.localStorage.setItem(
      ACTED_AT_STORAGE_KEY,
      JSON.stringify({ ...current, [key]: todayInTaipei() }),
    );
  } catch {
    // 存不了就只是不提醒
  }
}

export function useActionCount(counterKey: string) {
  const [count, setCount] = useState<number | null>(() =>
    counterKey in countsStore ? countsStore[counterKey] : null,
  );
  const [acted, setActed] = useState(false);
  const [actedOn, setActedOn] = useState<string | null>(null);

  useEffect(() => {
    setActed(readActedKeys().includes(counterKey));
    const at = readActedAt()[counterKey];
    setActedOn(typeof at === "string" ? at : null);
    ensureCounterLoaded(counterKey);
    setCount(counterKey in countsStore ? countsStore[counterKey] : null);

    return subscribe(() => {
      setActed(readActedKeys().includes(counterKey));
      setCount(counterKey in countsStore ? countsStore[counterKey] : null);
    });
  }, [counterKey]);

  const recordAction = useCallback(() => {
    const isFirstTime = saveActedKey(counterKey);
    if (isFirstTime) saveActedAt(counterKey);
    setActed(true);
    if (!isFirstTime) {
      emitChange();
      return;
    }

    const prev = countsStore[counterKey];
    // 還沒讀到目前累計時不要亂填 1，等伺服器回傳正確數字
    if (typeof prev === "number") countsStore[counterKey] = prev + 1;
    emitChange();

    fetch(`${BASE_URL}/hit/${NAMESPACE}/${encodeURIComponent(counterKey)}`)
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as { value?: unknown };
        if (typeof data.value === "number") {
          countsStore[counterKey] = data.value;
          emitChange();
        }
      })
      .catch(() => {
        // Keep optimistic local state if network fails
      });
  }, [counterKey]);

  return { count, acted, actedOn, recordAction };
}

export type ActionBreakdownItem = {
  id: string;
  counterKey: string;
  shortLabel: string;
  count: number | null;
};

function computeSummary(): {
  total: number | null;
  actedCount: number;
  breakdown: ActionBreakdownItem[];
} {
  const breakdown: ActionBreakdownItem[] = letters.map((letter) => ({
    id: letter.id,
    counterKey: letter.counterKey,
    shortLabel: letter.shortLabel,
    count: letter.counterKey in countsStore ? countsStore[letter.counterKey] : null,
  }));

  const loadedCounts = breakdown
    .map((item) => item.count)
    .filter((value): value is number => typeof value === "number");

  const total =
    loadedCounts.length === 0
      ? null
      : loadedCounts.reduce((acc, num) => acc + num, 0);

  return {
    total,
    actedCount: readActedKeys().length,
    breakdown,
  };
}

export function useTotalActionCount() {
  const [summary, setSummary] = useState(computeSummary);

  useEffect(() => {
    for (const letter of letters) {
      ensureCounterLoaded(letter.counterKey);
    }
    setSummary(computeSummary());
    return subscribe(() => {
      setSummary(computeSummary());
    });
  }, []);

  return summary;
}
