import { Link } from "@tanstack/react-router";
import { type ReactNode, useEffect, useState } from "react";
import { SNAPSHOT } from "@/data/cases";
import { assetUrl } from "@/lib/asset";

const NAV = [
  { to: "/", label: "總覽" },
  { to: "/ledger", label: "清冊" },
  { to: "/method", label: "方法" },
  { to: "/act", label: "行動" },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const [supportOpen, setSupportOpen] = useState(false);

  useEffect(() => {
    if (!supportOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSupportOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [supportOpen]);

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
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>只記錄公開標註。不對整國定性，不公開私人資料。</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setSupportOpen(true)}
              className="text-left underline decoration-line underline-offset-4 hover:text-ink"
            >
              支持站長維護
            </button>
            <a
              className="underline decoration-line underline-offset-4 hover:text-ink"
              href="https://github.com/studentlin2004/us-websites-taiwan-china-naming"
              target="_blank"
              rel="noopener noreferrer"
            >
              原始清冊
            </a>
          </div>
        </div>
      </footer>

      {supportOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-modal-title"
          onClick={() => setSupportOpen(false)}
        >
          <div
            className="w-full max-w-md border border-ink bg-card p-6 shadow-lg"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs tracking-widest text-muted">DEVELOPER TIP JAR</p>
                <h2 id="support-modal-title" className="mt-1 font-serif text-2xl font-semibold">
                  支持站長日常維護
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSupportOpen(false)}
                className="border border-line bg-paper px-2.5 py-1 font-mono text-xs text-muted hover:text-ink"
              >
                關閉
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              本站託管於 GitHub Pages，所有觀測清冊、存證截圖與信件範本皆免費公開。若你想請站長喝杯咖啡、補貼個人開發與每週人工複查時間，歡迎透過下方 LINE Pay 掃碼小額支持。
            </p>

            <div className="mt-4 flex justify-center border border-line bg-white p-4">
              <img
                src={assetUrl("support-linepay.jpg")}
                alt="站長個人維護打賞 LINE Pay QR Code"
                className="h-56 w-56 object-contain"
              />
            </div>

            <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-muted">
              聲明：此為對開發者個人的商業小額打賞（請喝咖啡），非《公益勸募條例》之公開公益勸募，不開立捐款收據，亦與任何政府機關或公益團體無關。
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
