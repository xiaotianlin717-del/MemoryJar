<div align="center">
  <img src="public/brand/memoryjar-mark.svg" width="88" alt="MemoryJar glass jar mark" />
  <h1>MemoryJar · 把日子，慢慢收藏起来</h1>
  <p><strong>给未来的自己，留下一罐美好。</strong></p>
  <p>A personal digital memory jar for collecting, organizing and revisiting life's precious moments.</p>
  <p>
    <a href="https://github.com/xiaotianlin717-del/MemoryJar"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-MemoryJar-526d57?logo=github"></a>
    <a href="https://github.com/xiaotianlin717-del/MemoryJar/releases/tag/v1.0.0"><img alt="Release" src="https://img.shields.io/badge/Release-v1.0.0-788d79"></a>
    <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16.5.3-black?logo=next.js">
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript">
    <img alt="License" src="https://img.shields.io/badge/License-MIT-788d79.svg">
  </p>
</div>

> **产品状态 / Product status:** This public release is a single-browser local prototype, not a production multi-user SaaS. Memories live in this browser's `localStorage`; there is no account, cloud sync, server database, or encrypted storage. Avoid shared devices and sensitive content, and keep an exported backup.

## 项目截图 · Screenshots

| Desktop · 桌面 | Mobile · 移动端 |
|---|---|
| ![MemoryJar desktop dashboard](docs/screenshots/dashboard-desktop.png) | ![MemoryJar mobile dashboard](docs/screenshots/dashboard-mobile.png) |

Screenshots are from the locally built production app and use sample/demo memories.

## 项目介绍 · About

MemoryJar is a calm, personal space for turning small everyday moments into memories you can revisit. The current release focuses on an original CSS glass jar, a responsive Chinese-language dashboard, and a complete browser-only memory workflow.

MemoryJar 是一个个人数字回忆收藏体验版，围绕“记录生活 → 收藏回忆 → 随机重逢 → 回顾日常”设计。玻璃罐和纸卡由 CSS 原创绘制，示例记录用于首次体验，所有记录只保存在当前浏览器。

## 核心功能 · Features

- **回忆记录** — Create and edit a titled memory with date, mood, tags, and up to 5,000 characters of text.
- **玻璃回忆罐** — A small original CSS illustration responds to the number of saved memories; click it to draw a random memory.
- **Find and revisit** — Search Chinese titles, content, moods, and tags; browse memories grouped by month; favorite and reopen a memory.
- **Recycle bin** — Soft-delete, restore, or permanently remove a memory after confirmation.
- **A little recap** — Local monthly counts, mood distribution, and a 7-day activity chart based only on recorded memories.
- **Portable JSON backup** — Export or import a versioned JSON file. Imports are capped at 5 MB / 10,000 rows, validated, merged by ID, and skip duplicates.
- **Responsive & accessible basics** — Desktop sidebar, mobile bottom navigation, labeled form controls, visible keyboard focus, Escape-to-close dialogs, and `prefers-reduced-motion` support.

## 技术栈 · Tech stack

| Technology | Version | Purpose |
|---|---:|---|
| Next.js | 16.5.3 | App Router, prerendering and production runtime |
| React / React DOM | 19.3.1 | Interactive client experience |
| TypeScript | 5.x | Application type safety |
| Tailwind CSS | 4.3.3 | CSS processing; detailed product styling lives in global CSS |
| ESLint | 9.39.5 | Static lint checks compatible with the installed Next.js ESLint plugins |
| npm | lockfile pinned | Reproducible dependency installation |

Exact resolved dependency versions are recorded in `package-lock.json`. See [technology decisions](DECISIONS.md).

## 系统架构 · Architecture

```mermaid
flowchart LR
  Browser["Browser · React Client"] --> UI["Next.js App Router UI"]
  UI --> Domain["Memory CRUD · search · recap · backup"]
  Domain --> LS["localStorage<br/>memoryjar.memories.v1"]
  Backup["JSON import / export"] <--> Domain
```

This is deliberately a **client-only** architecture. There is no API or server-side database yet. The future server architecture, authentication, PostgreSQL/RLS, private object storage, and migration plan are proposals—not included or enabled in this release. See [architecture notes](docs/ARCHITECTURE.md).

## 项目结构 · Project structure

