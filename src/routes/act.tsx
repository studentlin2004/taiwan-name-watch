import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ActionSummaryBanner } from "@/components/action-banner";
import { HistoryCollapsibleRow } from "@/components/history-row";
import { LetterCard } from "@/components/letter-card";
import { Shell } from "@/components/shell";
import { cases } from "@/data/cases";
import { letters } from "@/data/letters";
import { todayInTaipei } from "@/lib/letter";

export const Route = createFileRoute("/act")({ component: Act });

function Act() {
  const [name, setName] = useState("");
  const [today, setToday] = useState(() => todayInTaipei());
  const historyCases = cases.filter((item) => item.status === "history");

  // 分頁放過夜再回來，日期要跟著換
  useEffect(() => {
    const refresh = () => setToday(todayInTaipei());
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => document.removeEventListener("visibilitychange", refresh);
  }, []);

  return (
    <Shell>
      <h1 className="font-serif text-4xl font-semibold">行動</h1>
      <p className="mt-3 max-w-2xl text-muted">
        挑一封，照三個步驟寄出：下載截圖、填名字、寄出。沒填好的地方會用紅底標出來，填好才能寄。信裡的日期是截圖真正拍攝的日期。
      </p>

      <div className="mt-6">
        <ActionSummaryBanner mode="act" />
      </div>

      <div className="mt-4 border border-line bg-card px-4 py-3 text-sm leading-relaxed text-muted">
        <strong className="font-medium text-ink">寄給誰？</strong>{" "}
        民間網站和公司，直接寄給該機構，同時通報我國外交部；外國政府無權命令民間網站改字，所以不寄。只有外國政府自己的系統標錯（例如南非旅客申報系統），才寄給它的官方窗口。
      </div>

      <div className="mt-8 space-y-8">
        {letters.map((letter) => (
          <LetterCard key={letter.id} letter={letter} name={name} onName={setName} today={today} />
        ))}
      </div>

      {historyCases.length > 0 ? (
        <section className="mt-12 border-t border-line pt-8">
          <h2 className="font-serif text-2xl font-semibold">已結案，不要再寄信</h2>
          <p className="mt-2 text-sm text-muted">以下案例已改正，或只是歷史文件。點開可以看紀錄。</p>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {historyCases.map((item) => (
              <HistoryCollapsibleRow key={item.id} item={item} />
            ))}
          </ul>
        </section>
      ) : null}
    </Shell>
  );
}
