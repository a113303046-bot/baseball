# 棒球史冊

以繁體中文整理中華職棒球隊沿革與棒球歷史資料的單頁網站。

網站：[棒球史冊](https://a113303046-bot.github.io/baseball/)

## 系統架構

網站以 HTML、CSS 與 JavaScript 建構。歷史沿革資料主要由專案內的 `data/` 檔案提供，瀏覽器端腳本負責繪製頁面與互動；Firebase 提供 Google 登入、冠軍資料管理，以及 AI 助手服務。

```mermaid
flowchart TD
    U[使用者瀏覽器] --> H[index.html 頁面與登入]
    H --> C[style.css 響應式樣式]
    H --> D[data/ 本機沿革資料]
    H --> J[js/ 與 script.js 頁面互動]
    J --> F[Firebase Authentication]
    J --> FS[Cloud Firestore 冠軍資料]
    J --> W[Wikipedia API 選秀資料]
    H --> AI[js/ai-assistant.js]
    AI --> G[Firebase AI Logic 與 Gemini]
```

### 專案主要部分

- `index.html`、`style.css`：網站頁面、元件與版面樣式。
- `data/`：球隊、冠軍、票房、國際賽和其他沿革資料。
- `js/`、`script.js`：頁面初始化、導覽、表格、圖表、對話視窗與 AI 助手。
- `image/`、`amateurleague/`、`winterleague/`：網站圖標、隊徽及聯盟圖片；手機圖標格式由 `manifest.webmanifest` 設定。
- `firestore.rules`：冠軍資料讀寫權限及欄位驗證。

## 架構與版本紀錄

- [完整系統架構與心智圖](系統架構與版本紀錄.md)
- [版本變更紀錄](系統架構與版本紀錄.md#7-版本變更紀錄)
