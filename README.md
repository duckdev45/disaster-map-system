# FrontEnd Start Kit

## ![Next.js](https://img.shields.io/badge/Next.js-15-black) ![React](https://img.shields.io/badge/React-19-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3-cyan) ![pnpm](https://img.shields.io/badge/Manager-pnpm-orange)

## Tech Stack

| 項目           | 規格 (Version)              | 用途                                  |
| :------------- | :-------------------------- | :------------------------------------ |
| **Framework**  | **Next.js 15** (App Router) | 核心架構，SSR/SSG 雙模組              |
| **Library**    | **React 19**                | 渲染引擎 (Server Components 預設)     |
| **Language**   | **TypeScript**              | 型別安全，開啟 `Strict Mode` 嚴格模式 |
| **Styling**    | **Tailwind CSS**            | 原子化樣式                            |
| **Components** | **Shadcn/ui**               | UI 元件庫 (基於 Radix UI)             |
| **Linter**     | **ESLint + Perfectionist**  | 代碼排列與檢查                        |
| **Formatter**  | **Prettier**                | 統一縮排與格式                        |
| **Manager**    | **pnpm**                    | 套件管理器                            |

---

## 🚀 Getting Started

### 1. Prerequisites

確保你的開發環境:

- **Node.js**: v20.0.0 或更高版本 (Next.js 15 建議配置)
- **pnpm**: 鎖定使用 pnpm (若無請執行 `npm i -g pnpm`)

### 2. Installation

```bash
# 1. 下載專案
git clone <repository-url>
cd <project-name>

# 2. 安裝依賴 (Strictly pnpm)
pnpm install
```

### 3. Environment

複製範本檔案並填入參數（不要上傳到 Git）：

```bash
cp .env.example .env.local
```

修改 `.env.local` 內容：

```ini
# 開發模式
NEXT_PUBLIC_APP_ENV=development
# 網站基礎網址
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 4. Development

```bash
pnpm dev
```

---

## 🛠️ Scripts

自動化工具

| 指令              | 說明                | 備註                          |
| :---------------- | :------------------ | :---------------------------- |
| `pnpm dev`        | 啟動開發伺服器      | 開發環境                      |
| `pnpm build`      | 建置生產版本        | 上線前必跑，測試有無錯誤      |
| `pnpm start`      | 預覽生產版本        | 模擬真實上線狀況 (需先 build) |
| `pnpm lint`       | 檢查程式碼品質      | ESLint 會抓出邏輯漏洞         |
| `pnpm lint:fix`   | 自動修復與排序      | 自動把 Import 和 Props 排整齊 |
| `pnpm type-check` | TypeScript 型別檢查 | 抓出隱藏的型別錯誤            |
| `pnpm format`     | Prettier 格式化     | 確保縮排統一                  |
| `pnpm clean`      | 清除緩存            | 刪除 .next, node_modules      |

---

## 🕹️ Quality Control

1. **Strict Type Only**: 嚴禁使用 `any`。遇到不知道的型別，請定義 `interface` 或用 `unknown` 配合 Type Guard ( Zod
   is your best friend )。
2. **No Console Log**: 推上 Production 前，請移除所有的 `console.log`。
3. **Component Driven**: 重複使用兩次以上的 UI，封裝成 Component。
4. **Order Matters**: 雖然有自動排序，但寫 Code 時還是要有邏輯，不要東一塊西一塊。

---

## 🧩 How to add UI component

專案使用 Shadcn/ui，請勿手刻輪子。需要新元件（例如 Accordion）時：

```bash
# 例如：新增一個手風琴元件
npx shadcn-ui@latest add accordion
```

它會自動將元件原始碼下載到 `src/components/ui/accordion.tsx`。

---

## 🌲 Project Structure

```text
src/
├── app/                  # 路由層 (App Router)
│   ├── layout.tsx        # 全站骨架 (Navbar, Footer 定義處)
│   ├── page.tsx          # 首頁 (Landing Page)
│   └── globals.css       # 全域樣式 (Tailwind @base)
│
├── components/           # 元件
│   ├── ui/               # Shadcn 基礎元件 (按鈕、輸入框...勿隨意修改核心)
│   ├── shared/           # 全站共用元件 (Navbar, Footer, SEOHead)
│   └── home/             # 首頁專屬區塊 (HeroSection, Features, Contact)
│
├── config/               # 設定
│   └── site.ts           # 網站(SEO 標題, 聯絡資訊, 導覽列連結)
│
├── lib/                  # 工具箱
│   ├── utils.ts          # Class 合併工具 (cn 函式)
│   └── constants.ts      # 全域常數 (API 端點, 固定參數)
│
├── hooks/                # Custom Hooks (邏輯層)
├── types/                # 型別定義 (TypeScript Interfaces/Zod Schemas)
└── store/                # 狀態管理 (Zustand)
```

---
