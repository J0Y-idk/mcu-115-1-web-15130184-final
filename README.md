# 個人資訊網頁

動態網頁程式設計期末作業，使用 HTML、SCSS 與 JavaScript 製作的一頁式個人網站。

## 頁面

- 首頁：姓名標籤、標題、描述、按鈕、社群圖示與照片
- 關於我：自我介紹卡片與教育程度
- 技術：各項技術與百分比條
- 作品集：作品卡片，點選後開啟作品頁面
- 聯絡我：聯絡資訊與表單（送出後開啟郵件程式）
- 頁尾：導覽連結與聯絡圖示

## 專案結構

```text
src
├── index.html        頁面內容
├── main.js           導覽列、手機選單與聯絡表單
├── style.min.css     由 SCSS 編譯產生，請勿直接修改
├── assets            圖片與履歷檔案
└── scss
    ├── style.scss    樣式進入點
    ├── _color.scss   顏色變數
    ├── _variable.scss  版面變數與平板、手機設定
    ├── _common.scss  共用 mixin
    └── _*.scss       各區塊樣式
```

## 編譯樣式

用 VS Code 的 Live Sass Compiler 按下 Watch Sass，或執行：

```bash
npx sass --style=compressed --no-source-map src/scss/style.scss src/style.min.css
```
