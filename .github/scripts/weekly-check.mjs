// 每週一自動巡檢：打開已核實的頁面，比對原文還在不在。
// 結果寫進 patrol.json（網站會讀），需要人看的才寫 alert.md。
// ISO 的頁面要先同意瀏覽條款，不由程式代按，改由站長人工核對。
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import { classify, mergeResults, needsAttention } from "./patrol-lib.mjs";

const TARGETS = [
  {
    id: "mastersportal",
    name: "Mastersportal",
    url: "https://www.mastersportal.com/search/master/taiwan",
    marker: /Master.s degrees in Taiwan/i,
    phrase: "Taiwan (China)",
  },
  {
    id: "un-m49",
    name: "聯合國 M49 問答區",
    url: "https://unstats.un.org/unsd/methodology/m49/",
    marker: /Why is Kosovo not shown in the M49/i,
    phrase: "Taiwan Province of China",
    hidden: true, // 問答收合著，要讀整份原始碼
  },
  {
    id: "cebu-pacific",
    name: "宿霧太平洋航空台北旅遊指南",
    url: "https://help.cebupacificair.com/article/taipei-travel-guide-taiwan-taoyuan-international-airport-tpe-187498",
    marker: /Taoyuan International Airport \(TPE\) is/i,
    phrase: "Taiwan (China)",
  },
  {
    id: "south-africa-sars",
    name: "南非旅客申報系統國籍選單",
    url: "https://tools.sars.gov.za/sarsonlinequery/traveller",
    marker: /Tajikistan/,
    phrase: "Taiwan, China",
    // 只展開選單看，不填、不送
    async open(page) {
      const name = "Country of Origin / Nationality";
      const box = page
        .locator(`[aria-label="${name}"] [role="combobox"], [title="${name}"] [role="combobox"]`)
        .or(page.getByRole("combobox", { name }))
        .first();
      await box.waitFor({ timeout: 40000 });
      // 選單先顯示 Loading...，等資料回來才能展開
      for (let i = 0; i < 20 && (await box.getAttribute("aria-disabled")) === "true"; i++) {
        await page.waitForTimeout(1000);
      }
      await box.click({ timeout: 10000 });
      const list = page.getByRole("listbox").first();
      await list.waitFor({ timeout: 10000 });
      return list.innerText();
    },
  },
];

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ locale: "en-US", viewport: { width: 1280, height: 900 } });
const outcomes = {};

for (const target of TARGETS) {
  const page = await context.newPage();
  let text = "";
  let note = "";
  try {
    const response = await page.goto(target.url, { waitUntil: "domcontentloaded", timeout: 45000 });
    if (response && response.status() >= 400) note = `HTTP ${response.status()}`;
    if (target.open) {
      text = await target.open(page);
    } else {
      await page.waitForTimeout(6000);
      text = target.hidden
        ? await page.evaluate(() => document.body.textContent ?? "")
        : await page.locator("body").innerText();
    }
  } catch (error) {
    note = (error instanceof Error ? error.message : String(error)).split("\n")[0].slice(0, 160);
  } finally {
    await page.close();
  }
  outcomes[target.id] = { state: classify({ text, marker: target.marker, phrase: target.phrase }), note };
}
await browser.close();

const checkedOn = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Taipei" }).format(new Date());
const previous = existsSync("previous-patrol.json")
  ? JSON.parse(readFileSync("previous-patrol.json", "utf8"))
  : null;
const current = mergeResults(previous, checkedOn, outcomes);
const alerts = needsAttention(previous, current);

const WORDS = { present: "仍看得到原文", changed: "沒看到原文，要人工確認", unreadable: "讀不到頁面，不算已改正" };
const nameOf = (id) => TARGETS.find((target) => target.id === id);
const report = [
  `# 每週巡檢 ${checkedOn}`,
  "",
  "| 頁面 | 結果 | 備註 |",
  "|---|---|---|",
  ...Object.entries(current.results).map(
    ([id, result]) => `| [${nameOf(id).name}](${nameOf(id).url}) | ${WORDS[result.state]} | ${result.note.replaceAll("|", "\\|")} |`,
  ),
  "",
  "ISO 3166-1 要先同意瀏覽條款，由站長人工核對。",
].join("\n");
console.log(report);

writeFileSync("patrol.json", `${JSON.stringify(current, null, 2)}\n`);
writeFileSync("report.md", report);
if (alerts.length > 0) {
  writeFileSync(
    "alert.md",
    [
      `${checkedOn} 的巡檢有 ${alerts.length} 件要人工看：`,
      "",
      ...alerts.map((alert) => `- **[${nameOf(alert.id).name}](${nameOf(alert.id).url})**：${alert.reason}。`),
      "- 順便核對 [ISO 3166-1](https://www.iso.org/obp/ui/#iso:code:3166:TW)：要先同意瀏覽條款，程式不代按。",
      "",
      "確認真的改回 Taiwan 以後，把 `src/data/cases.ts` 那一筆改成 `history`（拿掉 `verifiedOn`），並把該案從外交部那封信拿掉。`npm run check` 會提醒漏掉的地方。",
    ].join("\n"),
  );
}
