export type Letter = {
  id: string;
  title: string;
  when: string;
  subject: string;
  body: string;
};

export const letters: Letter[] = [
  {
    id: "mastersportal",
    title: "給 Mastersportal",
    when: "打開頁面、確認文字還在、截圖之後再寄。",
    subject: "Request to list Taiwan as Taiwan, not Taiwan (China)",
    body: `Hello,

Your public pages currently label Taiwan as "Taiwan (China)".
One example, checked on [日期]:
https://www.mastersportal.com/search/master/taiwan

The page title reads "Master's degrees in Taiwan (China)", and city lines read "Taipei, Taiwan (China)".

Please change this to "Taiwan". Taiwan is a self-governing democracy. "Taiwan (China)" is not a neutral description, and it misleads students who use your site.

I have attached a screenshot of the page as it appeared on [日期].

Thank you,
[你的名字]`,
  },
  {
    id: "mofa",
    title: "給外交部的說明",
    when: "只附你當天截過的頁面。外交部信箱以部網當天公告為準。",
    subject: "檢附公開資料：ISO 3166 與留學平台對台灣的標註",
    body: `外交部您好：

我是民眾，不代表任何機關。整理兩則目前仍可在公開網頁看到的資料，供貴部判斷是否納入既有交涉。

一、ISO 3166-1 公開瀏覽平台對代碼 TW 的短名仍為 Taiwan, Province of China，數字碼 158，並將獨立欄標示為 No。
頁面：https://www.iso.org/obp/ui/#iso:code:3166:TW
截圖日期：[填日期]

二、荷蘭留學平台 Mastersportal 公開頁仍將台灣標為 Taiwan (China)。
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
