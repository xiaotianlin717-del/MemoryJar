<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## MemoryJar project notes

- The current app is a local-only, single-browser prototype. Do not describe it as a production multi-user service.
- Do not add remote AI, storage, analytics, payment, or user data transfer without an explicit privacy and authorization review.
- Preserve `memoryjar.memories.v1`; when changing the persisted schema, add a versioned migration and avoid overwriting unknown/corrupt data.
- Keep user-provided memory text rendered as text, not injected HTML.
- Run `npm run lint`, `npm run typecheck`, and `npm run build` after app changes.
- Keep feature and deployment claims in `PROJECT_STATUS.md` aligned with what was actually tested.
