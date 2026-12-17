# MemoryJar：从零开发一个精致的个人数字回忆收藏平台

> **项目状态说明：** 本文记录的是已经完成的 MemoryJar 浏览器端本地体验版，不是已经完成的生产 SaaS。当前没有后端、账号系统、数据库、RLS、图片上传、AI、PDF、支付或公网演示站。项目技术结果和测试结论以仓库中的实际代码为准。

## 文章摘要

我们每天都会遇见一些很小的事情：一阵刚刚好的晚风、一句被记住的话、一顿认真吃完的晚餐。MemoryJar 想把这些瞬间收进一个属于自己的“回忆罐”。

这篇文章从产品取舍开始，介绍如何用 Next.js App Router、React、TypeScript 和 CSS 做出一个可运行的个人回忆记录体验：响应式工作台、原创玻璃罐插画、回忆编辑、心情与标签、收藏、搜索、按月时间轴、随机抽取、回收站，以及本地 JSON 备份导入/导出。重点也包括坦诚说明 localStorage 的边界——原型可以独立运行，但它不是云端持久化或多用户隐私系统。

- 源码仓库：[github.com/xiaotianlin717-del/MemoryJar](https://github.com/xiaotianlin717-del/MemoryJar)
- 桌面体验截图：`docs/screenshots/dashboard-desktop.png`
- 移动体验截图：`docs/screenshots/dashboard-mobile.png`
- 产品运行状态、技术版本和验证记录：`PROJECT_STATUS.md`

## 1. 为什么做 MemoryJar

很多记录产品都把“持续写”作为前提，而我想先把第一次记录变得轻一点：今天一件小事，也值得被认真保存。产品主张是“把值得记住的瞬间，收藏成未来可以打开的礼物。”

当前版本优先验证三个问题：

1. 用户是否能一眼理解一个“回忆罐”是什么。
2. 是否可以快速创建并再次找回一段回忆。
3. 不依赖第三方账号和云服务，能否先交付一个本机可运行、实际可操作的体验。

因此，这一版明确选择本地体验，而不是模拟一套并不存在的后端。

## 2. 功能范围：已实现与未实现

| 模块 | 本地体验版状态 |
|---|---|
| 中文响应式个人工作台 | 已实现 |
| CSS 原创玻璃回忆罐 | 已实现 |
| 创建、编辑和查看文字回忆 | 已实现 |
| 心情、标签、收藏、搜索 | 已实现 |
| 按月分组的时间轴、随机抽取 | 已实现 |
| 软删除、恢复、确认后永久删除 | 已实现 |
| 本月统计、心情分布、7 天图表 | 已实现 |
| JSON 备份导入与导出 | 已实现；导入大小/条数限制、结构校验、按 ID 跳过重复记录 |
| 用户注册、认证、云同步、PostgreSQL/RLS | 未实现 |
| 图片上传、时间胶囊、AI、PDF、支付 | 未实现 |
| 自动化单元/E2E、安全测试、在线部署 | 未实现 |

第一次打开时会初始化五条示例回忆。它们是演示文案，不是当前用户从服务端同步来的记录。手动记录保存在浏览器 `localStorage`，清除站点数据可能会丢失。

## 3. 技术架构

```mermaid
flowchart LR
  Browser["浏览器"] --> Next["Next.js App Router"]
  Next --> React["React 交互工作台"]
  React --> Logic["回忆 CRUD / 搜索 / 回顾 / 导入导出"]
  Logic --> Local["localStorage<br/>memoryjar.memories.v1"]
```

这份架构图描述的是实际实现。当前没有 API Route Handler、服务端 Service/Repository 层或 SQL 数据库。项目未来可以增加认证和 PostgreSQL，但在权限模型、数据迁移与 RLS 完成前，不应把私人数据放到尚不存在的云端。

### 版本环境

本次开发时验证环境为 Node.js 24.22.1、npm 11.19.1、Next.js 16.5.3、React 19.3.1、Tailwind CSS 4.3.3、ESLint 9.39.5。npm 依赖解析结果记录于 `package-lock.json`。

## 4. 目录怎么组织

```text
src/app/
  layout.tsx          中文 HTML 根布局与 Metadata
  page.tsx            路由入口
  globals.css         设计变量、页面布局、玻璃罐 CSS 绘制
src/components/
  memoryjar-app.tsx   本地应用状态、记录逻辑与交互视图
docs/
  PRD.md              实际产品范围
  ARCHITECTURE.md     当前架构及未来演进说明
  ERD.md              明确标为未来提案的 ER 草图
  SECURITY.md         当前隐私边界
  screenshots/        生产构建的桌面与移动截图
```

目前交互视图集中在 `memoryjar-app.tsx`，适合这个小型原型快速迭代；如果继续扩展，应把领域逻辑、数据持久化和视图拆分为明确模块。

## 5. CSS 如何画出玻璃回忆罐

罐子不依赖外部插画或图片。它由 CSS 伪 3D 透视、半透明背景渐层、内外阴影和少量纸卡层组成：

```css
.glass-jar {
  position: relative;
  width: 165px;
  height: 202px;
  border: 2px solid rgb(162 183 166 / 66%);
  border-top: 0;
  border-radius: 27px 27px 42px 42px;
  background:
    linear-gradient(90deg, rgb(255 255 255 / 78%), rgb(233 244 234 / 22%) 15%,
      rgb(255 255 255 / 12%) 69%, rgb(255 255 255 / 75%)),
    linear-gradient(0deg, rgb(201 221 201 / 36%), rgb(255 255 255 / 49%) 62%);
  box-shadow:
    inset 9px 0 13px rgb(255 255 255 / 82%),
    inset -8px 0 13px rgb(145 172 149 / 12%),
    0 17px 25px rgb(106 125 104 / 12%);
  transform: perspective(450px) rotateY(-7deg);
}
```

盖子、罐口、卡片和高光分别由独立元素完成。回忆数量会显示在罐子徽标，并用最多五张纸卡作为轻量视觉反馈，避免用几百个 DOM 元素代表大量记录。用户开启系统“减少动态效果”后，CSS 动画会明显降低。

完整绘制样式在 `src/app/globals.css` 的 `.glass-jar`、`.jar-lid`、`.jar-card` 和 `.jar-glint`。

## 6. 回忆编辑与数据保存

每条记录采用一个简单的客户端结构：

```ts
type Memory = {
  id: string;
  title: string;
  content: string;
  date: string;
  mood: string;
  tags: string[];
  favorite: boolean;
  color: string;
  deletedAt?: string;
};
```

表单限制标题 80 字、正文 5,000 字、标签最多 8 个；标签以逗号或顿号分隔，写入时去重。回收站通过 `deletedAt` 标记软删除，恢复时清除此字段，永久删除前要求二次确认。

本地存储使用键 `memoryjar.memories.v1`。初始化时会校验数据对象；发现未知/损坏结构时停止自动写入，避免把旧数据静默覆盖。这个浏览器端校验只是体验保护，不是服务端安全验证。

### JSON 备份格式

```json
{
  "format": "memoryjar-local-backup",
  "version": 1,
  "exportedAt": "2026-12-17T00:00:00.000Z",
  "memories": []
}
```

导入文件最大 5 MB、最多 10,000 条；每条数据校验 ID、标题、正文、日期、心情、标签和主题字段，按 ID 与当前数据合并并跳过重复项。此版本只有文本，没有图片资源，也没有 ZIP 打包。

## 7. 隐私与安全：先把边界讲清楚

- 应用不会主动把回忆上传到网络，但 `localStorage` 不是加密保险箱。
- 同一浏览器配置文件可被本机其他使用者或同源脚本访问；共享设备不适合保存私人记录。
- 用户下载的 JSON 是明文文件，应妥善保管。
- 没有登录/多用户/云端，因此也不能宣称已经有 RLS、IDOR 防护或云端用户隔离。
- 代码以 React 文本方式显示回忆，不把回忆内容当 HTML 执行。
- 没有接入 AI、分析、远程图片或支付服务。

将来接入后端需要单独完成身份验证、服务端所有权检查、RLS、私有对象存储、备份与删除闭环、隐私政策及多用户安全测试。

## 8. 真实测试与问题处理

当前仓库能实际运行的自动检查：

```powershell
npm run lint
npm run typecheck
npm run build
npm audit --registry=https://registry.npmjs.org
```

发布准备时，这些命令全部成功；当时 npm 审计显示 0 个已知漏洞。GitHub Actions 执行相同的 lint、类型检查和生产构建。当前没有配置 Vitest、Playwright 测试项目，也未执行 Lighthouse 或多用户安全测试。

另在生产构建启动后用浏览器手动检查了新增、搜索、导入、重复 ID 去重、删除/恢复/永久删除、随机抽取、月度图表，以及 375×812 和 1440×900 两种布局。测试用记录在检查后清理。详细结果请看 `PROJECT_STATUS.md`。

开发时曾遇到两类真实问题：

1. Next.js 静态预渲染不允许客户端首屏直接读取当前时间。把时钟和本地存储初始化推迟到 effect 后，生产构建通过。
2. 中等屏幕 CSS 侧栏样式覆盖了窄屏主内容 margin，导致移动页面横向溢出。通过在窄屏下显式设置 `.app-shell .main-area` 与 `.app-shell .main-content`，并用真实视口宽度复测修复。

## 9. 运行项目

```powershell
git clone https://github.com/xiaotianlin717-del/MemoryJar.git
cd MemoryJar
npm ci
npm run dev
```

生产构建：

```powershell
npm run lint
npm run typecheck
npm run build
npm start
```

当前运行不需要密钥、数据库或 `.env` 设置。更多部署限制见 `docs/DEPLOYMENT.md`。

## 10. 项目截图

### 桌面端工作台

![MemoryJar desktop dashboard](../screenshots/dashboard-desktop.png)

### 移动端工作台

![MemoryJar mobile dashboard](../screenshots/dashboard-mobile.png)

### 回忆罐

![Original CSS glass memory jar](../screenshots/dashboard-desktop.png)

截图来自真实本地生产构建页面，示例回忆内容由项目种子数据提供。移动端与桌面端使用不同浏览器视口生成。

## 11. GitHub 源码与后续规划

- GitHub：[https://github.com/xiaotianlin717-del/MemoryJar](https://github.com/xiaotianlin717-del/MemoryJar)
- 当前发布目标：`v1.0.0` 本地体验版；实际 Release URL 会在 GitHub 发布并验证后补充。
- 没有公网在线演示地址；不要将本机 `localhost` 链接当作公网服务。

后续优先级不是先做 AI 或收费，而是先实现登录、数据库持久化、每个资源的用户所有权校验与 RLS，随后补充私有图片、可恢复备份和端到端安全测试。

## 本章总结

MemoryJar 当前已经是一款能本地运行、能创建并重新找回文字回忆的产品原型；“回忆罐”是由 CSS 绘制而成，而不是现成素材。另一方面，原型的 localStorage 有清晰的容量、设备和保密性局限。把这些已实现与未实现的界线说准确，是继续开发和公开展示的重要部分。

## 下一篇预告

下一篇计划介绍如何将 `.glass-jar`、卡片层次和环境光做成无需图片资源的 CSS 主视觉；主题为后续写作计划，尚未作为独立专题发布。
