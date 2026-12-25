// 把建置好的 dist 放進正式站（pilotroger.com）網站庫裡的 taiwan-name-watch 資料夾。
// 用法：npm run build:subpath && npm run publish:site -- <那個資料夾>
// 舊的程式資料夾會留著：有人的瀏覽器還存著舊頁面，刪了他會整頁打不開。
import { cpSync, existsSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const target = process.argv[2];
if (!target || !/\/site\/taiwan-name-watch\/?$/.test(target) || !existsSync(join(target, "evidence"))) {
  console.error("請給正式站網站庫裡的 …/site/taiwan-name-watch 資料夾");
  process.exit(1);
}
if (!existsSync("dist/act/index.html") || !readFileSync("dist/index.html", "utf8").includes('src="/taiwan-name-watch/')) {
  console.error("dist 不是給 pilotroger.com 用的版本，請先執行 npm run build:subpath");
  process.exit(1);
}
const isCode = (name) => /^a\d+$/.test(name);
for (const name of readdirSync(target)) {
  if (!isCode(name)) rmSync(join(target, name), { recursive: true, force: true });
}
cpSync("dist", target, { recursive: true, filter: (from) => !from.endsWith("404.html") });
console.log(`已放進 ${target}，保留舊程式資料夾：${readdirSync(target).filter(isCode).join("、")}`);
