import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/method")({ component: Method });

const RULES = [
  {
    title: "記機構，不打整國",
    body: "一間荷蘭留學網站用了錯誤名稱，不代表荷蘭這個國家在敵視台灣。清冊寫的是出版者與頁面。",
  },
  {
    title: "沒有出處就不進清冊",
    body: "搜尋摘要、轉述、付費報告目錄、沒有網址的「有人說」，都先留在外面。越南部分用語與 Euromonitor 報告標題屬於這一類。",
  },
  {
    title: "三種等級",
    body: "已核實：這次打開公開頁面還看得到。待複查：有文獻，但現行頁面還沒逐一打開。已結案：曾經發生，後來改了，或只是歷史文件。",
  },
  {
    title: "Chinese Taipei 另案",
    body: "奧運、APEC、WTO 使用的 Chinese Taipei 是妥協名稱，和 Taiwan, China 不是同一件事。不放進這份清冊。",
  },
  {
    title: "中國官方媒體不算第三方誤標",
    body: "中國大陸官媒使用「中國台灣」是對方立場。觀測的是第三方文件與網站沿用了這個框架。",
  },
  {
    title: "美國沒有禁止民間這樣稱呼",
    body: "這次沒有找到現行美國政府或主流大學網站，以自己的語氣使用 Taiwan, China。美國憲法第一修正案保護民間言論。限制若存在，只可能落在聯邦機關的官方用語，不是對網站的禁令。",
  },
];

function Method() {
  return (
    <Shell>
      <h1 className="font-serif text-4xl font-semibold">方法</h1>
      <p className="mt-3 max-w-2xl text-muted">
        這份站不是把網路上所有對台灣不友善的話收進來。範圍只限公開、可核對、把台灣標成中國一部分的名稱。
      </p>
      <ol className="mt-8 divide-y divide-line border-y border-line">
        {RULES.map((rule, index) => (
          <li key={rule.title} className="grid gap-2 py-5 sm:grid-cols-[4rem_1fr]">
            <span className="font-mono text-xs text-stamp">0{index + 1}</span>
            <div>
              <h2 className="font-serif text-xl font-semibold">{rule.title}</h2>
              <p className="mt-1 text-sm text-muted">{rule.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <section className="mt-8">
        <h2 className="font-serif text-2xl font-semibold">怎麼繼續看</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
          <li>自己設搜尋提醒，關鍵字用引號：Taiwan, China、Taiwan (China)、Taiwan, Province of China。</li>
          <li>新發現先截圖、記日期、貼網址，再決定要不要公開。</li>
          <li>這站的數字不會自己增加。下次核對之後才更新。</li>
        </ul>
      </section>
    </Shell>
  );
}
