/**
 * 信件範本。內文只能用這些代號，畫面上會自動換成實際內容：
 *   {{name}}            寄信人的名字
 *   {{date:附件代號}}   那張截圖真正拍攝的日期（改用自己的截圖時，換成今天）
 *   {{view}}            截圖是怎麼看到的（見 view）
 *   {{today}}           今天；只給「一定要自己親眼看到」的信用
 *   其他代號            對應 fields 裡的欄位
 * 不要在內文直接寫日期。scripts/check-data.ts 會擋。
 */
export type LetterSource = {
  label: string;
  url: string;
  note?: string;
};

export type LetterAttachment = {
  /** 對應 {{date:id}} */
  id: string;
  /** 這張圖屬於哪一筆案例；日期必須和案例一致 */
  caseId: string;
  label: string;
  file: string;
};

export type LetterField = {
  id: string;
  label: string;
  placeholder: string;
  hint: string;
  kind: "phrase" | "url";
};

export type LetterChannel =
  | { type: "email"; to: string; note: string }
  | { type: "form"; url: string; button: string; note: string }
  | {
      type: "mofa";
      url: string;
      subjectLimit: number;
      bodyLimit: number;
      requiredNote: string;
      attachmentNote: string;
    }
  | { type: "copy"; note: string };

export type Letter = {
  id: string;
  counterKey: string;
  shortLabel: string;
  title: string;
  when: string;
  policyNote?: string;
  channel: LetterChannel;
  sources: LetterSource[];
  attachments: LetterAttachment[];
  /** 多張截圖合成一個檔，附一個就好 */
  bundle?: { label: string; file: string };
  fields?: LetterField[];
  view?: { site: string; own: string };
  /** 本站沒有存證截圖，寄信的人一定要自己看過 */
  mustSeeYourself?: string;
  subject: string;
  body: string;
};

