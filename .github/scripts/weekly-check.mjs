import { chromium } from "playwright";
import { writeFileSync } from "node:fs";

const CHECKS = [
  {
    id: "mastersportal",
    name: "Mastersportal (International Visitor View)",
    url: "https://www.mastersportal.com/search/master/taiwan",
    expectedPhrase: "Taiwan (China)",
    async check(page) {
      await page.goto(this.url, { waitUntil: "domcontentloaded", timeout: 45000 });
      await page.waitForTimeout(4000);
      const text = await page.locator("body").innerText();
      return {
        stillPresent: text.includes("Taiwan (China)"),
        snippet: text
          .split("\n")
          .find((line) => line.includes("Master's degrees in Taiwan"))
          ?.trim() ?? "(heading not found)",
      };
    },
  },
  {
    id: "iso-3166",
    name: "ISO 3166-1 OBP (TW)",
    url: "https://www.iso.org/obp/ui/#iso:code:3166:TW",
    expectedPhrase: "TAIWAN, PROVINCE OF CHINA",
    async check(page) {
      await page.goto(this.url, { waitUntil: "domcontentloaded", timeout: 45000 });
      await page.waitForTimeout(6000);
      // Accept anonymous browsing prompt if shown
      const buttons = page.locator("button, [role='button'], .v-button");
      const count = await buttons.count();
      for (let i = 0; i < count; i++) {
        const label = (await buttons.nth(i).innerText().catch(() => "")).trim();
        if (/accept|continue|agree|ok/i.test(label)) {
          await buttons.nth(i).click().catch(() => {});
          await page.waitForTimeout(4000);
          break;
        }
      }
      const text = await page.locator("body").innerText();
      const upper = text.toUpperCase();
      return {
        stillPresent: upper.includes("TAIWAN, PROVINCE OF CHINA"),
        snippet: upper.includes("TAIWAN, PROVINCE OF CHINA")
          ? "Found TAIWAN, PROVINCE OF CHINA"
          : "Phrase not detected in rendered page (manual verification needed)",
      };
    },
  },
];

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  locale: "en-US",
  userAgent:
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
});

const results = [];
let hasChangeOrWarning = false;

for (const item of CHECKS) {
  const page = await context.newPage();
  try {
    const outcome = await item.check(page);
    if (!outcome.stillPresent) {
      hasChangeOrWarning = true;
    }
    results.push({
      id: item.id,
      name: item.name,
      url: item.url,
      expectedPhrase: item.expectedPhrase,
      stillPresent: outcome.stillPresent,
      snippet: outcome.snippet,
      error: null,
    });
  } catch (err) {
    hasChangeOrWarning = true;
    results.push({
      id: item.id,
      name: item.name,
      url: item.url,
      expectedPhrase: item.expectedPhrase,
      stillPresent: null,
      snippet: null,
      error: err instanceof Error ? err.message : String(err),
    });
  } finally {
    await page.close();
  }
}

await browser.close();

const checkedDate = new Date().toISOString().slice(0, 10);
const lines = [
  `# 台灣國際名稱守望每週自動巡檢報告 (${checkedDate})`,
  "",
  "| 案例 | 預期偵測字樣 | 巡檢結果 | 頁面摘要 / 備註 |",
  "|------|--------------|----------|-----------------|",
  ...results.map((r) => {
    const status =
      r.error !== null
        ? "⚠️ 連線或載入異常（請人工檢查）"
        : r.stillPresent
          ? "仍存在未改"
          : "🎉 未偵測到舊字樣（可能已改正，請人工複查並轉入已結案摺疊！）";
    const note = r.error ?? r.snippet ?? "";
    return `| [${r.name}](${r.url}) | \`${r.expectedPhrase}\` | ${status} | ${note.replaceAll("|", "\\|")} |`;
  }),
  "",
  "若人工打開原頁確認已改回 `Taiwan`，請將 `src/data/cases.ts` 內該筆狀態改為 `history`，系統即會自動將其收合為單行歷史紀錄。",
];

const report = lines.join("\n");
console.log(report);
writeFileSync("weekly-check-report.md", report, "utf8");
writeFileSync(
  "weekly-check-meta.json",
  JSON.stringify({ checkedDate, hasChangeOrWarning }, null, 2),
  "utf8",
);
