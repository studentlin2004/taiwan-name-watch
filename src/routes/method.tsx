import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/method")({ component: Method });

const RULES = [
  {
    title: "記機構，不打整國（民間網站不寄外國政府）",
    body: "一間荷蘭留學網站用了錯誤名稱，不代表荷蘭這個國家在敵視台灣，荷蘭政府也無權命令民間企業改字。因此民間案例一律採「直接寄信給該機構 ＋ 通報我國外交部」雙軌，只有外國政府官網本身標錯時才向該國政府反映。",
  },
  {
    title: "沒有出處就不進清冊",
    body: "搜尋摘要、轉述、付費報告目錄、沒有網址的「有人說」，都先留在外面。越南部分用語與 Euromonitor 報告標題屬於這一類。",
  },
  {
    title: "三種等級",
    body: "已核實：打開公開頁面親眼看到原文，寫明日期並附當日截圖。待複查：有文獻或有人回報，但還沒有截圖或還沒打開現行頁面，不要當事實轉發。已結案：後來改回 Taiwan，或只是歷史文件，在全站收成一行，免得有人誤寄抗議信。",
  },
  {
    title: "每週一自動巡檢",
    body: "程式每週一打開已核實的頁面比對原文，結果分三種：仍看得到、頁面讀到了但沒看到原文、讀不到。只有第二種會通知站長去看，人工確認改正後才轉成已結案；讀不到不會當成已改正。有些網站會擋程式，ISO 要先同意瀏覽條款，這些由站長定期人工核對。",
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
    body: "美國政府與主流大學的公開網站，沒有找到以自己的語氣使用 Taiwan, China 的頁面。另有一個要註冊付費的海關規費系統，站長的收據把台灣印成 TAIWAN (PROVINCE OF CHINA)，列在待複查（TW-10）。美國憲法第一修正案保護民間言論，限制若存在，只可能落在聯邦機關的官方用語，不是對網站的禁令。",
  },
];

const CHANGES = [
  "2026-12-25　TW-03 聯合國 M49：原本寫「代碼 158 的統計用名稱」。打開頁面後發現代碼表沒有台灣這一列，寫法出現在問答區，已照原頁面重寫並核實。",
  "2026-12-25　TW-05 宿霧太平洋航空：原本只有維基百科的二手記載，打開官方頁面看到原文，改為已核實。",
  "2026-12-25　新增 TW-09 南非旅客申報系統（已核實）、TW-10 美國海關規費系統（待複查）。",
  "2026-12-25　TW-02 Mastersportal：同一天從美國與台灣打開比對，重新截圖。",
  "2026-12-25　信件範本的日期改為截圖真正拍攝的日期；之前會填成寄信當天。",
  "2026-12-06　新增 TW-08 Amazon Developer 註冊頁（待複查）。",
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
          <li>響應計數只把次數加一，本站不收姓名、信箱或 IP；寄信頁填的名字只留在你的畫面上，「已處理」勾選只存在你的瀏覽器。</li>
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl font-semibold">更新紀錄</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
          {CHANGES.map((change) => (
            <li key={change}>{change}</li>
          ))}
        </ul>
      </section>
    </Shell>
  );
}
