import { Link } from "@tanstack/react-router";
import { useTotalActionCount } from "@/lib/actionCount";

export function ActionSummaryBanner({ mode }: { mode: "home" | "act" }) {
  const { total, actedCount, breakdown } = useTotalActionCount();

  return (
    <section
      aria-label="正名行動響應統計"
      className="border border-stamp bg-card px-5 py-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-xs tracking-widest text-stamp">
              CITIZEN ACTION COUNT
            </p>
            {actedCount > 0 ? (
              <span className="border border-stamp/40 bg-paper px-2 py-0.5 font-mono text-[11px] text-stamp">
                ✓ 你已參與 {actedCount} 項行動
              </span>
            ) : null}
          </div>

          <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-serif text-4xl font-semibold leading-none text-stamp sm:text-5xl">
              {total === null ? "…" : total.toLocaleString("zh-Hant-TW")}
            </span>
            <span className="font-mono text-sm font-medium text-stamp">人次</span>
            <h2 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
              已站出來點擊複製寄信，替台灣正名
            </h2>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-muted">
            統計本站呼籲後實際點擊「複製信件／開啟寄信／前往外交部信箱」的累計行動次數（同一瀏覽器每案僅計一次，匿名不蒐集個資）。
          </p>
        </div>

        {mode === "home" ? (
          <Link
            to="/act"
            className="inline-flex shrink-0 items-center justify-center border border-stamp bg-stamp px-5 py-3 text-sm font-medium text-paper hover:opacity-90"
          >
            我也要寄信替台灣正名 →
          </Link>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-3">
        {breakdown.map((item) =>
          mode === "act" ? (
            <a
              key={item.counterKey}
              href={`#${item.id}`}
              className="inline-flex items-center gap-2 border border-line bg-paper px-3 py-1.5 text-xs text-ink hover:border-ink"
            >
              <span className="text-muted">{item.shortLabel}</span>
              <span className="font-mono font-medium text-ink">
                {item.count === null ? "…" : `${item.count} 人次`}
              </span>
            </a>
          ) : (
            <Link
              key={item.counterKey}
              to="/act"
              className="inline-flex items-center gap-2 border border-line bg-paper px-3 py-1.5 text-xs text-ink hover:border-ink"
            >
              <span className="text-muted">{item.shortLabel}</span>
              <span className="font-mono font-medium text-ink">
                {item.count === null ? "…" : `${item.count} 人次`}
              </span>
            </Link>
          ),
        )}
      </div>
    </section>
  );
}