export const letters: Letter[] = [
  {
    id: "mofa",
    counterKey: "act-mofa",
    shortLabel: "通報台灣外交部",
    title: "通報台灣外交部",
    when: "一封信說明五筆已核實的案例，附一個檔就好。外交部信箱會先寄驗證碼到你的電子信箱，驗證後要在 30 分鐘內填完送出，所以先下載附件、填好名字再打開。",
    channel: {
      type: "mofa",
      url: "https://eyes.mofa.gov.tw/Default.aspx",
      subjectLimit: 100,
      bodyLimit: 1000,
      requiredNote:
        "表單必填：電子信箱（會先收驗證碼）、姓名、性別、連絡電話（最多 22 字，例如 +886-2-12345678）、是否需回復、驗證碼。",
      attachmentNote: "附件可用 .pdf、.png、.jpg、.doc 等格式，最多 5 個檔、總共 20MB。本站的合併檔約 1.3MB，附一個就夠。",
    },
    sources: [
      { label: "ISO 3166-1（TW）", url: "https://www.iso.org/obp/ui/#iso:code:3166:TW", note: "要先同意瀏覽條款才看得到" },
      { label: "聯合國 M49", url: "https://unstats.un.org/unsd/methodology/m49/", note: "點左側 Questions & Answers" },
      { label: "南非申報系統", url: "https://tools.sars.gov.za/sarsonlinequery/traveller", note: "展開 Country of Origin / Nationality" },
      {
        label: "宿霧太平洋航空",
        url: "https://help.cebupacificair.com/article/taipei-travel-guide-taiwan-taoyuan-international-airport-tpe-187498",
      },
      {
        label: "Mastersportal",
        url: "https://www.mastersportal.com/search/master/taiwan",
        note: "先把 Personalised for students from 切成外國國籍",
      },
    ],
    attachments: [
      { id: "iso", caseId: "iso-3166", label: "附件一：ISO 3166-1", file: "evidence/iso-3166-tw-2026-12-01.png" },
      { id: "m49", caseId: "un-m49", label: "附件二：聯合國 M49", file: "evidence/un-m49-2026-12-25.png" },
      { id: "sars", caseId: "south-africa-sars", label: "附件三：南非申報系統", file: "evidence/south-africa-sars-2026-12-25.png" },
      { id: "cebu", caseId: "cebu-pacific", label: "附件四：宿霧太平洋航空", file: "evidence/cebu-pacific-1-2026-12-25.png" },
      { id: "mp", caseId: "mastersportal", label: "附件五：Mastersportal", file: "evidence/mastersportal-us-2026-12-25.png" },
    ],
    bundle: { label: "五件合一附件（PDF，1.3MB）", file: "evidence/attachments-2026-12-25.pdf" },
    subject: "檢附截圖：ISO、聯合國統計司、南非申報系統、宿霧太平洋航空、Mastersportal 對台灣的標註",
    body: `外交部您好：

我是一般民眾，不代表任何機關。以下五個公開頁面仍把台灣標為中國的一部分，檢附截圖，請貴部與駐外館處協助反映，統一標示為 Taiwan。

一、ISO 3166-1 代碼 TW：短名為 TAIWAN, PROVINCE OF CHINA。截圖日 {{date:iso}}
https://www.iso.org/obp/ui/#iso:code:3166:TW

二、聯合國統計司 M49 問答區：稱 Taiwan Province of China，並視為中國（代碼 156）的一部分。ISO 的國名即引自聯合國。截圖日 {{date:m49}}
https://unstats.un.org/unsd/methodology/m49/

三、南非國稅局旅客申報系統：國籍選單寫 Taiwan, China。新聞報導貴部已向南非抗議，謹提供目前仍未更正的畫面。截圖日 {{date:sars}}
https://tools.sars.gov.za/sarsonlinequery/traveller

四、菲律賓宿霧太平洋航空台北旅遊指南：寫 Taiwan (China)，連我國入國登記表 Taiwan Arrival Card 也被改稱 Taiwan (China) Arrival Card。截圖日 {{date:cebu}}
https://help.cebupacificair.com/article/taipei-travel-guide-taiwan-taoyuan-international-airport-tpe-187498

五、荷蘭留學平台 Mastersportal：外國訪客看到 Taiwan (China)，從台灣打開則只寫 Taiwan。截圖日 {{date:mp}}
https://www.mastersportal.com/search/master/taiwan

敬祝 公祺
{{name}}`,
  },
  {
    id: "cebu-pacific",
    counterKey: "act-cebu-pacific",
    shortLabel: "反映給宿霧太平洋",
    title: "給宿霧太平洋航空 Cebu Pacific",
    when: "它沒有公開信箱。先複製全文、下載截圖，再從官方聯絡頁的客服聊天或意見表單貼上送出。也可以打台灣專線 02-2656-3576（平日 8:00 到 17:00）。",
    policyNote: "這是菲律賓的民間公司，直接向公司反映，不寄給菲律賓政府。",
    channel: {
      type: "form",
      url: "https://help.cebupacificair.com/article/how-to-contact-cebu-pacific-139151",
      button: "打開官方聯絡頁",
      note: "宿霧太平洋航空官方聯絡頁（2026-12-25 核對，沒有列出一般客服信箱）",
    },
    sources: [
      {
        label: "打開台北旅遊指南",
        url: "https://help.cebupacificair.com/article/taipei-travel-guide-taiwan-taoyuan-international-airport-tpe-187498",
      },
    ],
    attachments: [
      { id: "cebu", caseId: "cebu-pacific", label: "截圖一：簡介與機場說明", file: "evidence/cebu-pacific-1-2026-12-25.png" },
      { id: "cebu2", caseId: "cebu-pacific", label: "截圖二：入境須知", file: "evidence/cebu-pacific-2-2026-12-25.png" },
    ],
    subject: `Please use "Taiwan" in your Taipei Travel Guide`,
    body: `Hello,

Your Taipei Travel Guide calls Taiwan "Taiwan (China)" in its introduction, airport description and entry requirements. It even renames Taiwan's official entry form, the Taiwan Arrival Card, as "Taiwan (China) Arrival Card". The attached screenshots were taken on {{date:cebu}}:
https://help.cebupacificair.com/article/taipei-travel-guide-taiwan-taoyuan-international-airport-tpe-187498

Your own contact page and International Travel Guide already list it as "Taiwan".

Please use "Taiwan" in the Taipei guide as well. Passengers looking up entry rules should see the same name that is on the form they have to fill in.

Thank you,
{{name}}`,
  },
  {
    id: "sars",
    counterKey: "act-sars",
    shortLabel: "寄信給南非申報系統",
    title: "給南非旅客申報系統（南非國稅局 SARS）",
    when: "這是外國政府自己的系統，所以直接寄給它的官方窗口。下載截圖、附在信裡寄出。",
    policyNote: "外交部已向南非抗議。民眾來信的作用，是讓負責選單的人知道旅客真的在意。語氣請保持客氣。",
    channel: {
      type: "email",
      to: "travellerescalations@sars.gov.za",
      note: "南非旅客申報團隊官方信箱（2026-12-25 於 sars.gov.za/travellerdeclaration 核對）",
    },
    sources: [
      { label: "打開申報表單", url: "https://tools.sars.gov.za/sarsonlinequery/traveller", note: "展開 Country of Origin / Nationality，看完直接關掉，不要送出" },
      { label: "官方說明頁", url: "https://www.sars.gov.za/travellerdeclaration/" },
    ],
    attachments: [
      { id: "sars", caseId: "south-africa-sars", label: "截圖：國籍選單", file: "evidence/south-africa-sars-2026-12-25.png" },
    ],
    subject: `Please list Taiwan as "Taiwan" in the online Traveller Declaration`,
    body: `Hello,

The online Traveller Declaration lists Taiwan as "Taiwan, China" in both the "Country of Origin / Nationality" and "Travel Document Country" menus, and there is no separate "Taiwan" option. The attached screenshot was taken on {{date:sars}}:
https://tools.sars.gov.za/sarsonlinequery/traveller

Travellers from Taiwan carry passports issued by Taiwan, not by the People's Republic of China. With this menu they cannot state their nationality or passport correctly.

Please change the entry to "Taiwan" in both menus.

Thank you for your help,
{{name}}`,
  },
  {
    id: "mastersportal",
    counterKey: "act-mastersportal",
    shortLabel: "寄信給 Mastersportal",
    title: "給留學平台 Mastersportal",
    when: "從台灣直接打開看不出問題。要自己確認的話，先把頁面上的 Personalised for students from 切成外國國籍（例如 Netherlands）。",
    policyNote: "Mastersportal 是荷蘭民間公司 Studyportals 的網站，直接向公司反映，不寄給荷蘭政府。",
    channel: {
      type: "email",
      to: "info@studyportals.com",
      note: "Studyportals 官方公開信箱（於 mastersportal.com/about-us 核對）",
    },
    sources: [
      {
        label: "打開 Mastersportal 台灣頁",
        url: "https://www.mastersportal.com/search/master/taiwan",
        note: "把 Personalised for students from 切成 Netherlands 就會看到",
      },
    ],
    attachments: [
      { id: "mp", caseId: "mastersportal", label: "截圖：外國訪客看到的畫面", file: "evidence/mastersportal-us-2026-12-25.png" },
    ],
    view: {
      site: "from the United States",
      own: 'with "Personalised for students from" set to a country other than Taiwan',
    },
    subject: `Please show "Taiwan" to all visitors, not "Taiwan (China)"`,
    body: `Hello,

Your site shows Taiwan as "Taiwan (China)" to international visitors, but as "Taiwan" to visitors from Taiwan. The attached screenshot was taken on {{date:mp}}, {{view}}:
https://www.mastersportal.com/search/master/taiwan

The page heading reads "Master's degrees in Taiwan (China)", and city lines read "Taichung, Taiwan (China)".

Please show "Taiwan" to every visitor. Taiwan is a self-governing democracy with its own universities, degrees and student visas, and a label that changes with the reader's location misleads the students who rely on your site.

Thank you,
{{name}}`,
  },
  {
    id: "amazon",
    counterKey: "act-amazon",
    shortLabel: "回報 Amazon",
    title: "給 Amazon Developer（要有 Amazon 帳號）",
    when: "這筆還沒有存證截圖。登入後打開註冊頁，看到國家選單寫 Taiwan, Province of China，截圖後再從 Contact Us 開案件貼上。",
    policyNote: "Amazon 是美國民間企業，直接向公司反映，不寄給美國政府。",
    channel: {
      type: "form",
      url: "https://developer.amazon.com/support/cases/new",
      button: "打開 Amazon Contact Us",
      note: "Amazon Developer 沒有公開的更正信箱，登入後由 Contact Us 表單送出",
    },
    sources: [
      { label: "打開註冊頁（要登入）", url: "https://developer.amazon.com/settings/console/registration", note: "展開國家（Country）選單" },
    ],
    attachments: [],
    mustSeeYourself: "我今天登入後，親眼看到選單寫 Taiwan, Province of China，並且截了圖",
    subject: "Please list Taiwan as Taiwan on the developer registration form",
    body: `Hello,

On {{today}}, the Country list on the Amazon Developer registration form showed Taiwan as "Taiwan, Province of China".
Page: https://developer.amazon.com/settings/console/registration

Taiwan is a self-governing democracy with its own government, passport and currency. "Province of China" is not a neutral description, and it misrepresents developers and businesses based in Taiwan.

Please list it simply as "Taiwan" on the registration form and in Amazon Developer account settings.

I can provide a screenshot of the page if needed.

Thank you,
{{name}}`,
  },
  {
    id: "airline",
    counterKey: "act-airline",
    shortLabel: "寄信給其他航空公司",
    title: "給其他航空公司（自己看到才用）",
    when: "在別家航空公司的網頁看到類似寫法時用。把看到的原文和網址貼進下面兩格，信會自動填好。",
    channel: {
      type: "copy",
      note: "收件人請用該公司官網公布的客服信箱或表單。",
    },
    sources: [],
    attachments: [],
    mustSeeYourself: "我今天親眼看到這個寫法，並且截了圖",
    fields: [
      {
        id: "phrase",
        label: "頁面上的原文",
        placeholder: "例如 Taiwan, China",
        hint: "照貼，不要自己改寫。",
        kind: "phrase",
      },
      {
        id: "page",
        label: "網址",
        placeholder: "https://",
        hint: "從瀏覽器網址列複製。",
        kind: "url",
      },
    ],
    subject: "Please list Taiwan as Taiwan",
    body: `Hello,

On {{today}}, your website listed Taiwan as "{{phrase}}". A screenshot is attached.
Page: {{page}}

Please list it as "Taiwan", or list the city without adding "China".

Thank you,
{{name}}`,
  },
];
