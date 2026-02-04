# 網站連結與路由總表 (Site Link Map)

這份文件記錄了網站中所有重要的著陸頁面（Landing Pages）與外部報名連結。
已依據 **「AI 課程」** 與 **「完全改變」** 進行明確分類。

## 🤖 AI 相關課程連結

| 項目 | 網站路由 (Local Route) | 外部報名連結 / 變數名稱 | 備註 |
| :--- | :--- | :--- | :--- |
| **Sora 2 (AI 影音革命)** | `/sora2` | `https://ai.howteach.com.tw/sora2-8545` | 位於 `Sora2Landing.tsx` |
| **AI 時代業務競爭力** | `/super-sales` (頁面上方) | `https://students.sales-no1.com/event.php?seq=1833&code=TW000&scode=` | 位於 `SuperSalesLanding.tsx` <br> (變數: `REGISTRATION_LINK_SALES`) |

---

## 🦋 完全改變 (完改) 課程連結

| 項目 | 網站路由 (Local Route) | 外部報名連結 / 變數名稱 | 備註 |
| :--- | :--- | :--- | :--- |
| **完全改變 (潛意識重建)** | `/super-sales` (頁面下方) | *(目前無連結，設定為彈跳視窗：私訊映彤)* | 位於 `SuperSalesLanding.tsx` <br> (變數: `REGISTRATION_LINK_TOTAL`) |

---

## � 如何修改連結？

所有的連結都已經提取到程式碼的最上方，您可以直接替換網址。

### 1. 修改「AI 時代業務競爭力」連結
打開 `client/src/pages/SuperSalesLanding.tsx`，找到約第 15 行：
```typescript
const REGISTRATION_LINK_SALES = '在此處貼上新的網址';
```

### 2. 修改「完全改變」連結
打開 `client/src/pages/SuperSalesLanding.tsx`，找到約第 16 行：
```typescript
const REGISTRATION_LINK_TOTAL = '在此處貼上新的網址';
```
*(目前程式碼中設定為點擊後跳出 Alert 提示，若填入網址需修改按鈕行為)*

### 3. 修改「Sora 2」連結
打開 `client/src/pages/Sora2Landing.tsx`，找到約第 15 行：
```typescript
const REGISTRATION_LINK = '在此處貼上新的網址';
```
