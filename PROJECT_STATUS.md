# MemoryJar 项目状态

更新时间：2026-12-17

## 当前交付

已交付可本地启动的 MemoryJar V1 体验版。它是一个浏览器端单用户原型，不是提示词所描述的生产 SaaS，也没有连接认证、数据库、对象存储或支付服务。

### 已实现并验证

- Next.js / React / TypeScript 项目初始化，npm 锁文件已生成。
- 中文响应式工作台、回忆罐原创 CSS 插画和移动端底部导航。
- 浏览器本地回忆 CRUD、收藏、搜索、月份时间轴、随机抽取、回收站恢复及永久删除。
- 基于真实本地数据的本月统计、心情分布与近 7 日图表。
- JSON 备份导入/下载；导入限 5 MB / 10,000 条，结构校验并跳过重复编号；本地数据格式异常时阻止自动覆盖。
- ESLint、TypeScript、Next.js 生产构建通过。
- 在本地浏览器完成新增、保存、搜索、移入回收站、恢复、永久删除流程；测试记录已清理。
- 浏览器端完成 JSON 导入/重复 ID 跳过、月度图表和随机抽取验证；临时验收数据已清理。
- 已保存真实生产构建截图：[桌面端](docs/screenshots/dashboard-desktop.png) 与 [移动端](docs/screenshots/dashboard-mobile.png)。
- GitHub 公共仓库已验证：[源码仓库](https://github.com/xiaotianlin717-del/MemoryJar)，最新本地发布提交 `61ae1d2f5057c17e15f29a80c027840feea60f0c`。
- GitHub `v1.0.0` 已发布并公开验证：[Release](https://github.com/xiaotianlin717-del/MemoryJar/releases/tag/v1.0.0)，附桌面与移动端 PNG。
- GitHub Actions 在该发布提交上的 `main` 与 `v1.0.0` CI 均通过（分别为 runs `50023735421` 和 `50024190879`）；较早的首次运行曾暴露干净检出类型问题，已修复，最新运行通过。

### 尚未实现

邮箱注册/验证/重置、服务端会话、PostgreSQL / Supabase、RLS、私有照片上传、跨设备同步、历史上的今天、时间胶囊、AI、PNG/PDF 导出、订单/支付/权益、管理员后台、自动化测试框架、Docker、CD/部署、完整 API 和正式上线合规审核。GitHub Actions CI 配置已添加，但没有远程仓库可实际触发运行。

## 技术与环境

- Node.js：24.22.1
- npm：11.19.1
- Next.js：16.5.3
- React / React DOM：19.3.1
- TypeScript：package 中为 `^5`
- Tailwind CSS：4.3.3
- ESLint：9.39.5 (compatible with the Next.js ESLint plugins in the lockfile)
- Docker：当前机器未安装
- Git：由脚手架初始化本地 `master` 仓库；未创建远程仓库、未提交变更

## 验证记录

执行环境：Windows，Node.js 24.22.1，npm 11.19.1。

| 命令 / 验证 | 结果 |
|---|---|
| `npm run lint` | 通过 |
| `npm run typecheck`（对应 `npx tsc --noEmit`） | 通过 |
| `npm run build` | 通过；`/` 和 `/_not-found` 静态生成 |
| `.github/workflows/ci.yml` | 已配置 lint、typecheck、build 流水线；未在 GitHub 上实际执行 |
| `npm audit --registry=https://registry.npmjs.org` | 通过；0 个已知漏洞（锁定依赖） |
| `npm audit --omit=dev --registry=https://registry.npmjs.org` | 通过；0 个已知生产依赖漏洞 |
| 浏览器端本地回忆新增与保存 | 通过；记录写入浏览器存储 |
| 浏览器端关键词搜索 | 通过；可定位新增记录 |
| 浏览器端回收站恢复及永久删除 | 通过；验收记录已清理 |
| 浏览器端备份导入、重复 ID 去重 | 通过；验收记录已清理 |
| 浏览器端月度图表、随机回忆弹窗 | 通过；显示 7 个周趋势数据点 |
| 生产构建启动与浏览器烟雾检查 | 通过；`http://127.0.0.1:3002`，浏览器 page error 为 0 |
| 响应式布局溢出检查 | 375×812 与 1440×900 均无横向溢出 |
| 自动化单元 / E2E / 安全测试 | 未配置、未执行 |
| Lighthouse / 1000 条数据性能测试 | 未执行 |
| 多用户隔离 / 生产环境安全测试 | 未执行；当前没有服务端 |
| CSDN 公开文章 | 尚未发布；官方创作入口要求登录，当前浏览器无已登录会话 |

开发服务器当时使用 `http://127.0.0.1:3001`，生产构建服务使用 `http://127.0.0.1:3002`；端口 3000 被其他进程占用。该其他进程不属于本项目，本次未修改或停止。桌面和移动端实际浏览器截图已在验收过程中检查。

## 发布渠道

- GitHub 仓库：公开，`main` 分支，CI 通过。
- GitHub Release：`v1.0.0`，Release 与桌面/移动截图 assets 已公开。
- CSDN：三篇真实范围文章草稿保存在 `docs/csdn/`；需用户在 CSDN 官方页面登录后才能执行创作/发布。未提交或展示任何账号凭据。
- 在线演示：未部署；当前只有本地运行方式。

## 发布阻塞项

上线前必须先确定后端与部署环境，补上认证、数据所有权/RLS、备份与删除策略、图片私有存储、安全测试、隐私政策及目标市场合规核查。GitHub 仓库和在线服务需账号授权及环境密钥，本次未创建或部署。
