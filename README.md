
<div align="center">
  <img src="public/brand/memoryjar-mark.svg" width="88" alt="MemoryJar 品牌标志" />
  <h1>MemoryJar · 个人数字回忆收藏罐</h1>
  <p><strong>把日子，慢慢收藏起来。</strong></p>
  <p>给未来的自己，留下一罐美好。</p>
  <p>
    <a href="https://github.com/xiaotianlin717-del/MemoryJar"><img alt="项目仓库" src="https://img.shields.io/badge/GitHub-MemoryJar-526d57?logo=github"></a>
    <a href="https://github.com/xiaotianlin717-del/MemoryJar/releases/tag/v1.0.0"><img alt="发布版本" src="https://img.shields.io/badge/Release-v1.0.0-788d79"></a>
    <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16.5.3-black?logo=next.js">
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript">
    <img alt="MIT 开源协议" src="https://img.shields.io/badge/License-MIT-788d79.svg">
  </p>
</div>

## 一、项目介绍

MemoryJar 是一个基于 Next.js 和 TypeScript 开发的个人数字回忆收藏平台，旨在帮助用户记录生活中的珍贵瞬间，并通过具有仪式感的交互方式重新发现过去的美好回忆。

项目以情绪价值和个人生活记录为切入点，将传统日记、数字收藏、随机回忆和数据可视化相结合，提供温暖、轻盈且具有独立品牌特色的产品体验。

核心产品理念：

**记录生活 → 收藏回忆 → 随机重逢 → 回顾日常**

当前版本为 V1.0.0 本地体验版，采用浏览器本地存储方案，支持独立运行、回忆管理和数据备份。

## 二、项目展示

| 桌面端 | 移动端 |
|---|---|
| ![桌面端工作台](docs/screenshots/dashboard-desktop.png) | ![移动端工作台](docs/screenshots/dashboard-mobile.png) |

以上截图来自实际生产构建环境，展示内容采用项目示例数据。

## 三、核心功能

| 功能模块 | 功能介绍 | 完成状态 |
|---|---|---|
| 回忆记录 | 支持标题、正文、日期、心情和标签 | 已实现 |
| 玻璃回忆罐 | 原创 CSS 玻璃罐与回忆纸卡展示 | 已实现 |
| 随机抽取 | 随机开启一段历史回忆 | 已实现 |
| 回忆编辑 | 修改已有回忆及相关信息 | 已实现 |
| 心情系统 | 记录不同的生活心情 | 已实现 |
| 标签系统 | 使用自定义标签管理回忆 | 已实现 |
| 收藏系统 | 收藏具有特殊意义的回忆 | 已实现 |
| 回忆搜索 | 支持中文标题、正文、心情和标签搜索 | 已实现 |
| 回忆时间轴 | 按月份浏览历史回忆 | 已实现 |
| 回收站 | 支持删除、恢复和永久删除 | 已实现 |
| 月度回顾 | 展示回忆数量、心情分布和记录趋势 | 已实现 |
| 数据备份 | 支持 JSON 文件导入与导出 | 已实现 |
| 响应式布局 | 适配桌面端与移动端 | 已实现 |

### 3.1 回忆记录

用户可以创建专属回忆，填写回忆标题、正文、日期、心情以及自定义标签。

单条回忆支持最多 5000 个字符，满足日常生活记录需求。

### 3.2 原创玻璃回忆罐

玻璃回忆罐是 MemoryJar 的核心品牌交互。

- 使用 CSS 实现玻璃质感、光影及纸卡效果。
- 根据回忆数量动态展示收藏状态。
- 支持点击回忆罐随机抽取历史记录。
- 通过原创视觉设计增强数字收藏的仪式感。

### 3.3 随机回忆与时间轴

- 从已有回忆中随机抽取一段记录。
- 按月份组织和浏览历史回忆。
- 支持收藏、搜索和重新阅读。
- 通过时间轴回顾个人生活经历。

### 3.4 数据可视化

基于实际回忆记录生成：

- 月度回忆数量。
- 收藏数量。
- 心情分布。
- 最近七天记录趋势。