```text
src/
  app/
    globals.css       Design tokens, responsive styles and original jar illustration
    layout.tsx        Chinese root layout and metadata
    page.tsx          Home route
  components/
    memoryjar-app.tsx Local-first interactive app and memory workflows
public/
  brand/              Original SVG brand mark
docs/
  screenshots/        Production-build desktop and mobile screenshots
  csdn/               Publication-ready article draft and truthful series roadmap
  API.md              Current API status (no API routes in this release)
  ARCHITECTURE.md     Implemented architecture and future schema proposal
  ERD.md              Future PostgreSQL model sketch (not a migration)
  DEPLOYMENT.md       Local production and optional preview guidance
  PRD.md              Product scope
  SECURITY.md         Privacy and security boundaries
.github/workflows/ci.yml  GitHub Actions lint, typecheck and production build
```

## 数据存储 · Data model

There is **no SQL database or database migration** in this release. One browser storage key, `memoryjar.memories.v1`, stores records with `id`, `title`, `content`, `date`, `mood`, `tags`, `favorite`, `color`, and optional `deletedAt`. A first visit seeds five clearly labeled example memories. Clearing browser site data can erase user-created records.

Import/export envelope: `format: "memoryjar-local-backup"`, `version: 1`, `exportedAt`, `memories`. The future PostgreSQL entities and ownership model are documented as a proposal in [architecture notes](docs/ARCHITECTURE.md); they are not implemented.

## 本地运行 · Getting started

Requirements: Node.js **20.9+** and npm. The verified development environment used Node.js 24.22.1 and npm 11.19.1.

```powershell
git clone https://github.com/xiaotianlin717-del/MemoryJar.git
cd MemoryJar
npm ci
npm run dev
```

Open the localhost URL printed by Next.js (usually `http://localhost:3000`). No external account, database, API key, or `.env` file is required. [.env.example](.env.example) contains no secrets; the current app has no environment variables.

## 验证与测试 · Validation

```powershell
npm run lint
npm run typecheck
npm run build
npm start
npm audit --registry=https://registry.npmjs.org
```

The current CI is configured to run lint, TypeScript checking, and the production build. There is not yet a unit, integration, or automated E2E test suite; real-browser checks were performed during development and are summarized in [PROJECT_STATUS.md](PROJECT_STATUS.md). Do not interpret those checks as multi-user or production security testing.

## 部署 · Deployment

Run the production build locally with `npm run build` followed by `npm start`. An optional Vercel preview can deploy this standard Next.js app without secrets or a database, but **no public deployment has been configured or verified**. Do not collect production memories until server-side accounts, authorization, durable backups, and privacy controls exist. See [deployment guide](docs/DEPLOYMENT.md).

## 安全与隐私 · Security & privacy

- Data stays in this browser; `localStorage` is not encrypted and is not isolated between people sharing a browser profile.
- Do not save sensitive personal content on a shared or untrusted device. Store JSON backups securely.
- Input lengths and backup shapes are checked, text is rendered as text rather than injected HTML, and permanent deletion asks for confirmation.
- No remote AI, analytics, image hosting, or payment provider is integrated.
- Known limitations and the production launch checklist are in [SECURITY.md](SECURITY.md) and [docs/SECURITY.md](docs/SECURITY.md). To report a concern, use [GitHub Security Advisories](https://github.com/xiaotianlin717-del/MemoryJar/security/advisories).

## 开发路线 · Roadmap

- [x] Local-first responsive dashboard and original CSS jar
- [x] Memory capture/edit, favorites, search, timeline, random draw and recycle bin
- [x] Local recap and JSON backup import/export
- [x] Lint / type-check / production-build CI
- [ ] Server-side identity, durable database, row-level ownership and account export/delete
- [ ] Private photo storage, time capsules, richer reports and image/PDF exports
- [ ] Optional AI with explicit consent and a privacy-reviewed provider
- [ ] Automated unit/integration/E2E/security suites, then public deployment after review

Additional ideas are tracked in [TASKS.md](TASKS.md). Future work does not imply the feature exists today.

## License & attribution

The project is released under the [MIT License](LICENSE). Third-party notices and limitations are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). MemoryJar name/trademark clearance has not been performed.

## 作者与项目链接 · Author & links

- Author: [Pintian Lin · GitHub](https://github.com/xiaotianlin717-del)
- Source: [github.com/xiaotianlin717-del/MemoryJar](https://github.com/xiaotianlin717-del/MemoryJar)
- Release: [v1.0.0 · local-first prototype](https://github.com/xiaotianlin717-del/MemoryJar/releases/tag/v1.0.0)
- CSDN article drafts and actual publication status: [article index](docs/csdn/README.md).

---

Made with care for the small things worth remembering.
愿每一份温暖，都有自己的位置。
