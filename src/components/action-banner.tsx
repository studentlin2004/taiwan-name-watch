import { Link } from "@tanstack/react-router";
import { ShareRow } from "@/components/share";
import { useTotalActionCount } from "@/lib/actionCount";

export function ActionSummaryBanner({ mode }: { mode: "home" | "act" }) {
  const { total, actedCount, breakdown } = useTotalActionCount();
  const chip =
    "inline-flex items-center gap-2 border border-line bg-paper px-3 py-2 text-xs text-ink hover:border-ink";

  return (
    <section aria-label="行動響應統計" className="border border-stamp bg-card px-5 py-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-xs tracking-widest text-stamp">CITIZEN ACTION</p>
            {actedCount > 0 ? (
              <span className="border border-stamp/40 bg-paper px-2 py-0.5 font-mono text-[11px] text-stamp">
                ✓ 你已參與 {actedCount} 項行動
              </span>
            ) : null}
          </div>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
            {mode === "home" ? "寫一封信，請他們改回 Taiwan" : "我們一起為台灣發聲"}
          </h2>
          <p className="mt-2 text-sm text-muted">
            目前累計{" "}
            <strong className="font-serif text-xl font-semibold text-stamp">
              {total === null ? "…" : total.toLocaleString("zh-Hant-TW")}
            </strong>{" "}
            人次採取行動。每人每封只算一次，只把次數加一，不記錄你是誰。
          </p>
        </div>

        {mode === "home" ? (
          <Link
            to="/act"
            className="inline-flex shrink-0 items-center justify-center border border-stamp bg-stamp px-5 py-3 text-base font-medium text-paper hover:opacity-90"
          >
            我也要寄一封 →
          </Link>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-3">
        {breakdown.map((item) => {
          const inside = (
            <>
              <span className="text-muted">{item.shortLabel}</span>
              <span className="font-mono font-medium text-ink">
                {item.count === null ? "…" : `${item.count} 人次`}
              </span>
            </>
          );
          return mode === "act" ? (
            <a key={item.counterKey} href={`#${item.id}`} className={chip}>
              {inside}
            </a>
          ) : (
            <Link key={item.counterKey} to="/act" hash={item.id} className={chip}>
              {inside}
            </Link>
          );
        })}
      </div>

      <div className="mt-3 border-t border-line pt-3">
        <ShareRow text="我們一起為台灣發聲。這裡整理了國際網站把台灣標成中國一部分的紀錄，也備好了更正信：" />
      </div>
    </section>
  );
}