帮助用户直观了解自己的生活记录情况。

### 3.5 数据备份与恢复

支持标准 JSON 文件导入和导出。

- 备份版本管理。
- 数据结构校验。
- 最大 5 MB 导入文件限制。
- 最多 10000 条导入记录。
- 基于记录 ID 合并数据。
- 自动跳过重复记录。

## 四、技术栈

| 技术 | 版本 | 主要用途 |
|---|---|---|
| Next.js | 16.5.3 | Web 应用框架、App Router、生产构建 |
| React / React DOM | 19.3.1 | 用户界面与交互逻辑 |
| TypeScript | 5.x | 静态类型检查与代码维护 |
| Tailwind CSS | 4.3.3 | 样式处理与页面布局 |
| CSS | CSS3 | 原创玻璃罐、动画与响应式设计 |
| localStorage | 浏览器原生 API | 本地数据持久化 |
| ESLint | 9.39.5 | 代码规范与质量检查 |
| npm | 锁定依赖版本 | 依赖管理 |
| GitHub Actions | CI | 持续集成与构建验证 |

具体依赖版本见 `package-lock.json`。

技术选型与开发决策见 [技术决策文档](DECISIONS.md)。

## 五、系统架构

```mermaid
flowchart LR
    A["用户浏览器"] --> B["React 交互界面"]
    B --> C["Next.js App Router"]
    C --> D["回忆业务逻辑"]
    D --> E["回忆增删改查"]
    D --> F["搜索与收藏"]
    D --> G["统计与随机抽取"]
    E --> H["localStorage 本地存储"]
    F --> H
    G --> H
    I["JSON 数据备份"] <--> D
```

当前版本采用客户端应用架构，主要业务逻辑与数据管理均在浏览器中完成。

架构设计目标：

- 降低项目运行门槛。
- 提供轻量化部署体验。
- 实现本地数据持久化。
- 保持清晰的工程结构。
- 为后续服务端架构扩展预留空间。

后续规划包括 PostgreSQL 数据库、用户身份认证、行级权限控制和私有对象存储。

详细设计见 [系统架构文档](docs/ARCHITECTURE.md)。

## 六、项目目录

```text
MemoryJar/
├── src/
│   ├── app/
│   │   ├── globals.css          # 全局样式、主题和动画
│   │   ├── layout.tsx           # 全局布局与页面元信息
│   │   └── page.tsx             # 应用首页
│   └── components/
│       └── memoryjar-app.tsx    # 核心业务组件
│
├── public/
│   └── brand/                   # 原创品牌标志
│
├── docs/
│   ├── screenshots/            # 项目运行截图
│   ├── csdn/                    # CSDN 技术文章
│   ├── API.md                   # 接口状态说明
│   ├── ARCHITECTURE.md          # 系统架构设计
│   ├── ERD.md                   # 后续数据库设计
│   ├── DEPLOYMENT.md            # 部署指南
│   ├── PRD.md                   # 产品需求文档
│   └── SECURITY.md              # 安全与隐私说明
│
├── .github/
│   └── workflows/
│       └── ci.yml               # 持续集成配置
│
├── .env.example                 # 环境变量示例
├── AGENTS.md                    # 开发协作规范
├── CHANGELOG.md                 # 项目更新日志
├── DECISIONS.md                 # 技术决策记录
├── PROJECT_STATUS.md            # 项目开发状态
├── TASKS.md                     # 开发任务清单
├── SECURITY.md                  # 项目安全政策
├── THIRD_PARTY_NOTICES.md       # 第三方依赖声明
├── LICENSE                      # MIT 开源协议
├── package.json                 # 项目依赖配置
├── package-lock.json            # 依赖版本锁定
└── README.md                    # 项目说明文档
```

## 七、数据存储设计

当前版本采用浏览器 `localStorage` 实现回忆数据持久化。

存储键：

```text
memoryjar.memories.v1
```

### 7.1 回忆数据结构

