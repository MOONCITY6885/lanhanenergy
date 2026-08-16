# UPS Solutions Vietnam

B2B 外贸独立站 — Next.js 15 + Tailwind CSS 4，部署目标 Vercel。

## 环境要求

| 工具 | 版本（已验证） |
|------|----------------|
| Node.js | ≥ 20（当前 v24.16.0） |
| npm | ≥ 10（当前 11.13.0） |

## 本地开发

```bash
npm install
npm run dev
```

访问 http://localhost:3001

## 生产构建

```bash
npm run build
npm start
```

## Vercel 部署

1. 将仓库推送到 GitHub
2. 登录 [vercel.com](https://vercel.com) → Import Project
3. Framework 自动识别为 **Next.js**
4. 环境变量（可选）：

```
NEXT_PUBLIC_SITE_URL=https://你的域名.vercel.app
```

5. Deploy

`vercel.json` 已配置新加坡区域 `sin1`，贴近越南用户。

## Supabase 表单对接

联系页（`/contact`）与方案页（`/solutions`）的表单通过 API Route
`/api/inquiries` 写入 Supabase 的 `inquiries` 表。

### 1. 创建数据表

将 [supabase/schema.sql](./supabase/schema.sql) 在 Supabase Dashboard →
SQL Editor 中执行，创建 `inquiries` 表与 RLS 策略。

### 2. 配置环境变量

在项目根目录创建 `.env.local`（本地）并同步到 Vercel（Production）：

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

> keys 位于 Supabase Dashboard → Project Settings → API。
> 服务端优先使用 `SUPABASE_SERVICE_ROLE_KEY`（绕过 RLS 写入）；
> 未配置时自动回退到 Anon Key（依赖 `schema.sql` 中的匿名插入策略）。

### 3. 提交链路

```
表单（Client Component）
  → POST /api/inquiries（校验 + 卫生化）
  → supabase.from("inquiries").insert(...)
  → 返回 { ok } 或 { error }
```

列举字段：`full_name, company_name, email, phone, project_type, industry,
message, source`，其中 `source` 标识表单来源（`contact` / `solutions`）。

## 项目结构

```
src/
├── app/                    # App Router 页面
│   ├── page.tsx            # 首页（模块化组装）
│   ├── products/           # 产品分类（含 PageBanner）
│   ├── solutions/          # 数据中心方案
│   ├── news/               # 行业资讯
│   └── contact/            # 联系询盘
├── components/
│   ├── layout/             # Header, Footer, FloatingActions
│   ├── sections/           # 共享区块：PageBanner, SectionHeading, StatsBar, CtaBanner
│   ├── home/               # 首页区块：Hero, CategoryShowcase, FeaturedProducts...
│   └── seo/                # JSON-LD
└── lib/
    ├── images.ts           # 图片路径统一管理
    ├── site.ts             # 站点配置
    └── data/               # 产品、方案、资讯数据
agent/                      # AI Agent 配置
industrial_integrity_system/ # 设计规范
```

## 路由

| 路径 | 页面 |
|------|------|
| `/` | 首页 |
| `/products` | 产品分类 |
| `/solutions` | 行业方案 |
| `/news` | 行业资讯 |
| `/contact` | 联系询盘 |
