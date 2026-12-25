export type Status = "verified" | "review" | "history";
export type Kind = "standard" | "government" | "site" | "organization" | "airline" | "incident";

export type CaseScreenshot = {
  file: string;
  downloadName: string;
  /** 真正截圖的那一天。信件裡的日期直接取這個，不會變成寄信當天。 */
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
  /** 頁面上的原文，一字不改 */
  phrase: string;
  where: string;
  url: string;
  /** 打開頁面親眼看到原文的日期。沒有就不能標「已核實」（scripts/check-data.ts 會擋）。 */
  verifiedOn?: string;
  checked: string;
  summary: string;
  canDo: string;
  doNot: string;
  screenshots?: CaseScreenshot[];
  letterAnchor?: string;
  directRecipientLabel?: string;
  /** 英文頁用 */
  en: {
    name: string;
    publisher: string;
    where: string;
    note: string;
  };
};

/** 清冊內容最後一次修改的日期（頁首「最後更新時間」）。自動巡檢日期另外由 usePatrol 讀取。 */
export const LAST_UPDATED = "2026-12-25";

export const KIND_LABEL: Record<Kind, string> = {
  standard: "標準",
  government: "政府系統",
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
    verifiedOn: "2026-12-01",
    checked: "2026-12-01（要先同意 ISO 的瀏覽條款才看得到，由站長人工核對，不列入自動巡檢）",
    summary:
      "這是目前影響最大的一筆。軟體、資料庫、地圖與下拉選單常直接套用 ISO 國名。ISO 歷史 FAQ 說明名稱來自聯合國來源，並表示以此保持政治中立。同一套標準裡，台灣也出現在中國的一級行政區目錄，代碼曾為 CN-71，2017 年改為 CN-TW（Taiwan Sheng）。",
    canDo: "截下短名、代碼與獨立欄，連同本頁說明送給外交部，請其透過友邦與 ISO 3166 維護機構持續推動。",
    doNot: "不要期待一封民眾信就能改掉國際標準。這不是某個網站打錯字。",
    screenshots: [
      {
        file: "evidence/iso-3166-tw-2026-12-01.png",
        downloadName: "iso-3166-tw-2026-12-01.png",
        date: "2026-12-01",
        caption: "ISO 3166 公開瀏覽平台代碼 TW：Short name 寫 TAIWAN, PROVINCE OF CHINA，Independent 標 No",
      },
    ],
    letterAnchor: "mofa",
    en: {
      name: "ISO 3166-1",
      publisher: "International Organization for Standardization (Switzerland)",
      where: "Online Browsing Platform, entry for code TW: short name, with Independent marked “No”.",
      note: "Software, databases, maps and country menus copy this list, so the wording spreads far beyond ISO. ISO says it takes country names from United Nations sources.",
    },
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
      "外國訪客看到的碩士搜尋頁：標題（Master's degrees in Taiwan (China)）、麵包屑、簡介、Location 篩選欄與城市欄（例如 Taichung, Taiwan (China)）。",
    url: "https://www.mastersportal.com/search/master/taiwan",
    verifiedOn: "2026-12-25",
    checked: "2026-12-25（同一天分別從美國與台灣打開比對）",
    summary:
      "同一個網址，從台灣打開寫 Taiwan，從美國打開寫 Taiwan (China)；12 月 1 日切換成荷蘭訪客，看到的也是 Taiwan (China)。想來台灣留學的國際學生看到的是後者，台灣人自己打開反而看不出來。它是民間網站，不是荷蘭政府。",
    canDo:
      "在台灣打開時，先把頁面上的 Personalised for students from 切成外國國籍（例如 Netherlands），就會看到 Taiwan (China)。可以自己截圖，也可以用本站的存證截圖。一邊寄英文信給 Studyportals，一邊通報台灣外交部。",
    doNot: "不要在還沒切到外國視角確認頁面時就發文。不要把這筆寫成荷蘭政府的官方立場或寄給荷蘭政府。",
    screenshots: [
      {
        file: "evidence/mastersportal-us-2026-12-25.png",
        downloadName: "mastersportal-us-2026-12-25.png",
        date: "2026-12-25",
        caption: "從美國打開：標題寫 Master's degrees in Taiwan (China)，城市欄寫 Taichung, Taiwan (China)",
      },
      {
        file: "evidence/mastersportal-tw-2026-12-25.png",
        downloadName: "mastersportal-tw-2026-12-25.png",
        date: "2026-12-25",
        caption: "同一天從台灣打開同一頁：標題與城市欄只寫 Taiwan",
      },
      {
        file: "evidence/mastersportal-2026-12-01.png",
        downloadName: "mastersportal-taiwan-china-2026-12-01.png",
        date: "2026-12-01",
        caption: "12 月 1 日切換為荷蘭訪客：標題寫 Master's degrees in Taiwan (China)",
      },
    ],
    letterAnchor: "mastersportal",
    directRecipientLabel: "寄信給 Mastersportal",
    en: {
      name: "Mastersportal",
      publisher: "Studyportals (Netherlands)",
      where: "Master's search page for Taiwan: page title, breadcrumb, location filter and city lines.",
      note: "The wording depends on where the visitor is. On 25 December 2026 the same address read “Taiwan (China)” from the United States and “Taiwan” from Taiwan.",
    },
  },
  {
    id: "un-m49",
    code: "TW-03",
    name: "聯合國統計司 M49 代碼說明",
    publisher: "聯合國統計司",
    kind: "organization",
    status: "verified",
    phrase: "Taiwan Province of China",
    where:
      "M49 代碼頁的 Questions & Answers 分頁，題目是 Why is Taiwan Province of China not shown in the M49?。同一頁的國家與地區代碼表裡，沒有台灣這一列。",
    url: "https://unstats.un.org/unsd/methodology/m49/",
    verifiedOn: "2026-12-25",
    checked: "2026-12-25（代碼表與問答區都逐列看過）",
    summary:
      "頁面的說法是：依 1971 年聯合國大會第 2758 號決議，M49 把台灣視為中國（代碼 156）的一部分，純統計用途可以用代碼 158。ISO 說自己的國名來自聯合國，所以這裡是 TW-01 的源頭。第 2758 號決議處理的是中國在聯合國的代表權，決議文沒有提到台灣。",
    canDo: "和 TW-01 併成同一件事通報外交部：附上問答區截圖，說明 ISO 與下游軟體的寫法從這裡來。",
    doNot: "不要說聯合國的代碼表列了 Taiwan Province of China，表上沒有這一列，寫法出現在問答區。",
    screenshots: [
      {
        file: "evidence/un-m49-2026-12-25.png",
        downloadName: "un-m49-2026-12-25.png",
        date: "2026-12-25",
        caption: "聯合國統計司 M49 問答區：稱 Taiwan Province of China，並說明視為中國（代碼 156）的一部分",
      },
    ],
    letterAnchor: "mofa",
    en: {
      name: "UN M49 code page",
      publisher: "United Nations Statistics Division",
      where: "“Questions & Answers” tab. The code table itself has no row for Taiwan.",
      note: "The page says M49 treats Taiwan as part of China (code 156), citing General Assembly resolution 2758, and allows code 158 for statistical use. The resolution's text does not mention Taiwan.",
    },
  },
  {
    id: "cebu-pacific",
    code: "TW-05",
    name: "宿霧太平洋航空 Cebu Pacific",
    publisher: "宿霧太平洋航空（菲律賓）",
    kind: "airline",
    status: "verified",
    phrase: "Taiwan (China)",
    where:
      "官方客服中心的台北旅遊指南（Taipei Travel Guide）：簡介、機場說明與入境須知都寫 Taiwan (China)，連台灣的入國登記表 Taiwan Arrival Card 也寫成 Taiwan (China) Arrival Card。",
    url: "https://help.cebupacificair.com/article/taipei-travel-guide-taiwan-taoyuan-international-airport-tpe-187498",
    verifiedOn: "2026-12-25",
    checked: "2026-12-25（先前只有維基百科的二手記載，這天打開官方頁面核實）",
    summary:
      "頁面自述每天往返馬尼拉與台北兩班。同一個客服中心裡，聯絡頁和國際旅遊指南都把 Taiwan 單獨列出，和 China 分開，只有台北旅遊指南寫成 Taiwan (China)；同一頁的出境說明又寫 Chinese Taipei。既然自己前後不一致，正好請它統一成 Taiwan。",
    canDo:
      "用「行動」頁的英文信，從官方聯絡頁的客服聊天或意見表單送出，也可以打它的台灣專線 02-2656-3576（平日 8:00 到 17:00）。再附截圖通報外交部。",
    doNot: "不要寄給菲律賓政府，這是民間公司的頁面。也不要說成它全站都這樣寫，聯絡頁就只寫 Taiwan。",
    screenshots: [
      {
        file: "evidence/cebu-pacific-1-2026-12-25.png",
        downloadName: "cebu-pacific-1-2026-12-25.png",
        date: "2026-12-25",
        caption: "台北旅遊指南的簡介與機場說明：Taiwan (China)'s largest and busiest airport",
      },
      {
        file: "evidence/cebu-pacific-2-2026-12-25.png",
        downloadName: "cebu-pacific-2-2026-12-25.png",
        date: "2026-12-25",
        caption: "同一頁的入境須知：連入國登記表也寫成 Taiwan (China) Arrival Card",
      },
    ],
    letterAnchor: "cebu-pacific",
    directRecipientLabel: "反映給宿霧太平洋",
    en: {
      name: "Cebu Pacific",
      publisher: "Cebu Pacific Air (Philippines)",
      where: "Help Center, Taipei Travel Guide: introduction, airport description and entry requirements.",
      note: "The guide even renames Taiwan's official entry form, the Taiwan Arrival Card, as “Taiwan (China) Arrival Card”. The airline's own contact page and international travel guide list “Taiwan”.",
    },
  },
  {
    id: "south-africa-sars",
    code: "TW-09",
    name: "南非旅客申報系統",
    publisher: "南非國稅局 SARS（南非政府）",
    kind: "government",
    status: "verified",
    phrase: "Taiwan, China",
    where:
      "線上旅客申報表單的國籍欄（Country of Origin / Nationality）與證件國別欄（Travel Document Country）。兩個選單都沒有單獨的 Taiwan。",
    url: "https://tools.sars.gov.za/sarsonlinequery/traveller",
    verifiedOn: "2026-12-25",
    checked: "2026-12-25（只展開選單查看，沒有送出資料）",
    summary:
      "南非從 2026 年 7 月 1 日起，規定旅客入出境前要先線上申報，台灣旅客填表時就會碰到這個選單。中央社 2026 年 12 月 8 日報導，外交部已向南非表達抗議；12 月 25 日打開表單，寫法仍然沒改。這是外國政府的官方系統，不是民間網站。",
    canDo: "寄英文信給申報系統的官方窗口 travellerescalations@sars.gov.za，再附截圖告訴外交部目前還沒改。",
    doNot: "不要因為選單寫法就漏填申報，那是入境規定。也不要說成南非人的態度，這裡記的只是系統選單。",
    screenshots: [
      {
        file: "evidence/south-africa-sars-2026-12-25.png",
        downloadName: "south-africa-sars-2026-12-25.png",
        date: "2026-12-25",
        caption: "南非旅客申報系統國籍選單：Syrian Arab Republic 與 Tajikistan 之間列的是 Taiwan, China",
      },
    ],
    letterAnchor: "sars",
    directRecipientLabel: "寄信給南非申報系統",
    en: {
      name: "South African Traveller Management System",
      publisher: "South African Revenue Service, SARS (government of South Africa)",
      where: "Online traveller declaration: “Country of Origin / Nationality” and “Travel Document Country” menus.",
      note: "The declaration has been mandatory since 1 July 2026. Neither menu has a separate “Taiwan” option.",
    },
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
    checked: "2020 年外交部回覆；除宿霧太平洋（TW-05）外，2026 年未逐家複查",
    summary:
      "2018 年 4 月，中國民航局要求外航把台灣標成中國的一部分。2020 年 5 月，外交部答覆立委：22 家已改正，仍有 39 家使用類似用語，但未公開名單，以免這些公司再受壓。",
    canDo: "自己打開要查的航空公司訂票頁，看到原文才寄信、才公開。每家各算一筆。",
    doNot: "不要把 2018 年的名單當成 2026 年的名單。",
    letterAnchor: "airline",
    en: {
      name: "Foreign airlines' booking pages",
      publisher: "Various airlines",
      where: "Country fields on booking sites, 2018.",
      note: "In May 2020 Taiwan's foreign ministry said 22 airlines had corrected the label and 39 had not. We have not rechecked each airline.",
    },
  },
  {
    id: "amazon-developer",
    code: "TW-08",
    name: "Amazon Developer 註冊頁",
    publisher: "Amazon.com（美國）",
    kind: "site",
    status: "review",
    phrase: "Taiwan, Province of China",
    where: "Amazon 開發者帳號（含 Ring 開發者主控台）註冊表單的國家（Country）下拉選單。需登入 Amazon 帳號後才看得到。",
    url: "https://developer.amazon.com/settings/console/registration",
    checked: "2026-12-06 站長登入後目視回報，存證截圖待補",
    summary:
      "站長於 2026-12-06 註冊 Ring 開發者帳號時，在國家下拉選單看到台灣被列為 Taiwan, Province of China。寫法與 TW-01（ISO 3166）相同，研判是直接套用 ISO 國名清單。頁面需登入、外人無法直接點開核對，補上當日截圖前先列待複查。",
    canDo:
      "已有 Amazon 帳號者，登入後打開註冊頁、展開國家選單，看到原文就截圖，再用「行動」頁的 Amazon 信件範本，從開發者後台的 Contact Us 開案件反映。",
    doNot: "不要寄給美國政府，這是民間企業的表單用字。也不要說成 Amazon 購物網站全站都這樣寫。",
    letterAnchor: "amazon",
    directRecipientLabel: "回報 Amazon",
    en: {
      name: "Amazon Developer registration form",
      publisher: "Amazon.com (United States)",
      where: "Country menu on the developer registration form, visible only after signing in.",
      note: "Seen by the site owner on 6 December 2026. No screenshot yet, so it is not listed as confirmed.",
    },
  },
  {
    id: "us-cbp-dtops",
    code: "TW-10",
    name: "美國海關規費系統 DTOPS",
    publisher: "美國海關及邊境保護局 CBP",
    kind: "government",
    status: "review",
    phrase: "TAIWAN (PROVINCE OF CHINA)",
    where: "繳交私人飛機年度規費後，收據上郵寄地址的國家欄。要註冊並付費後才看得到。",
    url: "https://dtops.cbp.dhs.gov/",
    checked: "站長繳費收據所見，遮蔽個資的截圖待補；外交部 2026-07-23 函復已錄案",
    summary:
      "站長繳交私人飛機規費時，收據把台灣地址印成 TAIWAN (PROVINCE OF CHINA)，隨後通報外交部。外交部 2026 年 7 月 23 日以北美政字第 1150803522 號函回覆，已請駐外館處向美方反映。寫法與 TW-01（ISO 3166）相同，研判是直接套用 ISO 國名清單。",
    canDo: "最近用過這個系統的人，可以看看自己的收據；仍是這個寫法的話，遮住個資後截圖回報。",
    doNot: "不要說成美國政府的立場，美國國務院與移民局的官方用法都是 Taiwan。也不要公開收據上的個人資料。",
    en: {
      name: "DTOPS user-fee system",
      publisher: "U.S. Customs and Border Protection",
      where: "Country line of the mailing address on a private-aircraft user-fee receipt.",
      note: "Reported by the site owner to Taiwan's foreign ministry, which replied on 23 July 2026 that it had raised the matter. A redacted receipt is still to be added.",
    },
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
    en: {
      name: "WHO internal memo",
      publisher: "World Health Organization secretariat",
      where: "Internal memo dated 14 September 2010, reported in May 2011.",
      note: "Historical document, kept for background.",
    },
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
    en: {
      name: "Johns Hopkins COVID-19 dashboard",
      publisher: "Johns Hopkins CSSE (United States)",
      where: "COVID-19 dashboard, March 2020.",
      note: "Corrected to “Taiwan” after it was pointed out. Closed.",
    },
  },
];

export function getCase(id: string) {
  return cases.find((item) => item.id === id);
}

export function countStatus(status: Status) {
  return cases.filter((item) => item.status === status).length;
}
