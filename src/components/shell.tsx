import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SNAPSHOT } from "@/data/cases";

const NAV = [
  { to: "/", label: "總覽" },
  { to: "/ledger", label: "清冊" },
  { to: "/method", label: "方法" },
  { to: "/act", label: "行動" },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="h-1 bg-stamp" />
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest text-muted">TAIWAN NAME WATCH</p>
            <Link to="/" className="font-serif text-3xl font-semibold leading-tight">
              台名觀測
            </Link>
          </div>
          <p className="font-mono text-xs text-muted">觀測日 {SNAPSHOT}</p>
        </div>
        <nav className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-3">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="shrink-0 border-b-2 border-transparent px-3 py-3 text-sm text-muted data-[status=active]:border-stamp data-[status=active]:font-medium data-[status=active]:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-8">{children}</main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:justify-between">
          <p>只記錄公開標註。不對整國定性，不公開私人資料。</p>
          <a
            className="underline decoration-line underline-offset-4"
            href="https://github.com/studentlin2004/us-websites-taiwan-china-naming"
          >
            原始清冊
          </a>
        </div>
      </footer>
    </div>
  );
}
