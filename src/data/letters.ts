export type LetterSource = {
  label: string;
  url: string;
  note?: string;
};

export type LetterScreenshot = {
  label: string;
  file: string;
  downloadName: string;
  date: string;
  caption: string;
};

export type MofaPortalSpec = {
  entryUrl: string;
  subjectLimit: number;
  bodyLimit: number;
  requiredNote: string;
  attachmentNote: string;
};

export type Letter = {
  id: string;
  counterKey: string;
  title: string;
  when: string;
  to?: string;
  toNote?: string;
  secondaryJump?: {
    href: string;
    label: string;
  };
  targetPolicyNote?: string;
  sources?: LetterSource[];
  screenshots?: LetterScreenshot[];
  mofaSpec?: MofaPortalSpec;
  subject: string;
  body: string;
};

export const letters: Letter[] = [
  {
    id: "mastersportal",
    counterKey: "act-mastersportal",
    title: "給 Mastersportal（民間平台直接反映）",
    when: "在台灣打開原頁時，先將 Personalised for students from 切為外國國籍（如 Netherlands），確認看到 Taiwan (China) 再寄；亦可直接下載下方存證截圖附上。",
    to: "info@studyportals.com",
    toNote: "Studyportals 官方公開信箱（於 mastersportal.com/about-us 核對）",
    secondaryJump: {
      href: "#mofa",
      label: "同步通報台灣外交部 ↓",
    },
    targetPolicyNote:
      "Mastersportal 為荷蘭私人企業（Studyportals），非荷蘭政府機關。建議採雙管道：一封直接寄給該平台客服要求更正，另一封透過下方民意信箱通報我國外交部／駐荷蘭代表處協助交涉，不建議寄給無管轄權的荷蘭政府。",
    sources: [
      {
        label: "打開 Mastersportal 原始頁面",
        url: "https://www.mastersportal.com/search/master/taiwan",
        note: "開啟後將頁面中段 Personalised for students from 切換為 Netherlands 即可重現",
      },
    ],
    screenshots: [
      {
        label: "Mastersportal 外國訪客視角截圖",
        file: "evidence/mastersportal-2026-12-01.png",
        downloadName: "mastersportal-taiwan-china-2026-12-01.png",
        date: "2026-12-01",
        caption: "切換為 Netherlands 視角後，標題顯示 240 Master's degrees in Taiwan (China)，城市標示 Taichung / Tainan, Taiwan (China)",
      },
    ],
    subject: "Request to list Taiwan as Taiwan for all visitors, not Taiwan (China)",
    body: `Hello,

Your public pages currently label Taiwan as "Taiwan (China)" for international visitors outside Taiwan.
One example, checked on [日期] (with visitor nationality set to Netherlands):
https://www.mastersportal.com/search/master/taiwan

While visitors set to Taiwan are shown "Taiwan", international students see the heading "240 Master's degrees in Taiwan (China)", and city lines read "Taichung, Taiwan (China)" and "Tainan, Taiwan (China)".

Please list Taiwan consistently as "Taiwan" for all visitors. Taiwan is a self-governing democracy. "Taiwan (China)" is not a neutral description, and it misleads international students who use your site.

I have attached a screenshot of the page as it appeared on [日期].

Thank you,
[你的名字]`,
  },
  {
    id: "mofa",
    counterKey: "act-mofa",
    title: "給台灣外交部（部長民意電子信箱）",
    when: "請先下載下方兩張當日存證截圖（或自行重截最新畫面），再點開外交部民意信箱完成信箱驗證後貼上送出。",
    toNote: "外交部部長民意信箱需先驗證個人信箱（限時 30 分鐘內填寫），不支援直接以郵件軟體寄送",
    sources: [
      {
        label: "原始頁面 1：ISO 3166-1 (TW)",
        url: "https://www.iso.org/obp/ui/#iso:code:3166:TW",
        note: "公開瀏覽平台 TW 條目（需點選繼續瀏覽載入表格）",
      },
      {
        label: "原始頁面 2：Mastersportal",
        url: "https://www.mastersportal.com/search/master/taiwan",
        note: "荷蘭 Studyportals 碩士留學搜尋頁",
      },
    ],
    screenshots: [
      {
        label: "附件一：ISO 3166-1 (TW) 存證截圖",
        file: "evidence/iso-3166-tw-2026-12-01.png",
        downloadName: "iso-3166-tw-2026-12-01.png",
        date: "2026-12-01",
        caption: "ISO 3166 OBP 顯示 Short name: TAIWAN, PROVINCE OF CHINA、Independent: No",
      },
      {
        label: "附件二：Mastersportal 存證截圖",
        file: "evidence/mastersportal-2026-12-01.png",
        downloadName: "mastersportal-taiwan-china-2026-12-01.png",
        date: "2026-12-01",
        caption: "Mastersportal 荷蘭視角顯示 240 Master's degrees in Taiwan (China)",
      },
    ],
    mofaSpec: {
      entryUrl: "https://eyes.mofa.gov.tw/Default.aspx",
      subjectLimit: 100,
      bodyLimit: 1000,
      requiredNote:
        "表單必填欄位：電子信箱（需先收驗證碼）、民眾姓名、性別、連絡電話（最多 22 字，可含 + - # _ ( )，如 +886-2-12345678）、是否需回復、驗證碼。",
      attachmentNote:
        "附件上傳說明：支援 .png、.jpg、.jpeg、.pdf、.doc、.docx 等格式，總大小上限 20MB，最多可上傳 5 個檔案（可直接下載上方兩張 .png 截圖上傳）。",
    },
    subject: "檢附公開資料：ISO 3166 與荷蘭留學平台對台灣的標註",
    body: `外交部您好：

我是民眾，不代表任何機關。整理兩則目前仍可在公開網頁核對的標註資料並檢附截圖，供貴部與駐外館處判斷是否納入既有交涉。

一、ISO 3166-1 公開瀏覽平台對代碼 TW 的短名仍為 TAIWAN, PROVINCE OF CHINA / Taiwan (Province of China)，Alpha-3 代碼 TWN，數字碼 158，獨立欄標示為 No（同時 CN 一級行政區仍列 CN-TW）。
原始網址：https://www.iso.org/obp/ui/#iso:code:3166:TW
核對與截圖日期：[填日期]（詳附件一）

二、荷蘭留學平台 Mastersportal（Studyportals）公開頁對非台灣國籍訪客（如切換為荷蘭視角）仍將台灣標為 Taiwan (China)，標題顯示 240 Master's degrees in Taiwan (China)（台灣連線預設視角則隱藏括號顯示 Taiwan）。
原始網址：https://www.mastersportal.com/search/master/taiwan
核對與截圖日期：[填日期]（詳附件二）

其他航空公司或歷史報導，因尚未逐一核對現行頁面，故不列入本信。

順頌 時祺
[你的名字]`,
  },
  {
    id: "airline",
    counterKey: "act-airline",
    title: "給航空公司（確認訂票頁現行標註後使用）",
    when: "只有你在訂票頁親眼看到原文並截圖後才寄出。把括號換成你實際看到的字與網址。",
    secondaryJump: {
      href: "#mofa",
      label: "亦可檢附截圖通報外交部 ↑",
    },
    subject: "Please list Taiwan as Taiwan",
    body: `Hello,

On [date] your booking site listed Taiwan as "[貼上你看到的原文]".
Screenshot attached. Page: [網址]

Please list it as Taiwan, or list the city without adding "China".

Thank you,
[name]`,
  },
];
