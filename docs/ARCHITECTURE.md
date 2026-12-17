# 架构与数据模型

## 当前架构

```text
Next.js App Router
  └── src/app/page.tsx (路由入口)
       └── src/components/memoryjar-app.tsx (交互、视图、业务状态)
            └── 浏览器 localStorage (memoryjar.memories.v1)

src/app/globals.css：原创设计变量、玻璃罐、布局、响应式样式
```

当前没有 API、Repository、服务端、数据库或对象存储；浏览器本地数据是单设备演示实现，不能视为可靠云端备份。

## 本地数据结构

回忆对象包含 `id`、`title`、`content`、`date`、`mood`、`tags`、`favorite`、`color` 和可选 `deletedAt`。回收站通过软删除时间标记实现。示例数据与用户数据使用同一结构，首次生成并存储在当前浏览器。

备份 JSON 顶层结构：

```json
{
  "format": "memoryjar-local-backup",
  "version": 1,
  "exportedAt": "ISO-8601",
  "memories": []
}
```

导入限制 5 MB / 10,000 条，校验版本、记录字段与长度；按 ID 合并，已存在 ID 不覆盖。尚无媒体文件、加密、校验和或 ZIP。

## 目标服务端演进（未实现）

未来建议拆分 `profiles`、`memories`、`moods`、`tags`、`memory_tags`、`memory_assets`、`time_capsules`、`orders` 等表。所有用户私有资源应绑定不可变的认证用户 ID，通过服务端鉴权与 PostgreSQL RLS 双重隔离。媒体应使用私有对象存储和短期授权 URL。迁移前需要设计冲突处理、数据校验与回滚。
