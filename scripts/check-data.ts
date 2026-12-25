// 上線前的資料檢查。AGENTS.md 的規則寫成程式，違反就擋下建置，不靠人記得。
// 執行：npm run check
import { existsSync } from "node:fs";
import { cases, LAST_UPDATED } from "../src/data/cases.ts";
import { letters } from "../src/data/letters.ts";
import { pages } from "../src/data/meta.ts";
import { countChars, dateFromFile, renderLetter, todayInTaipei } from "../src/lib/letter.ts";

const problems: string[] = [];
const must = (ok: unknown, message: string) => {
  if (!ok) problems.push(message);
};
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const today = todayInTaipei();
const unique = (list: string[]) => new Set(list).size === list.length;

must(unique(cases.map((item) => item.id)), "案例 id 重複");
must(unique(cases.map((item) => item.code)), "案例編號重複");
must(DAY.test(LAST_UPDATED) && LAST_UPDATED <= today, `最後更新時間 ${LAST_UPDATED} 不對（今天 ${today}）`);

for (const item of cases) {
  const at = `${item.code} ${item.name}`;
  must(/^TW-\d{2}$/.test(item.code), `${at}：編號格式要是 TW-兩位數`);
  must(/^https:\/\//.test(item.url), `${at}：網址要是 https`);
  must(!/chinese taipei/i.test(item.phrase), `${at}：Chinese Taipei 不放進這份清冊`);
  must(/taiwan|taipei/i.test(item.phrase) && /china/i.test(item.phrase), `${at}：原文要同時有 Taiwan 和 China`);
  must(!/中國台灣/.test(item.name + item.summary), `${at}：不要用「中國台灣」當自己的說法`);
  must(item.en.name && item.en.where && item.en.note, `${at}：缺英文說明`);
  for (const shot of item.screenshots ?? []) {
    must(existsSync(`public/${shot.file}`), `${at}：找不到截圖 public/${shot.file}`);
    must(DAY.test(shot.date) && shot.date <= today, `${at}：截圖日期 ${shot.date} 不對`);
    must(dateFromFile(shot.file) === shot.date, `${at}：截圖檔名日期和 date 不一致（${shot.file}）`);
  }
  if (item.status === "verified") {
    must(item.verifiedOn && DAY.test(item.verifiedOn), `${at}：標「已核實」要有親眼看到的日期 verifiedOn`);
    must(item.screenshots?.length, `${at}：標「已核實」要有存證截圖`);
    must(
      item.screenshots?.some((shot) => shot.date === item.verifiedOn),
      `${at}：要有一張截圖和核實日 ${item.verifiedOn} 同一天`,
    );
    must((item.verifiedOn ?? "") <= LAST_UPDATED, `${at}：核實日比最後更新時間還晚，記得改 LAST_UPDATED`);
  } else {
    must(!item.verifiedOn, `${at}：不是「已核實」就不要填 verifiedOn`);
  }
  if (item.letterAnchor) {
    must(letters.some((letter) => letter.id === item.letterAnchor), `${at}：找不到信件 ${item.letterAnchor}`);
  }
}

must(unique(letters.map((letter) => letter.id)), "信件 id 重複");
must(unique(letters.map((letter) => letter.counterKey)), "信件計數代號重複");

for (const letter of letters) {
  const at = `信件「${letter.title}」`;
  must(!/\d{4}-\d{2}-\d{2}/.test(letter.body), `${at}：內文不要直接寫日期，用 {{date:…}} 或 {{today}}`);
  must(!/[[〔【]/.test(letter.body), `${at}：內文還有沒換掉的括號`);
  must(!/chinese taipei/i.test(letter.body), `${at}：不要混進 Chinese Taipei`);
  must(letter.body.includes("{{name}}"), `${at}：信尾要有 {{name}}`);
  must(letter.attachments.length > 0 || letter.mustSeeYourself, `${at}：沒有存證截圖的信，要請寄信人自己看過`);
  for (const shot of letter.attachments) {
    const owner = cases.find((item) => item.id === shot.caseId);
    must(owner?.status === "verified", `${at}：附件 ${shot.id} 的案例不是「已核實」，不能寄`);
    must(
      owner?.screenshots?.some((item) => item.file === shot.file),
      `${at}：附件 ${shot.file} 不在案例 ${shot.caseId} 的截圖裡`,
    );
  }
  if (letter.bundle) must(existsSync(`public/${letter.bundle.file}`), `${at}：找不到合併附件 ${letter.bundle.file}`);
  if (letter.channel.type === "email") {
    must(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(letter.channel.to), `${at}：收件信箱格式不對`);
  }
  for (const ownShots of [false, true]) {
    const filled = renderLetter(letter, {
      name: "林".repeat(20),
      fields: { phrase: "Taiwan, China", page: "https://example.com/book" },
      ownShots,
      confirmed: true,
      today,
    });
    must(filled.missing.length === 0, `${at}：都填了還是說缺東西：${filled.missing.map((x) => x.message).join("、")}`);
    must(!/\{\{|\}\}|〔/.test(filled.text), `${at}：填完還有代號沒換掉`);
    if (letter.channel.type === "mofa") {
      must(countChars(letter.subject) <= letter.channel.subjectLimit, `${at}：主旨超過 ${letter.channel.subjectLimit} 字`);
      must(countChars(filled.text) <= letter.channel.bodyLimit, `${at}：內容超過 ${letter.channel.bodyLimit} 字`);
    }
  }
}

// 每一筆已核實的案例都要能通報外交部
const mofa = letters.find((letter) => letter.id === "mofa");
for (const item of cases.filter((x) => x.status === "verified")) {
  must(mofa?.attachments.some((shot) => shot.caseId === item.id), `外交部的信漏了 ${item.code} ${item.name}`);
}

must(unique(pages.map((page) => page.path)), "頁面路徑重複");
for (const page of pages) {
  must(existsSync(`public/${page.ogImage}`), `找不到分享圖 public/${page.ogImage}`);
}

if (problems.length > 0) {
  console.error(`資料檢查沒過，共 ${problems.length} 個問題：\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`資料檢查通過：${cases.length} 筆案例、${letters.length} 封信、${pages.length} 頁`);
