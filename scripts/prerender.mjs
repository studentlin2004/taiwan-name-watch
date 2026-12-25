// 建置最後一步：把每一頁寫成 dist/<路徑>/index.html，附各頁自己的標題、描述、分享圖。
// 用法：npm run build:subpath（會自動接著跑）
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const BASE = process.env.GITHUB_PAGES === "true" ? "/taiwan-name-watch/" : "/";
const { render, pages, SITE_URL } = await import(pathToFileURL(join(process.cwd(), ".ssr/prerender.js")).href);
const template = readFileSync("dist/index.html", "utf8");

const esc = (text) =>
  text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function head(page) {
  const url = `${SITE_URL}${page.path}/`;
  const image = `${SITE_URL}/${page.ogImage}`;
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${page.lang === "en" ? "Pilot Roger Lin" : "飛行員林睿哲"}" />`,
    `<meta property="og:locale" content="${page.lang === "en" ? "en_US" : "zh_TW"}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(page.title.replace(" — Taiwan Name Watch", ""))}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (page.path === "" || page.path === "/en") {
    tags.push(
      `<link rel="alternate" hreflang="zh-Hant" href="${SITE_URL}/" />`,
      `<link rel="alternate" hreflang="en" href="${SITE_URL}/en/" />`,
      `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
    );
  }
  return tags.join("\n    ");
}

for (const page of pages) {
  const body = (await render(page.path, BASE))
    // 程式載好以前按鈕按了不會有反應，先停用
    .replaceAll("<button ", "<button disabled ")
    .replaceAll("<input ", "<input disabled ");
  if (body.length < 500) throw new Error(`${page.path || "/"} 畫出來是空的`);
  const html = template
    .replace(/<!--meta-start-->[\s\S]*<!--meta-end-->/, () => head(page))
    .replace('<html lang="zh-Hant">', `<html lang="${page.lang}">`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  const file = join("dist", page.path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

cpSync("dist/index.html", "dist/404.html");
rmSync(".ssr", { recursive: true, force: true });
console.log(`寫好 ${pages.length} 頁`);