| 字段 | 说明 |
|---|---|
| id | 回忆唯一标识 |
| title | 回忆标题 |
| content | 回忆正文 |
| date | 回忆日期 |
| mood | 心情类型 |
| tags | 标签列表 |
| favorite | 收藏状态 |
| color | 卡片颜色 |
| deletedAt | 删除时间，可选 |

首次访问应用时，系统会初始化五条示例回忆，帮助用户快速体验产品。

### 7.2 数据备份结构

JSON 备份包含以下字段：

| 字段 | 说明 |
|---|---|
| format | 备份格式标识 |
| version | 备份格式版本 |
| exportedAt | 导出时间 |
| memories | 回忆数据列表 |

当前备份格式为 `memoryjar-local-backup`，版本为 `1`。

### 7.3 后续数据库规划

计划引入 PostgreSQL，实现：

- 用户信息管理。
- 回忆数据管理。
- 标签关联。
- 图片资源管理。
- 用户数据权限隔离。
- 跨设备数据同步。

相关方案目前处于架构规划阶段，详见 [数据库设计文档](docs/ERD.md)。

## 八、本地运行教程

### 8.1 环境要求

- Node.js 20.9 或以上版本。
- npm 包管理器。
- Git。

项目开发验证环境：

- Node.js 24.22.1
- npm 11.19.1

### 8.2 克隆项目

```bash
git clone https://github.com/xiaotianlin717-del/MemoryJar.git
```

### 8.3 进入项目目录

```bash
cd MemoryJar
```

### 8.4 安装项目依赖

```bash
npm ci
```

### 8.5 启动开发环境

```bash
npm run dev
```

浏览器访问 Next.js 输出的本地地址，默认地址为：

```text
http://localhost:3000
```

当前版本可直接运行，外部账号、数据库及 API Key 均为后续扩展配置。

## 九、项目测试与验证

### 9.1 代码规范检查

```bash
npm run lint
```

### 9.2 TypeScript 类型检查

```bash
npm run typecheck
```

### 9.3 生产环境构建

```bash
npm run build
```

### 9.4 启动生产环境

```bash
npm start
```

### 9.5 依赖安全检查

```bash
npm audit --registry=https://registry.npmjs.org
```

### 9.6 验证结果

| 验证项目 | 当前状态 |
|---|---|
| ESLint 检查 | 已通过 |
| TypeScript 类型检查 | 已通过 |
| 生产环境构建 | 已通过 |
| 本地生产环境启动 | 已通过 |
| 回忆新增与保存 | 已验证 |
| 回忆搜索 | 已验证 |
| 随机抽取 | 已验证 |
| 回收站与恢复 | 已验证 |
| JSON 导入及去重 | 已验证 |
| 桌面端布局 | 已验证 |
| 移动端响应式布局 | 已验证 |

GitHub Actions 已配置代码规范检查、类型检查及生产构建流程。

单元测试、集成测试、自动化 E2E 测试和多用户安全测试属于后续建设范围。

详细验证记录见 [项目开发状态](PROJECT_STATUS.md)。

## 十、项目部署

当前版本支持本地生产环境运行：

```bash
npm ci
npm run build
npm start
```

项目采用标准 Next.js 工程结构，可扩展至 Vercel 等部署平台。

公网部署目前处于待配置和验证阶段。

详细说明见 [项目部署指南](docs/DEPLOYMENT.md)。

## 十一、安全与隐私

MemoryJar 重视用户个人回忆及数据安全。

当前版本实现：

- 浏览器本地数据存储。
- 输入长度限制。
- 数据结构校验。
- JSON 备份验证。
- 重复数据处理。
- 永久删除二次确认。
- 安全的文本渲染方式。

使用注意事项：

- 当前数据保存在浏览器本地存储中，采用未加密存储方式。
- 同一浏览器用户配置下的使用者共享本地数据。
- 清理浏览器站点数据可能导致回忆丢失。
- 建议定期导出 JSON 备份并妥善保存。
- 建议在个人可信设备上使用，避免存储高度敏感的个人信息。

服务端身份认证、云端同步、数据库权限和加密存储属于后续生产版本的建设范围。

详细说明：

