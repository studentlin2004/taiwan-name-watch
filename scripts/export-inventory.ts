// 把網站資料匯出成文字清冊庫的 INVENTORY.md 與 TEMPLATES.md，兩邊才不會各寫各的。
// 用法：npm run export -- ../us-websites-taiwan-china-naming
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { cases, KIND_LABEL, LAST_UPDATED, type Status, type WatchCase } from "../src/data/cases.ts";
import { letters } from "../src/data/letters.ts";
import { renderLetter } from "../src/lib/letter.ts";

const target = process.argv[2];
if (!target || !existsSync(join(target, "INVENTORY.md"))) {
  console.error("請給文字清冊庫的資料夾，例如：npm run export -- ../us-websites-taiwan-china-naming");
  process.exit(1);
}
const SITE = "https://pilotroger.com/taiwan-name-watch";
const NOTE = `> 這份檔案由網站庫 [taiwan-name-watch](https://github.com/studentlin2004/taiwan-name-watch) 的資料產生，不要直接改。要改內容，先改網站庫，再執行 \`npm run export\`。`;

function block(item: WatchCase): string {
  const rows = [
    ["使用名稱", `\`${item.phrase}\``],
    ["出版者", item.publisher],
    ["類型", KIND_LABEL[item.kind]],
    ["看到的位置", item.where],
    ["頁面", `<${item.url}>`],
    ["核對", item.checked],
    ["說明", item.summary],
    ["可以做", item.canDo],
    ["不要做", item.doNot],
  ];
  if (item.screenshots?.length) {
    rows.push(["存證截圖", item.screenshots.map((shot) => `[${shot.date} ${shot.caption}](${SITE}/${shot.file})`).join("<br>")]);
  }
  return [
    `### ${item.code} ${item.name}`,
    "",
    "| 項目 | 內容 |",
    "|------|------|",
    ...rows.map(([term, text]) => `| ${term} | ${text.replaceAll("|", "\\|")} |`),
    "",
  ].join("\n");
}
const group = (status: Status) => cases.filter((item) => item.status === status).map(block).join("\n");

const inventory = `# 清冊：不當標註台灣的公開來源

更新日期：${LAST_UPDATED}

${NOTE}

證據強度：

- **已核實**：打開公開頁面親眼看到原文，有日期和截圖。
- **待複查**：有文獻或有人回報，但還沒有截圖，或還沒打開現行頁面。送外交部前要再看。
- **已結案**：曾經發生，後來改正，或只是歷史文件。

這不是「除了美國以外所有國家」的完整名單。真正系統性、影響大的是國際標準，不是各國民間網站。

## A. 已核實

${group("verified")}
## B. 待複查

${group("review")}
## C. 已結案

${group("history")}
## D. 先留在清冊外，找到原文再列

- **越南部分用語**：二手資料提到部分越南文件或媒體使用「Đài Loan (Trung Quốc)」，還沒有核到具體網址。
- **市場報告標題**：搜尋結果出現 Euromonitor 一份 2026 年報告標題使用 \`Airlines in Taiwan, China\`。那是付費報告目錄頁，沒看到內文前不要寫成已確認。

## E. 美國部分（詳見 README）

- 美國政府與主流大學的公開網站，沒有找到以自己的語氣把台灣稱為 \`Taiwan, China\` 的頁面。
- 例外是一個要註冊付費的海關規費系統（TW-10），站長的收據印成 \`TAIWAN (PROVINCE OF CHINA)\`，外交部已錄案，列在待複查。
- 美國沒有一部法律禁止民間網站這樣稱呼。第一修正案保護言論，限制只可能適用於聯邦機關的官方用語。

## F. 不要放進這份清冊

| 項目 | 原因 |
|------|------|
| 中國官方媒體的「中國台灣」 | 對方政治立場，不是第三方誤標 |
| Chinese Taipei | 奧運、APEC、WTO 等場合的妥協名稱，問題不同 |
| 只在搜尋摘要出現、沒打開原頁的網站 | 容易是轉述中國立場，不是該網站自己的標註 |
`;

const templates = `# 信件範本

更新日期：${LAST_UPDATED}

${NOTE}

最省事的方法是直接用網站的 [行動頁](${SITE}/act/)：填一次名字，截圖日期、收件人、字數上限都會自動處理，沒填好不能寄。
這裡留文字版備查。〔〕裡的內容要換成你自己的，不要寫成代表中華民國政府。

${letters
  .map((letter) => {
    const { channel } = letter;
    const to =
      channel.type === "email"
        ? `收件信箱：\`${channel.to}\`（${channel.note}）`
        : channel.type === "form" || channel.type === "mofa"
          ? `送出位置：<${channel.url}>`
          : channel.note;
    const body = renderLetter(letter, { name: "", fields: {}, ownShots: false, confirmed: true, today: "〔今天日期〕" }).text;
    const files = letter.bundle
      ? `附件：[${letter.bundle.label}](${SITE}/${letter.bundle.file})`
      : letter.attachments.length > 0
        ? `附件：${letter.attachments.map((shot) => `[${shot.label}](${SITE}/${shot.file})`).join("、")}`
        : "附件：你自己當天的截圖（本站還沒有存證截圖）";
    return `## ${letter.title}

${letter.when}

${to}

${files}

主旨：

\`\`\`
${letter.subject}
\`\`\`

信文：

\`\`\`
${body}
\`\`\`
`;
  })
  .join("\n")}
## 社群貼文（可以直接貼）

\`\`\`
我們一起為台灣發聲。

南非規定旅客入出境前要線上申報，國籍選單裡的台灣，寫的是 Taiwan, China。
菲律賓宿霧太平洋航空的台北旅遊指南，連我們的入國登記表都改寫成 Taiwan (China) Arrival Card。

這些頁面我都打開看過、截了圖。信也備好了，填個名字就能寄。
搜尋「台灣國際名稱守望」。
\`\`\`

不要加上沒有打開看過的航空公司名單，也不要寫成「美國法律禁止這樣稱呼」。民間網站沒有這樣的禁令。
`;

writeFileSync(join(target, "INVENTORY.md"), inventory);
writeFileSync(join(target, "TEMPLATES.md"), templates);
console.log(`已更新 ${target} 的 INVENTORY.md 與 TEMPLATES.md`);
