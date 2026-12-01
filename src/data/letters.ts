export type Letter = {
  id: string;
  title: string;
  when: string;
  to?: string;
  toNote?: string;
  subject: string;
  body: string;
};

export const letters: Letter[] = [
  {
    id: "mastersportal",
    title: "給 Mastersportal",
    when: "在台灣打開頁面時，先將 Personalised for students from 切為外國國籍，確認看到 Taiwan (China) 並截圖後再寄。",
    to: "info@studyportals.com",
    toNote: "官方公開資訊回報信箱（2026-12-01 於 mastersportal.com/about-us 核對）",
    subject: "Request to list Taiwan as Taiwan for all visitors, not Taiwan (China)",
    body: `Hello,

Your public pages currently label Taiwan as "Taiwan (China)" for international visitors outside Taiwan.
One example, checked on [日期] (with visitor nationality set to Netherlands):
https://www.mastersportal.com/search/master/taiwan

While visitors set to Taiwan are shown "Taiwan", international students see the heading "240 Master's degrees in Taiwan (China)", and city lines read "Taichung, Taiwan (China)" and "Taipei, Taiwan (China)".

Please list Taiwan consistently as "Taiwan" for all visitors. Taiwan is a self-governing democracy. "Taiwan (China)" is not a neutral description, and it misleads international students who use your site.

I have attached a screenshot of the page as it appeared on [日期].

Thank you,
[你的名字]`,
  },
  {
    id: "mofa",
    title: "給外交部的說明",
    when: "只附你當天截過的頁面。外交部信箱以部網當天公告為準。",
    toNote: "請透過外交部全球資訊網「民意信箱」送出（以部網當天公告入口為準）",
    subject: "檢附公開資料：ISO 3166 與留學平台對台灣的標註",
    body: `外交部您好：

我是民眾，不代表任何機關。整理兩則目前仍可在公開網頁看到的資料，供貴部判斷是否納入既有交涉。

一、ISO 3166-1 公開瀏覽平台對代碼 TW 的短名仍為 TAIWAN, PROVINCE OF CHINA / Taiwan (Province of China)，Alpha-3 代碼 TWN，數字碼 158，並將獨立欄標示為 No（同時 CN 一級行政區仍列 CN-TW）。
頁面：https://www.iso.org/obp/ui/#iso:code:3166:TW
截圖日期：[填日期]

二、荷蘭留學平台 Mastersportal 公開頁對非台灣國籍訪客（如切換為荷蘭視角）仍將台灣標為 Taiwan (China)，標題顯示 240 Master's degrees in Taiwan (China)（台灣連線預設視角則隱藏括號顯示 Taiwan）。
頁面：https://www.mastersportal.com/search/master/taiwan
截圖日期：[填日期]

其他航空公司、媒體或歷史報導，我尚未逐一核對現行頁面，故不列入本信。

順頌
[你的名字]
[聯絡方式]`,
  },
  {
    id: "airline",
    title: "給航空公司",
    when: "只有你在訂票頁看到原文才用。把括號換成你看到的字。",
    subject: "Please list Taiwan as Taiwan",
    body: `Hello,

On [date] your booking site listed Taiwan as "[貼上你看到的原文]".
Screenshot attached. Page: [網址]

Please list it as Taiwan, or list the city without adding "China".

Thank you,
[name]`,
  },
];
