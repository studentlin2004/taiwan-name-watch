# 給所有 AI 的規則

讀這份，再改檔案。Antigravity、Claude Code、Cursor 都讀 `AGENTS.md`。

## 這份庫是什麼

台灣國際名稱守望（Taiwan Name Watch）的頁面與資料。相關文字清冊在
https://github.com/studentlin2004/us-websites-taiwan-china-naming
兩份要一起改：案例事實以 `src/data/cases.ts` 和清冊庫的 `INVENTORY.md` 為準，不要各寫各的。

## 不准做的事

- 沒有打開過的公開頁面、沒有原文、沒有日期，不得標成已核實。
- 不准編造網址。不確定就寫進待複查，或不要收。
- 不准把 Chinese Taipei 混進 Taiwan, China。
- 不准把中國官媒的「中國台灣」列成第三方誤標。
- 不准把整個國家打成敵人。寫出版者與頁面；民間網站不寄給外國政府，採「寄給該機構 ＋ 通報台灣外交部」雙管道。
- 不准把 2018 年的航空公司名單當成現在的名單。
- 不准新增登入或蒐集個資。「已處理」清單只存在個人瀏覽器；行動頁響應人數僅可記錄不含個資的匿名點擊次數。

## 可以做的事

- 改文案、改一筆已有出處的案例、補上使用者或瀏覽器實測截圖確認過的新案例（存證截圖放 `public/evidence/`）。
- 新案例要有：出版者、原文、網址、核對日、等級（verified / review / history）。已結案（history）案例在頁面上預設以單行摺疊呈現。
