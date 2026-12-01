export type Status = "verified" | "review" | "history";
export type Kind = "standard" | "site" | "organization" | "airline" | "incident";

export type CaseScreenshot = {
  file: string;
  downloadName: string;
  date: string;
  caption: string;
};

export type WatchCase = {
  id: string;
  code: string;
  name: string;
  publisher: string;
  kind: Kind;
  status: Status;
  phrase: string;
  where: string;
  url: string;
  checked: string;
  summary: string;
  canDo: string;
  doNot: string;
  screenshot?: CaseScreenshot;
  letterAnchor?: string;
  directRecipientLabel?: string;
};

export const SNAPSHOT = "2026-12-01";

export const KIND_LABEL: Record<Kind, string> = {
  standard: "標準",
  site: "網站",
  organization: "組織",
  airline: "航空",
  incident: "事件",
};

export const STATUS_LABEL: Record<Status, string> = {
  verified: "已核實",
  review: "待複查",
  history: "已結案",
};

export const cases: WatchCase[] = [
  {
    id: "iso-3166",
    code: "TW-01",
    name: "ISO 3166-1",
    publisher: "國際標準化組織（瑞士）",
    kind: "standard",
    status: "verified",
    phrase: "TAIWAN, PROVINCE OF CHINA / Taiwan (Province of China)",
    where: "公開瀏覽平台對代碼 TW 的大寫短名與小寫短名。Alpha-3 代碼 TWN，數字碼 158，獨立欄標示 No。",
    url: "https://www.iso.org/obp/ui/#iso:code:3166:TW",
    checked: "2026-12-01",
    summary:
      "這是目前影響最大的一筆。軟體、資料庫、地圖與下拉選單常直接套用 ISO 國名。ISO 歷史 FAQ 說明名稱來自聯合國來源，並表示以此保持政治中立。同一套標準裡，台灣也出現在中國的一級行政區目錄，代碼曾為 CN-71，2017 年改為 CN-TW（Taiwan Sheng）。",
    canDo: "截下短名、代碼與獨立欄，連同本頁說明送給外交部，請其透過友邦與 ISO 3166 維護機構持續推動。",
    doNot: "不要期待一封民眾信就能改掉國際標準。這不是某個網站打錯字。",
    screenshot: {
      file: "evidence/iso-3166-tw-2026-12-01.png",
      downloadName: "iso-3166-tw-2026-12-01.png",
      date: "2026-12-01",
      caption: "ISO 3166 OBP 代碼 TW 實測截圖（Short name: TAIWAN, PROVINCE OF CHINA；Independent: No）",
    },
    letterAnchor: "mofa",
  },
  {
    id: "mastersportal",
    code: "TW-02",
    name: "Mastersportal",
    publisher: "Studyportals（荷蘭）",
    kind: "site",
    status: "verified",
    phrase: "Taiwan (China)",
    where:
      "非台灣訪客視角下的碩士搜尋頁標題（240 Master's degrees in Taiwan (China)）、麵包屑、簡介、Location 篩選欄，以及城市欄（例如 Taichung, Taiwan (China)；Tainan, Taiwan (China)）。",
    url: "https://www.mastersportal.com/search/master/taiwan",
    checked: "2026-12-01",
    summary:
      "2026-12-01 複查確認仍依訪客國籍分流顯示：台灣連線預設套用 Personalised for students from Taiwan 時顯示為 Taiwan；但切換為非台灣國籍（如 Netherlands）後，標題即變為 240 Master's degrees in Taiwan (China)，真正查詢來台留學的國際學生看到的仍是 Taiwan (China)。它是民間網站，不是荷蘭政府。",
    canDo:
      "在台灣開啟時，先將頁面上的 Personalised for students from 切為外國國籍（如 Netherlands），確認看到 Taiwan (China) 後（或下載本站當日存證截圖），一邊寄英文信給 Studyportals，一邊通報台灣外交部。",
    doNot: "不要在還沒切到外國視角確認頁面時就發文。不要把這筆寫成荷蘭政府的官方立場或寄給荷蘭政府。",
    screenshot: {
      file: "evidence/mastersportal-2026-12-01.png",
      downloadName: "mastersportal-taiwan-china-2026-12-01.png",
      date: "2026-12-01",
      caption:
        "Mastersportal 切換為荷蘭訪客視角實測截圖（標題顯示 240 Master's degrees in Taiwan (China)，城市顯示 Taichung / Tainan, Taiwan (China)）",
    },
    letterAnchor: "mastersportal",
    directRecipientLabel: "寄信給 Mastersportal",
  },
  {
    id: "un-m49",
    code: "TW-03",
    name: "聯合國統計用地區代碼 M49",
    publisher: "聯合國統計司",
    kind: "organization",
    status: "review",
    phrase: "Taiwan Province of China",
    where: "代碼 158 的統計用名稱。ISO 公開說自己的國名來自這裡與聯合國國名公報。",
    url: "https://unstats.un.org/unsd/methodology/m49/",
    checked: "尚未逐列核對線上表",
    summary:
      "文獻與 ISO 的說明都指向這個名稱。它用於統計，不是聯合國會籍。送出前應自己打開對照表，確認代碼 158 當下的寫法，再和 ISO 放在同一封說明裡。",
    canDo: "打開對照表，找到 158，截圖。若仍是該名稱，併入給外交部的 ISO 說明。",
    doNot: "不要把它拆成另一個「網站打錯字」。它和 ISO 是同一條線。",
  },
  {
    id: "airlines-2018",
    code: "TW-04",
    name: "外國航空公司訂票頁",
    publisher: "多家航空公司；壓力來自中國民航局",
    kind: "airline",
    status: "review",
    phrase: "Taiwan, China 或 Taiwan, Province of China",
    where: "2018 年訂票網站的國家欄。美國三大航空公司後來多半改成只標城市。",
    url: "https://www.taipeitimes.com/News/front/archives/2020/05/11/2003736184",
    checked: "2020 年外交部回覆；2026 年未逐家複查",
    summary:
      "2018 年 4 月，中國民航局要求外航把台灣標成中國的一部分。2020 年 5 月，外交部答覆立委：22 家已改正，仍有 39 家使用類似用語，但未公開名單，以免這些公司再受壓。",
    canDo: "自己打開要查的航空公司訂票頁，看到原文才寄信、才公開。每家各算一筆。",
    doNot: "不要把 2018 年的名單當成 2026 年的名單。",
  },
  {
    id: "cebu-pacific",
    code: "TW-05",
    name: "Cebu Pacific",
    publisher: "宿霧太平洋航空（菲律賓）",
    kind: "airline",
    status: "review",
    phrase: "Taiwan (China)",
    where: "維基百科「Taiwan, China」條目記載該公司曾在網站改用此標註。",
    url: "https://en.wikipedia.org/wiki/Taiwan,_China",
    checked: "二手記載，訂票頁尚未核對",
    summary:
      "這是二手來源，不是訂票頁截圖。在打開宿霧太平洋的訂票或目的地頁、看到原文之前，不能當成已核實。",
    canDo: "搜尋其官網目的地選單。看到原文就截圖，再用「行動」頁的航空公司短信。",
    doNot: "不要只憑百科寄抗議信。",
  },
  {
    id: "who-2011",
    code: "TW-06",
    name: "世界衛生組織內部備忘錄",
    publisher: "WHO 秘書處",
    kind: "incident",
    status: "history",
    phrase: "Taiwan Province of China",
    where: "2010 年 9 月 14 日內部備忘錄，2011 年 5 月見報。",
    url: "https://www.taipeitimes.com/News/front/archives/2011/05/10/2003502850/1",
    checked: "歷史文件，不是 2026 年網頁",
    summary:
      "備忘錄要求各單位使用「Taiwan Province of China」，並稱這是與北京安排下的用語。台灣 2009 至 2016 年曾以 Chinese Taipei 獲邀列席世衛大會，2017 年起邀請中斷。Chinese Taipei 與 Taiwan, China 不是同一件事。",
    canDo: "當作背景，說明聯合國系統內部用語從哪裡來。若要反映現行文件，先找到今年的原文。",
    doNot: "不要寫成 WHO 網站今天仍在首頁這樣標。",
  },
  {
    id: "jhu-2020",
    code: "TW-07",
    name: "約翰斯霍普金斯疫情儀表板",
    publisher: "Johns Hopkins CSSE（美國）",
    kind: "incident",
    status: "history",
    phrase: "Taipei and environs, China",
    where: "2020 年 3 月 COVID-19 儀表板，短暫使用後改正。",
    url: "https://www.reuters.com/article/world/top-us-college-backs-down-on-taiwan-naming-on-virus-map-after-protest-idUSKBN20Z04J/",
    checked: "已結案（已改回 Taiwan）",
    summary:
      "儀表板一度把台灣放在類似「Taipei and environs, China」的欄位。外交部抗議後，校方改回 Taiwan，並表示依美國國務院用法。這是已改正的美國案例，不是現行頁面。",
    canDo: "用來說明：被指出來之後，民間機構可以改。",
    doNot: "不要列進「美國現在仍這樣稱呼」的清單。",
  },
];

export function getCase(id: string) {
  return cases.find((item) => item.id === id);
}

export function countStatus(status: Status) {
  return cases.filter((item) => item.status === status).length;
}
