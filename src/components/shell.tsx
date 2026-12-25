import { Link } from "@tanstack/react-router";
import { type ReactNode, useEffect, useState } from "react";
import { LAST_UPDATED } from "@/data/cases";
import { useTotalActionCount } from "@/lib/actionCount";
import { usePageMeta } from "@/lib/page-meta";
import { assetUrl } from "@/lib/asset";

const NAV = [
  { to: "/", label: "總覽" },
  { to: "/ledger", label: "清冊" },
  { to: "/method", label: "方法" },
  { to: "/act", label: "行動" },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const [supportOpen, setSupportOpen] = useState(false);
  const { total } = useTotalActionCount();
  usePageMeta();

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
            <Link to="/" className="mt-0.5 block font-serif text-2xl font-semibold leading-tight sm:text-3xl">
              台灣國際名稱守望
            </Link>
            <p className="mt-1 text-xs text-muted">我們一起為台灣發聲</p>
          </div>
          <div className="flex flex-col gap-1.5 sm:items-end">
            <a
              href="https://pilotroger.com/"
              className="text-sm font-medium text-stamp underline decoration-line underline-offset-4 hover:text-ink"
            >
              ← 回飛行員林睿哲個人網站
            </a>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/act"
                className="inline-flex items-center gap-1.5 border border-stamp/50 bg-card px-2.5 py-1 font-mono text-xs text-stamp hover:border-stamp"
              >
                <span>已號召</span>
                <strong className="font-semibold">
                  {total === null ? "…" : total.toLocaleString("zh-Hant-TW")}
                </strong>
                <span>人次正名行動</span>
              </Link>
              <p className="font-mono text-xs text-muted">最後更新時間 {LAST_UPDATED}</p>
            </div>
          </div>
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
          <Link to="/en" lang="en" className="ml-auto shrink-0 px-3 py-3 text-sm text-muted hover:text-ink">
            English
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-8">{children}</main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>只記錄公開標註。不對整國定性，不公開私人資料。</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              className="underline decoration-line underline-offset-4 hover:text-ink"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=pilot.roger.lin%40gmail.com&su=%5B%E5%9B%9E%E5%A0%B1%E6%96%B0%E8%AA%A4%E6%A8%99%5D%20%E7%B6%B2%E7%AB%99%E6%88%96%E6%A9%9F%E6%A7%8B%E5%90%8D%E7%A8%B1&body=%E8%AB%8B%E6%8F%90%E4%BE%9B%E4%BB%A5%E4%B8%8B%E8%B3%87%E8%A8%8A%EF%BC%88%E7%B6%93%E4%BA%BA%E5%B7%A5%E6%A0%B8%E5%AF%A6%E6%88%AA%E5%9C%96%E5%BE%8C%E5%88%97%E5%85%A5%E6%B8%85%E5%86%8A%EF%BC%89%EF%BC%9A%0A%0A1.%20%E7%B6%B2%E7%AB%99%EF%BC%8F%E6%A9%9F%E6%A7%8B%E5%90%8D%E7%A8%B1%EF%BC%9A%0A2.%20%E5%8E%9F%E5%A7%8B%E7%B6%B2%E5%9D%80%EF%BC%9A%0A3.%20%E9%A0%81%E9%9D%A2%E4%B8%8A%E9%A1%AF%E7%A4%BA%E7%9A%84%E5%8E%9F%E6%96%87%EF%BC%88%E4%BE%8B%E5%A6%82%20Taiwan%2C%20China%EF%BC%89%EF%BC%9A%0A4.%20%E7%99%BC%E7%8F%BE%E6%97%A5%E6%9C%9F%EF%BC%9A%0A5.%20%E8%AB%8B%E9%99%84%E4%B8%8A%E7%95%B6%E6%97%A5%E6%88%AA%E5%9C%96%E6%AA%94%E6%A1%88"
              target="_blank"
              rel="noopener noreferrer"
            >
              回報新誤標網站
            </a>
            <button
              type="button"
              onClick={() => setSupportOpen(true)}
              className="text-left underline decoration-line underline-offset-4 hover:text-ink"
            >
              支持站長維護
            </button>
            <a
              className="underline decoration-line underline-offset-4 hover:text-ink"
              href="https://pilotroger.com/"
            >
              pilotroger.com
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
              本站所有觀測清冊、存證截圖與信件範本皆免費公開。若你想請站長喝杯咖啡、補貼個人開發與每週人工複查時間，歡迎透過下方 LINE Pay 掃碼小額支持。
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
