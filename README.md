# 台灣國際名稱守望｜誤標清冊與更正行動

公開紀錄：國際文件與網站如何把台灣誤標成中國的一部分。觀測日 2026-12-01。

這不是自動爬蟲，也不是對國家的敵我名單。每一筆都有出處，並分成已核實、待複查、已結案。

線上網站：<https://pilotroger.com/taiwan-name-watch/>（備用鏡像：<https://studentlin2004.github.io/taiwan-name-watch/>）

本機執行與建置（Vite + React + TanStack Router + Tailwind CSS v4）：

```bash
npm install
npm run dev      # 啟動本機開發伺服器
npm run build    # 產出靜態網站至 dist/
```

文字清冊：[us-websites-taiwan-china-naming](https://github.com/studentlin2004/us-websites-taiwan-china-naming)

| 路徑 | 內容 |
|------|------|
| [src/data/cases.ts](src/data/cases.ts) | 七筆紀錄與證據等級 |
| [src/data/letters.ts](src/data/letters.ts) | 三封可複製的信 |
| [src/routes/](src/routes/) | 總覽、清冊、方法、行動、單筆 |
| [AGENTS.md](AGENTS.md) | 其他 AI 進來時要遵守的規則 |
