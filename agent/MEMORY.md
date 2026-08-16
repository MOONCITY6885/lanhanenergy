# MEMORY · 项目记忆

> 每次创作前必须先读本文件及最新工作日志，创作后必须追加日志。

---

## 项目快照

| 项 | 内容 |
|----|------|
| 项目名称 | UPS Solutions Vietnam |
| 类型 | B2B 外贸独立站 |
| 行业 | UPS / 数据中心 / 工业电力基础设施 |
| 目标市场 | 越南及东南亚 |
| 语言 | 英文主站 + 越南语关键 CTA |
| 设计系统 | `industrial_integrity_system/DESIGN.md` |
| 品牌调性 | 专业、可靠、技术感、精密工程 |

---

## 站点页面清单

```
website/
├── src/app/
│   ├── page.tsx              # 首页
│   ├── products/page.tsx     # 产品分类
│   ├── solutions/page.tsx    # 数据中心方案
│   ├── news/page.tsx         # 行业资讯
│   └── contact/page.tsx      # 联系支持
├── src/components/           # 共享组件
├── src/lib/data/             # 业务数据
├── industrial_integrity_system/DESIGN.md
└── agent/                    # Agent 配置
```

**技术栈**：Next.js 15 · Tailwind CSS 4 · TypeScript · Vercel

---

## 设计令牌速查

- Primary: `#0A2540` / `#000f22`
- Secondary: `#004ccc` / `#0061FF`
- Tertiary: `#FFCE01`（警示/高亮，少用）
- Background: `#F6F9FC`
- Font: Inter
- Container Max: 1280px
- Gutter: 24px

---

## 目标用户画像

1. **数据中心运维工程师** — 关注冗余、效率、MTBF
2. **采购经理** — 关注认证、交期、总拥有成本
3. **系统集成商** — 关注兼容性、批量报价、技术支持

---

## 业务关键词库

### 核心词
- UPS Vietnam
- industrial UPS
- data center power backup
- uninterruptible power supply

### 长尾词
- UPS for data center Vietnam
- modular UPS infrastructure
- three-phase UPS industrial
- UPS maintenance Vietnam

### 越南语 CTA
- Yêu cầu báo giá（获取报价）

---

## 竞品与定位备忘

- 定位：国际标准 + 本地化服务
- 差异化：技术规格透明、工程师友好界面、快速询盘路径
- 避免：低价竞争话术、过度装饰

---

## 待办与决策记录

| 日期 | 事项 | 状态 |
|------|------|------|
| 2026-08-16 | 建立 Agent 配置（SOUL/RULES/MEMORY/SKILL） | 完成 |
| 2026-08-16 | 静态 HTML 重构为 Next.js + Vercel | 完成 |
| — | 表单后端接入（Resend / API Route） | 待办 |
| — | 越南语 i18n 扩展 | 待办 |

---

## 工作日志

### 模板（每次创作后追加）

```markdown
#### YYYY-MM-DD · [任务类型] 任务标题

**读取记忆**：是
**任务**：
**输出**：
**涉及文件**：
**待跟进**：
```

---

### 2026-08-16 · [初始化] Agent 人格与规则体系

**读取记忆**：是（首次建立）
**任务**：定义 SOUL、RULES、MEMORY、SKILL 四份 MD 文档
**输出**：`agent/` 目录下四套配置文件
**涉及文件**：
- `agent/SOUL.md`
- `agent/RULES.md`
- `agent/MEMORY.md`
- `agent/SKILL.md`
**待跟进**：按 SKILL 执行首页 SEO 优化、产品页结构化数据

---

### 2026-08-16 · [重构] 静态 HTML → Next.js

