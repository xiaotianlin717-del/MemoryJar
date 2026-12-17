# 浏览器端 JSON 回忆备份：格式校验、合并与重复 ID 处理

> **基于真实代码：** 本文描述 MemoryJar v1 本地体验版的 JSON 导入/导出。它不是加密备份，也不包含照片或 ZIP 文件。源码：[src/components/memoryjar-app.tsx](https://github.com/xiaotianlin717-del/MemoryJar/blob/main/src/components/memoryjar-app.tsx)。

## 摘要

当一款浏览器端记录工具把用户数据存在 `localStorage` 时，备份不是“以后再说”的功能：用户清理浏览器资料时，本地记录可能一起消失。本文介绍 MemoryJar 实际实现的 JSON 备份格式、导入前校验和按记录 ID 合并。当前版本不把 JSON 叫作云同步，也不声称有加密或数据库事务。

## 1. 本地数据与风险

MemoryJar 将回忆写入 `memoryjar.memories.v1`。优点是没有服务器账号和第三方上传流程；缺点是数据跟当前浏览器配置文件绑定，清理站点数据可能丢失记录，`localStorage` 本身也未加密。

所以界面明确告诉用户保存位置和风险，并提供明文 JSON 导出。备份文件可能包含个人回忆正文，下载后应当由用户安全保管。

## 2. 备份格式

备份使用格式名和版本号，让未来修改结构时可以拒绝未知格式，而不是尝试性写入：

```json
{
  "format": "memoryjar-local-backup",
  "version": 1,
  "exportedAt": "2026-12-17T00:00:00.000Z",
  "memories": [
    {
      "id": "generated-uuid",
      "title": "傍晚的风刚刚好",
      "content": "今天路过河边，天边有一点点粉。",
      "date": "2026-12-17",
      "mood": "平静",
      "tags": ["日常", "散步"],
      "favorite": false,
      "color": "sand"
    }
  ]
}
```

正文按文本存储，导入后在 React 中仍作为文本展示，而不是被解释为 HTML。

## 3. 逐条校验而不是直接 JSON.parse 后覆盖

格式判断要求 `format`、`version` 和数组结构一致，并对回忆记录数设置 10,000 条上限。回忆字段还验证长度、日期格式、标签类型、最多 8 个标签、颜色白名单和可选删除时间。

核心实现采用类型守卫：

```ts
function isBackup(value: unknown): value is {
  format: string;
  version: number;
  memories: Memory[];
} {
  if (typeof value !== "object" || value === null) return false;
  const backup = value as Record<string, unknown>;
  return backup.format === "memoryjar-local-backup" &&
    backup.version === 1 &&
    Array.isArray(backup.memories) &&
    backup.memories.length <= 10000 &&
    backup.memories.every(isMemory);
}
```

导入文件还限制在 5 MB 以内。任何 JSON 解析或 schema 检查失败都会显示错误状态，不执行部分写入。注意，前端校验仅能减少意外错误；将来服务端 API 仍必须独立验证所有数据。

## 4. 合并规则：已存在 ID 不覆盖

导入与当前本地记录合并：

```ts
const existingIds = new Set(memories.map((memory) => memory.id));
const seenIds = new Set<string>();
const additions = parsed.memories.filter((memory) => {
  if (existingIds.has(memory.id) || seenIds.has(memory.id)) return false;
  seenIds.add(memory.id);
  return true;
});
setMemories((current) => [...additions, ...current]);
```

结果提示新增条数与跳过的重复记录数。这里选择“跳过，不覆盖”是为了保护当前记录；这不是双向同步，也不解决设备之间对同一回忆编辑的冲突。

## 5. 导出

导出将整个 `memories` 数组序列化为 JSON Blob，再使用浏览器下载：

```ts
const blob = new Blob([JSON.stringify(payload, null, 2)], {
  type: "application/json",
});
const url = URL.createObjectURL(blob);
const anchor = document.createElement("a");
anchor.href = url;
anchor.download = `memoryjar-backup-${localDate()}.json`;
anchor.click();
URL.revokeObjectURL(url);
```

数据对象里包含回收站记录，所以用户导出后可以保留这部分内容。当前备份没有照片、缩略图或 ZIP，且没有导入结果文件。

## 6. 手动验证流程

本次开发在真实浏览器手动验证了：

1. 导入一个符合格式的 JSON 文件，出现新增成功反馈；
2. 再导入相同文件，显示新增 0 条并跳过 1 条重复 ID；
3. 把验收记录移入回收站并永久删除；
4. 检查 `localStorage` 后确认验收数据已清理。

仓库自动化 CI 目前覆盖 `lint`、TypeScript 检查和 production build；JSON 导入尚没有单元或 E2E 自动化测试，请不要把手动验收说成自动测试。

## 7. 使用与安全提醒

- 导出 JSON 是未加密的明文文件。
- 不要把私人备份上传到公开仓库、工单或聊天。
- 清除浏览器站点数据前先下载备份。
- 只有信任该备份来源时才导入；限制体积不等于验证来源可信。
- 未来做云端恢复前，还需认证、用户所有权校验、事务/批次策略、资产关系检查与审计。

## 运行和源码

```powershell
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
```

完整实现：[MemoryJar GitHub repository](https://github.com/xiaotianlin717-del/MemoryJar)，详见 `exportBackup`、`importBackup`、`isBackup` 与 `isMemory`。

## 本章总结

一个可信的本地 JSON 恢复流程，需要版本标记、结构校验、资源限制和明确的合并政策。MemoryJar 选择限制大小/数量、完整验证后按 ID 跳过重复项；数据仍只是保存在当前浏览器，不具备云备份与加密保护。

## 下一篇预告

后续主题要依据真实实现逐篇更新。本项目尚未实现数据库/RLS、账号系统、云端文件存储或自动化 E2E 测试，因此不会把这些规划写成已完成的实践教程。
