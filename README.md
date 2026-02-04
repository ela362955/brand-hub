# 專案啟動指南 (Project Guide)

這是本專案的操作說明，請參考以下步驟來啟動網站與資料庫管理工具。

## 1. 啟動網站系統 (前台 + 後台)
這個指令會同時啟動網站的前台與後台管理系統。

1.  開啟終端機 (Terminal)。
2.  確認您在專案資料夾內 (`brand-hub`)。
3.  輸入以下指令並按下 Enter：
    ```bash
    npm run dev
    ```
4.  開啟瀏覽器，輸入以下網址：
    *   **前台首頁**：[http://localhost:3000](http://localhost:3000)
    *   **後台登入**：[http://localhost:3000/admin/login](http://localhost:3000/admin/login) (帳號: `admin@example.com` / 密碼: `password123`)

---

## 2. 開啟資料庫管理介面 (Prisma Studio)
如果您想直接查看或修改資料庫內的資料 (例如 User 表)，可以使用這個可視化工具。

1.  開啟一個 **新的** 終端機視窗 (原本跑網站的那個不要關掉)。
2.  輸入以下指令並按下 Enter：
    ```bash
    npx prisma studio
    ```
3.  瀏覽器會自動開啟，或手動輸入網址：
    *   **資料庫介面**：[http://localhost:5555](http://localhost:5555)

---

## 常見問題
*   **指令找不到？** 請確認您有安裝 Node.js 與 pnpm。
*   **Port 被佔用？** 如果 3000 Port 被佔用，系統可能會自動換成 3001，請留意終端機顯示的網址。
