import { createFileRoute, Link } from "@tanstack/react-router";
import { ActionSummaryBanner } from "@/components/action-banner";
import { HistoryCollapsibleRow } from "@/components/history-row";
import { KindMark, StatusMark } from "@/components/marks";
import { PatrolLine } from "@/components/patrol-line";
import { Shell } from "@/components/shell";
import { cases, countStatus } from "@/data/cases";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const verified = cases.filter((item) => item.status === "verified");
  const review = cases.filter((item) => item.status === "review");
  const history = cases.filter((item) => item.status === "history");

  return (
    <Shell>
      <section className="border-b border-line pb-8">
        <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
          我們一起為台灣發聲
        </h1>
        <p className="mt-3 max-w-2xl font-serif text-xl">名稱被寫錯的時候，先把出處攤開，再寄一封信。</p>
        <p className="mt-4 max-w-2xl text-base text-muted">
          這是一份公開紀錄，整理國際文件與網站如何把台灣標成中國的一部分。已核實的每一筆都附出處和當日截圖；還沒核實的另外列，不混在一起。這不是對國家的敵我名單。
        </p>
      </section>

      <div className="mt-6">
        <ActionSummaryBanner mode="home" />
      </div>

      <section className="mt-6 grid border-y border-line sm:grid-cols-3">
        <Stat n={countStatus("verified")} label="已核實，可以寄信" />
        <Stat n={countStatus("review")} label="有記載，寄出前要再看" />
        <Stat n={countStatus("history")} label="已結案，不用再寄" />
      </section>

      <section className="py-8">
        <h2 className="font-serif text-2xl font-semibold">已核實，現在還沒改</h2>
        <p className="mt-1 text-sm text-muted">
          <PatrolLine />
        </p>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {verified.map((item) => (
            <li key={item.id}>
              <Link to="/cases/$id" params={{ id: item.id }} className="block py-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs text-muted">{item.code}</span>
                  <StatusMark status={item.status} />
                  <KindMark kind={item.kind} />
                  <span className="font-mono text-xs text-muted">{item.verifiedOn} 核對，附截圖</span>
                </div>
                <p className="mt-2 font-serif text-2xl font-semibold">{item.name}</p>
                <p className="mt-1 break-words font-mono text-sm text-stamp">{item.phrase}</p>
                <p className="mt-2 text-sm text-muted">{item.publisher}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="pb-8">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-serif text-2xl font-semibold">先不要當事實轉發</h2>
          <Link to="/ledger" className="text-sm underline decoration-line underline-offset-4">
            看完整清冊
          </Link>
        </div>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {review.map((item) => (
            <li key={item.id}>
              <Link
                to="/cases/$id"
                params={{ id: item.id }}
                className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium">
                    <span className="mr-2 font-mono text-xs text-muted">{item.code}</span>
                    {item.name}
                  </p>
                  <p className="font-mono text-xs text-muted">{item.phrase}</p>
                </div>
                <StatusMark status={item.status} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {history.length > 0 ? (
        <section className="pb-4">
          <h2 className="font-serif text-xl font-semibold">已結案的舊紀錄</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {history.map((item) => (
              <HistoryCollapsibleRow key={item.id} item={item} />
            ))}
          </ul>
        </section>
      ) : null}

      <p className="mt-4 text-sm text-muted">
        美國政府與主流大學的公開網站，我們沒有找到以自己的語氣把台灣寫成 Taiwan, China 的頁面；一個要註冊付費的海關規費系統列在待複查（TW-10）。美國沒有法律禁止民間網站這樣稱呼。詳見
        <Link to="/method" className="underline decoration-line underline-offset-4">
          方法
        </Link>
        。
      </p>
    </Shell>
  );
}

function Stat({ n, label }: { n: number; label: string }) {
  return (
    <div className="border-b border-line py-5 last:border-b-0 sm:border-b-0 sm:border-r sm:px-4 sm:first:pl-0 sm:last:border-r-0">
      <p className="font-serif text-4xl font-semibold">{n}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}