**读取记忆**：是
**任务**：检查生产环境，将 5 页静态 HTML 重构为 Next.js App Router，适配 Vercel 部署
**输出**：
- Next.js 15 + Tailwind 4 + TypeScript 项目
- 5 个页面路由：`/`, `/products`, `/solutions`, `/news`, `/contact`
- 共享组件 Header / Footer / FloatingActions
- SEO：metadata、sitemap、robots、Organization JSON-LD
- `vercel.json` 新加坡区域配置
**涉及文件**：`src/**`, `package.json`, `vercel.json`, `README.md`
**环境**：Node v24.16.0, npm 11.13.0, `npm run build` 通过
**待跟进**：Vercel 部署、表单 API、产品页 Product Schema

---

### 2026-06-16 · [集成] Supabase 表单对接

**读取记忆**：是
**任务**：将 `/contact` 与 `/solutions` 页面的 B2B 表单对接 Supabase 数据存储
**输出**：
- 安装 `@supabase/supabase-js`
- `src/lib/supabase.ts`：服务端客户端工厂（Service Role 优先，回退 Anon，未配置时返回 null）
- `src/app/api/inquiries/route.ts`：POST 写入 `inquiries` 表（字段校验 + 邮箱校验 + 错误处理）
- `src/components/forms/`：`ContactForm`、`ConsultationForm`（客户端组件，含 loading/success/error 状态）、`useInquirySubmit`（共享提交 Hook）
- `supabase/schema.sql`：`inquiries` 建表 + RLS 策略
- `.env.example`、`README.md` 补充配置说明
**涉及文件**：`package.json`, `src/lib/supabase.ts`, `src/app/api/inquiries/route.ts`, `src/components/forms/*`, `src/app/contact/page.tsx`, `src/app/solutions/page.tsx`, `supabase/schema.sql`, `.env.example`, `README.md`
**验证**：`npm run build` 通过；API 校验分支（缺少字段 400、Supabase 未配置 500）已实测
**进展**：
- 用户提供 Supabase 项目（URL + Anon JWT），已写入 `.env.local`（JWT 解码确认 role=anon，放入 `NEXT_PUBLIC_SUPABASE_ANON_KEY`；`SUPABASE_SERVICE_ROLE_KEY` 留空，代码自动回退 Anon Key）
- Dev 服务器（3001）实测表单提交 → API → Supabase 写入成功（返回 `{"ok":true}`），证明 `inquiries` 表已存在且匿名插入策略生效
**待跟进**：
- 清理 Supabase 中的测试记录（email: test@acme.vn）
- 若需绕过 RLS 写入或未来邮件通知，可补 `SUPABASE_SERVICE_ROLE_KEY`
- 表结构变更时同步调整 API Route

---

### 2026-06-16 · [重构] 整体架构调整 + 首页界面 + 产品页 Banner

**读取记忆**：是
**任务**：
- 整体架构调整：将单一首页拆分为模块化区块组件
- 增加首页界面：新增数据栏、旗舰产品展示、方案预览、资讯预览
- 增加产品页 Banner：为 /products 增加全幅 Hero Banner

**输出**：
- 共享区块：`PageBanner`（子页横幅）、`SectionHeading`、`StatsBar`（数据栏）、`CtaBanner`
- 首页区块：`HomeHero`、`CategoryShowcase`、`FeaturedProducts`、`SolutionsPreview`、`WhyChooseUs`、`InsightsPreview`
- 首页 `/`：重新组装为 8 个区块（Hero → Stats → 分类 → 旗舰产品 → 方案 → 优势 → 资讯 → CTA）
- `/products`：新增全幅 Banner + 6 个产品卡片（扩充数据至 3 品类）
- `/news`：补齐空页面（Banner + 精选 + 卡片网格 + CTA）
- `/solutions`：统一接入 `PageBanner` + `CtaBanner`
**涉及文件**：
- `src/components/sections/*`（4 个新组件）
- `src/components/home/*`（6 个新组件）
- `src/app/page.tsx`、`src/app/products/page.tsx`、`src/app/news/page.tsx`、`src/app/solutions/page.tsx`
- `src/lib/data/products.ts`、`README.md`
**待跟进**：产品详情页、表单后端接入、越南语 CTA 覆盖率检查
