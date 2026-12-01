import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { StatusMark } from "@/components/marks";
import type { WatchCase } from "@/data/cases";

export function HistoryCollapsibleRow({
  item,
  handled = false,
}: {
  item: WatchCase;
  handled?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <li className="py-2.5">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-center gap-2.5 text-left text-sm"
        >
          <span className="shrink-0 font-mono text-xs text-muted">{item.code}</span>
          <StatusMark status={item.status} />
          <span className="truncate font-medium text-ink">{item.name}</span>
          <span className="hidden truncate font-mono text-xs text-muted sm:inline">
            — {item.phrase}
          </span>
          {handled ? (
            <span className="shrink-0 font-mono text-xs text-muted">已處理</span>
          ) : null}
        </button>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="shrink-0 border border-line bg-card px-2.5 py-1 font-mono text-xs text-muted hover:border-ink hover:text-ink"
        >
          {open ? "收合 ▴" : "展開 ▾"}
        </button>
      </div>

      {open ? (
        <div className="mt-2.5 border-l-2 border-line pl-3 text-sm text-muted">
          <p className="font-mono text-xs text-ink sm:hidden">原文：{item.phrase}</p>
          <p className="mt-1">
            <span className="font-mono text-xs text-muted">出版者：</span>
            {item.publisher}（{item.checked}）
          </p>
          <p className="mt-1 leading-relaxed">{item.summary}</p>
          <div className="mt-2 flex flex-wrap gap-3 text-xs">
            <Link
              to="/cases/$id"
              params={{ id: item.id }}
              className="font-medium text-ink underline decoration-line underline-offset-4"
            >
              查看完整檔案紀錄
            </Link>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted underline decoration-line underline-offset-4"
            >
              歷史出處連結 ↗
            </a>
          </div>
        </div>
      ) : null}
    </li>
  );
}
