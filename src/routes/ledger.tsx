import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { HistoryCollapsibleRow } from "@/components/history-row";
import { KindMark, StatusMark } from "@/components/marks";
import { Shell } from "@/components/shell";
import { cases, KIND_LABEL, STATUS_LABEL, type Kind, type Status } from "@/data/cases";
import { useHandled } from "@/lib/handled";

export const Route = createFileRoute("/ledger")({ component: Ledger });

const STATUSES: Array<Status | "all"> = ["all", "verified", "review", "history"];
const KINDS: Array<Kind | "all"> = [
  "all",
  "standard",
  "government",
  "site",
  "organization",
  "airline",
  "incident",
];

function Ledger() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status | "all">("all");
  const [kind, setKind] = useState<Kind | "all">("all");
  const { ids } = useHandled();

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cases.filter((item) => {
      if (status !== "all" && item.status !== status) return false;
      if (kind !== "all" && item.kind !== kind) return false;
      if (!q) return true;
      const hay = `${item.name} ${item.publisher} ${item.phrase} ${item.code}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, status, kind]);

  const activeRows = rows.filter((item) => item.status !== "history");
  const historyRows = rows.filter((item) => item.status === "history");

  return (
    <Shell>
      <h1 className="font-serif text-4xl font-semibold">清冊</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        {rows.length} 筆符合條件。已結案舊紀錄自動收合為單行；「已處理」勾選只存在這台瀏覽器。
      </p>

      <label className="mt-6 block">
        <span className="font-mono text-xs text-muted">搜尋</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="名稱、機構或原文"
          className="mt-2 w-full border border-line bg-card px-3 py-3 text-base text-ink outline-none focus:border-ink"
        />
      </label>

      <div className="mt-4 flex flex-col gap-3">
        <ChipRow
          label="等級"
          value={status}
          options={STATUSES.map((item) => ({
            id: item,
            label: item === "all" ? "全部" : STATUS_LABEL[item],
          }))}
          onChange={setStatus}
        />
        <ChipRow
          label="類型"
          value={kind}
          options={KINDS.map((item) => ({
            id: item,
            label: item === "all" ? "全部" : KIND_LABEL[item],
          }))}
          onChange={setKind}
        />
      </div>

      {rows.length === 0 ? (
        <p className="mt-8 border border-line bg-card px-4 py-6 text-sm text-muted">
          沒有符合的紀錄。換個詞，或把篩選改回全部。
        </p>
      ) : (
        <>
          {activeRows.length > 0 ? (
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {activeRows.map((item) => (
                <li key={item.id}>
                  <Link to="/cases/$id" params={{ id: item.id }} className="block py-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-muted">{item.code}</span>
                      <StatusMark status={item.status} />
                      <KindMark kind={item.kind} />
                      {item.screenshots?.length ? (
                        <span className="font-mono text-xs text-muted">附截圖</span>
                      ) : null}
                      {ids.includes(item.id) ? (
                        <span className="font-mono text-xs text-stamp">✓ 已處理</span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-lg font-medium">{item.name}</p>
                    <p className="break-words font-mono text-sm">{item.phrase}</p>
                    <p className="mt-1 text-sm text-muted">{item.publisher}</p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}

          {historyRows.length > 0 ? (
            <div className="mt-8">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-serif text-lg font-semibold text-muted">
                  已結案／舊紀錄（{historyRows.length} 筆，單行摺疊）
                </h2>
              </div>
              <ul className="mt-2 divide-y divide-line border-y border-line">
                {historyRows.map((item) => (
                  <HistoryCollapsibleRow
                    key={item.id}
                    item={item}
                    handled={ids.includes(item.id)}
                  />
                ))}
              </ul>
            </div>
          ) : null}
        </>
      )}
    </Shell>
  );
}

function ChipRow<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Array<{ id: T; label: string }>;
  onChange: (next: T) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-10 font-mono text-xs text-muted">{label}</span>
      {options.map((option) => {
        const on = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={
              on
                ? "border border-ink bg-ink px-3 py-2 text-sm text-paper"
                : "border border-line bg-card px-3 py-2 text-sm text-ink"
            }
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
