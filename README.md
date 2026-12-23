# 晨光食肆 · 線上點餐體驗

[開啟課堂展示版](https://eric0160858.github.io/Morning-Bistro/)

這是使用 Stitch 設計、React、TypeScript、Tailwind CSS 與 Vite 製作的課堂原型。手機掃碼即可使用，不需下載、登入或支付費用。

## 操作方式

1. 選擇門市與外帶自取或外送到府。
2. 在完整菜單搜尋餐點並設定份量、加購項目和數量。
3. 在購物車核對金額。自取折 NT$15，外送加 NT$30。
4. 選擇模擬付款方式並結帳，查看取餐編號或外送進度。外送可體驗模擬訊息及評價。

## 資料與隱私

每個頁面各自保存目前操作，重新整理即重設。會員、付款、地圖、通話、點數與訂單均為模擬，不會送到店家或收款。請勿輸入個資。網站由 GitHub Pages 提供，餐點照片、外送地圖和頭像與網站一起發布，字型取自 Google Fonts，載入需連網。

## 本機與部署

使用 Node.js 24，在專案目錄執行下列指令。

```sh
npm ci --ignore-scripts
npm run lint
npm run build
npm run test:pages
npm run preview
```

預覽僅監聽 127.0.0.1，請使用終端顯示的 /Morning-Bistro/ 網址。GitHub Settings → Pages 選擇 GitHub Actions。於 Actions → Deploy Static Site to GitHub Pages 選 Run workflow，使用 main。預設只測試，勾選 deploy 才發布 dist。無須個人 API 金鑰或自架伺服器。
