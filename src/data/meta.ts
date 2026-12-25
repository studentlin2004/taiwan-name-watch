import { cases } from "./cases.ts";

export const SITE_URL = "https://pilotroger.com/taiwan-name-watch";

export type PageMeta = {
  /** 站內路徑，結尾不加斜線；首頁是 "" */
  path: string;
  title: string;
  description: string;
  lang: "zh-Hant" | "en";
  ogImage: string;
};

const SUFFIX = "台灣國際名稱守望 — Taiwan Name Watch";

export const pages: PageMeta[] = [
  {
    path: "",
    title: "我們一起為台灣發聲｜台灣國際名稱守望 — Taiwan Name Watch",
    description:
      "台灣國際名稱守望（Taiwan Name Watch）：整理國際文件與網站把台灣標成中國一部分的公開紀錄。已核實的每一筆都附原始連結與當日截圖，並備好信件，三個步驟就能寄出更正請求。",
    lang: "zh-Hant",
    ogImage: "og.png",
  },
  {
    path: "/act",
    title: `行動｜寫信要求更正｜${SUFFIX}`,
    description: "附原始連結與存證截圖的更正信：直接寄給標錯的機構，同時通報我國外交部。不代表政府，不寄未核對的名單。",
    lang: "zh-Hant",
    ogImage: "og.png",
  },
  {
    path: "/ledger",
    title: `清冊｜逐筆誤標紀錄｜${SUFFIX}`,
    description:
      "逐筆列出國際文件與網站把台灣誤標為中國一部分的公開紀錄，附出處與核對狀態（已核實、待複查、已結案），已核實的附存證截圖。",
    lang: "zh-Hant",
    ogImage: "og.png",
  },
  {
    path: "/method",
    title: `方法｜收錄範圍與原則｜${SUFFIX}`,
    description: "只收公開、可核對、把台灣標成中國一部分的名稱；記機構，不打整國。民間網站採寄信給機構加通報外交部雙軌處理。",
    lang: "zh-Hant",
    ogImage: "og.png",
  },
  {
    path: "/en",
    title: "Taiwan Name Watch — pages that label Taiwan as part of China",
    description:
      "A public record of international documents and websites that label Taiwan as part of China. Every confirmed entry has the exact wording, the source link, the date it was seen and a screenshot.",
    lang: "en",
    ogImage: "og-en.png",
  },
  ...cases.map((item): PageMeta => ({
    path: `/cases/${item.id}`,
    title: `${item.code} ${item.name}｜${SUFFIX}`,
    description: `${item.name}${item.status === "history" ? "曾" : ""}把台灣標成「${item.phrase}」。${item.where}`,
    lang: "zh-Hant",
    ogImage: "og.png",
  })),
];

/** 網址路徑（已去掉 /taiwan-name-watch 前綴）→ 該頁標題等 */
export function metaFor(path: string): PageMeta | undefined {
  const clean = path.replace(/\/+$/, "");
  return pages.find((page) => page.path === clean);
}