- [项目安全政策](SECURITY.md)
- [安全与隐私设计](docs/SECURITY.md)

安全问题反馈：[GitHub Security Advisories](https://github.com/xiaotianlin717-del/MemoryJar/security/advisories)。

## 十二、项目技术亮点

### 12.1 本地优先架构

利用浏览器原生存储能力实现轻量化数据持久化，降低应用运行与环境配置成本。

### 12.2 原创 CSS 视觉设计

通过 CSS 实现玻璃罐、纸质回忆卡片、光影效果及交互反馈，形成独立的产品视觉风格。

### 12.3 TypeScript 类型安全

使用 TypeScript 管理业务数据结构、组件属性和交互逻辑，提高代码可维护性。

### 12.4 响应式交互体验

桌面端采用侧边导航，移动端采用底部导航，适配不同屏幕尺寸。

### 12.5 数据可迁移设计

采用具有版本标识的 JSON 备份格式，实现数据导入、导出、校验和重复记录处理。

### 12.6 持续集成

通过 GitHub Actions 配置自动化代码检查和生产构建流程，为项目持续迭代提供工程基础。

## 十三、开发路线图

### V1.0：本地体验版

- [x] 原创品牌视觉
- [x] 响应式个人工作台
- [x] 回忆创建与编辑
- [x] 玻璃回忆罐
- [x] 随机回忆抽取
- [x] 心情与标签
- [x] 搜索与收藏
- [x] 回忆时间轴
- [x] 回收站
- [x] 月度回顾
- [x] JSON 数据备份与恢复
- [x] GitHub Actions CI 配置

### V2.0：全栈服务版（规划）

- [ ] 用户注册与登录
- [ ] PostgreSQL 数据库
- [ ] 服务端 API
- [ ] 用户权限隔离
- [ ] 私有图片存储
- [ ] 跨设备数据同步
- [ ] 自动化测试体系
- [ ] 公网部署

### V3.0：智能回忆版（规划）

- [ ] 时间胶囊
- [ ] 历史上的今天
- [ ] AI 回忆摘要
- [ ] AI 月度总结
- [ ] AI 年度总结
- [ ] PNG 回忆卡片导出
- [ ] PDF 专属回忆册
- [ ] 个性化主题系统

详细开发任务见 [TASKS.md](TASKS.md)。

## 十四、项目文档

| 文档 | 内容 |
|---|---|
| [PRD.md](docs/PRD.md) | 产品需求与功能设计 |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | 系统架构设计 |
| [ERD.md](docs/ERD.md) | 后续数据库关系设计 |
| [API.md](docs/API.md) | 当前接口状态 |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md) | 项目部署教程 |
| [SECURITY.md](docs/SECURITY.md) | 安全与隐私设计 |
| [DECISIONS.md](DECISIONS.md) | 技术选型与决策 |
| [PROJECT_STATUS.md](PROJECT_STATUS.md) | 项目进度与验证记录 |
| [CHANGELOG.md](CHANGELOG.md) | 版本更新日志 |

## 十五、开源协议

本项目采用 [MIT License](LICENSE) 开源协议。

欢迎学习、研究、使用以及参与项目改进。

第三方依赖及授权说明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

MemoryJar 品牌名称的商标核查属于正式商业化前的准备事项。

## 十六、作者与项目链接

- 项目作者：[Pintian Lin](https://github.com/xiaotianlin717-del)
- GitHub：[MemoryJar 项目仓库](https://github.com/xiaotianlin717-del/MemoryJar)
- 发布版本：[MemoryJar V1.0.0](https://github.com/xiaotianlin717-del/MemoryJar/releases/tag/v1.0.0)
- CSDN 技术文章：[文章目录及发布状态](docs/csdn/README.md)

欢迎通过 Issue 分享建议，通过 Pull Request 参与项目建设。

如果你喜欢这个项目，欢迎点亮 Star。

---

<div align="center">
  <strong>MemoryJar · 把日子，慢慢收藏起来。</strong>
  <p>愿每一份温暖，都有自己的位置。</p>
</div>
