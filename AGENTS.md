# 給所有 AI 的規則

讀這份，再改檔案。Antigravity、Claude Code、Cursor 都讀 `AGENTS.md`。

## 這份庫是什麼

台灣國際名稱守望（Taiwan Name Watch）的頁面與資料。相關文字清冊在
https://github.com/studentlin2004/us-websites-taiwan-china-naming
兩份要一致：案例事實以 `src/data/cases.ts` 為準，清冊庫的 `INVENTORY.md`、`TEMPLATES.md` 由 `npm run export` 產生，不要手改。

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
- 標 verified 一定要有 `verifiedOn` 和同一天的截圖；沒有就標 review。`npm run check` 會擋。

## 改完一定要做

1. `npm run check` 要全過。上面這些規則大多已寫成程式檢查，沒過不要硬上。
2. 信件裡的日期只能用 `{{date:附件代號}}`（截圖真正的日期）或 `{{today}}`（寄信人自己當天看到的）。不要直接寫日期，也不要用寄信當天充當截圖日期。
3. 上線步驟照 [README.md](README.md)。只改這裡、沒有把 `dist` 放進正式站的網站庫，正式站不會變；反過來只改正式站的檔案，下次重建就會不見。
4. 巡檢讀不到頁面，不等於已改正。要人工打開確認，才能改成 history。
