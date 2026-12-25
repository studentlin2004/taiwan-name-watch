# 台灣國際名稱守望｜誤標清冊與更正行動

公開紀錄：國際文件與網站如何把台灣標成中國的一部分，並備好可以直接寄出的更正信。

不是對國家的敵我名單。每一筆都有出處，分成已核實、待複查、已結案；已核實的附日期與截圖。

線上網站：<https://pilotroger.com/taiwan-name-watch/>（英文 <https://pilotroger.com/taiwan-name-watch/en/>；備用鏡像 <https://studentlin2004.github.io/taiwan-name-watch/>）

## 改內容

| 要改什麼 | 改哪裡 |
|------|------|
| 案例 | [src/data/cases.ts](src/data/cases.ts)，截圖放 `public/evidence/`，檔名結尾要有日期 |
| 信件 | [src/data/letters.ts](src/data/letters.ts)，日期用 `{{date:附件代號}}`，不要直接寫 |
| 各頁標題與分享描述 | [src/data/meta.ts](src/data/meta.ts) |
| 規則 | [AGENTS.md](AGENTS.md)，先讀再改 |

## 上線

```bash
npm install
npm run check          # 型別、清冊規則、信件與巡檢測試；沒過就不要上線
npm run dev            # 本機看畫面
npm run build:subpath  # 產出 dist/，每一頁都有自己的靜態內容
npm run export -- ../us-websites-taiwan-china-naming   # 同步文字清冊庫
npm run publish:site -- <正式站網站庫裡的 taiwan-name-watch 資料夾>
```

1. 合併到這個庫的 `main`，備用鏡像會自動更新。
2. 正式站 pilotroger.com 用的是另一個網站庫裡的靜態檔，要執行最後一行，再到那個庫開合併請求。
3. 程式有改就把 `vite.config.ts` 的 `assetsDir` 往上加一號（a3 → a4），避開瀏覽器暫存的舊檔。

## 每週巡檢

每週一早上九點自動打開已核實的頁面比對原文，結果寫到 `patrol-data` 分支的 `patrol.json`，網站打開時會讀。
結果分三種：仍看得到、讀得到但沒看到原文、讀不到。只有第二種，或每連續四週讀不到，才會通知，而且都留在同一張問題單。
Mastersportal 和宿霧太平洋航空會擋程式，ISO 要先同意瀏覽條款，這三個不想辦法繞過，每月照提醒人工核對一次。

文字清冊：[us-websites-taiwan-china-naming](https://github.com/studentlin2004/us-websites-taiwan-china-naming)
