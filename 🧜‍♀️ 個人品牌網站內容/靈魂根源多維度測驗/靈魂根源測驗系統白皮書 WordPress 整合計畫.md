# 靈魂根源測驗系統白皮書 WordPress 整合計畫

## 目標
將《靈魂根源測驗・系統白皮書》完整轉換為 WordPress 內容，包含以下功能：
- 自訂文章類型 `whitepaper` 用於存放白皮書。
- 依照白皮書章節建立子頁面或區塊（系統架構、題庫矩陣、20 原型角色、成長建議、前端核心程式碼、資源路徑）。
- 前端程式碼（React/TSX）以 WordPress Gutenberg Block 或自訂模板方式嵌入。
- 佈局使用現代化設計（暗色系、動態雷達圖、圖標排版），符合品牌美學。
- SEO 設定：標題、描述、h1~h3 結構、語意化 HTML。
- 多語言支援（繁體中文為主），未來可擴充英文版。

## 步驟概覽
1. **建立自訂文章類型** (`whitepaper`) 並註冊支援 `title`, `editor`, `excerpt`, `thumbnail`。
2. **在 WordPress 後台新增白皮書文章**，使用 `wp_insert_post` 或手動新增，設定 slug 為 `soul-root-whitepaper`。
3. **建立章節頁面**：
   - 系統核心架構
   - 測驗題庫矩陣
   - 20 原型角色完整定義
   - 成長建議資料庫
   - 前端核心程式碼
   - 附錄資源路徑
   每個章節使用 Gutenberg Block Group 或自訂模板，內容直接貼上白皮書 Markdown 轉 HTML。
4. **前端程式碼整合**：
   - 新增 `src/components/DynamicConcentricRadar.tsx`、`Result.tsx` 於主題或子主題的 `js` 目錄。
   - 使用 `@wordpress/scripts` 編譯為可在 WordPress 中載入的腳本。
   - 在白皮書文章中加入 `[dynamic_radar]`、`[result_ring]` 短代碼，或建立 Gutenberg Block 以渲染 React 元件。
5. **樣式與資源**：
   - 把圖標、音效放置於 `wp-content/uploads/soul-root-assets/`。
   - 在 `functions.php` 中註冊 `wp_enqueue_style`、`wp_enqueue_script`，確保在白皮書頁面載入。
6. **SEO 與 Meta**：
   - 使用 `Yoast SEO` 或手動在 `head` 加入 `<title>靈魂根源測驗系統白皮書</title>`、`<meta name="description" content="...">`。
   - 為每個章節設定 `<h1>`、`<h2>`、`<h3>` 結構。
7. **測試與驗證**：
   - 在本機或 staging 環境執行 `npm run build`，確認腳本無錯誤。
   - 檢查前端雷達圖、結果圓環是否正確渲染。
   - 使用 Google Lighthouse 檢測 SEO、效能、可及性。
8. **部署**：
   - 把編譯後的資源上傳至 production 主機。
   - 在 WordPress 後台發佈白皮書文章，確認所有短代碼/Block 正常。

## 需要的檔案與目錄
- `wp-content/themes/your-theme/functions.php`（註冊 CPT、短代碼、資源）
- `wp-content/themes/your-theme/template-whitepaper.php`（自訂模板）
- `wp-content/themes/your-theme/js/dynamic-radar.tsx`、`result.tsx`
- `wp-content/uploads/soul-root-assets/`（圖標、音效）

## 時程估計
| 步驟 | 時間 (人天) |
|------|------------|
| CPT & 基礎設定 | 0.5 |
| 章節內容匯入 | 1 |
| 前端程式碼編譯與整合 | 1 |
| 樣式與資源上傳 | 0.5 |
| SEO 與測試 | 0.5 |
| 部署與驗收 | 0.5 |
**總計約 4 人天**

## 8. 多語言支援 (WPML)
1. 安裝 **WPML Multilingual CMS**。
2. 設定 **繁體中文** 為預設語言，**英文** 為第二語言。
3. 在 WPML 設定中，將 `whitepaper` 文章類型設為 **可翻譯** (Translatable)。
4. 使用提供的 `_en.md` 檔案內容，為每篇中文文章建立對應的英文翻譯。
   - 在文章列表中點擊英文欄位的 **+** 號。
   - 貼上英文 Markdown 內容。
   - 確保翻譯關聯正確。

## 9. 檔案清單總結
目前已完成以下 12 個 Markdown 檔案，可直接匯入：

| 章節 | 中文檔名 | 英文檔名 |
|---|---|---|
| **1. 趨勢洞察** | `WP_Page_1_Trend_Insight.md` | `WP_Page_1_Trend_Insight_en.md` |
| **2. 題庫矩陣** | `WP_Page_2_Quiz_Matrix.md` | `WP_Page_2_Quiz_Matrix_en.md` |
| **3. 20 原型** | `WP_Page_3_Archetypes.md` | `WP_Page_3_Archetypes_en.md` |
| **4. 成長建議** | `WP_Page_4_Growth_Advice.md` | `WP_Page_4_Growth_Advice_en.md` |
| **5. 前端代碼** | `WP_Page_5_Frontend_Code.md` | `WP_Page_5_Frontend_Code_en.md` |
| **6. 資源路徑** | `WP_Page_6_Appendix_Resources.md` | `WP_Page_6_Appendix_Resources_en.md` |

---
*此計畫文件已存於 `Soul_Root_Whitepaper_WP_Plan.md`，供您審閱。*
