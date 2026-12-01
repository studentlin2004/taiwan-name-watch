import { useCallback, useEffect, useState } from "react";

const NAMESPACE = "studentlin2004-taiwan-name-watch";
const BASE_URL = "https://abacus.jasoncameron.dev";
const ACTED_STORAGE_KEY = "tnw-acted-v1";

function readActedKeys(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ACTED_STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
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

export function useActionCount(counterKey: string) {
  const [count, setCount] = useState<number | null>(null);
  const [acted, setActed] = useState(false);

  useEffect(() => {
    setActed(readActedKeys().includes(counterKey));

    const controller = new AbortController();
    fetch(`${BASE_URL}/get/${NAMESPACE}/${encodeURIComponent(counterKey)}`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (res.status === 404) {
          setCount(0);
          return;
        }
        if (!res.ok) return;
        const data = (await res.json()) as { value?: unknown };
        if (typeof data.value === "number") {
          setCount(data.value);
        }
      })
      .catch(() => {
        // Offline or blocked by privacy extension: degrade silently
      });

    return () => controller.abort();
  }, [counterKey]);

  const recordAction = useCallback(() => {
    const isFirstTime = saveActedKey(counterKey);
    setActed(true);
    if (!isFirstTime) return;

    setCount((prev) => (prev === null ? 1 : prev + 1));
    fetch(`${BASE_URL}/hit/${NAMESPACE}/${encodeURIComponent(counterKey)}`)
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as { value?: unknown };
        if (typeof data.value === "number") {
          setCount(data.value);
        }
      })
      .catch(() => {
        // Keep optimistic local state if network fails
      });
  }, [counterKey]);

  return { count, acted, recordAction };
}
