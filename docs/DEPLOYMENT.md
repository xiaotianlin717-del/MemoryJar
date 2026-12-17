# Deployment guide

## Run locally

Requirements: Node.js 20.9+, npm, and no external services.

```powershell
npm ci
npm run lint
npm run typecheck
npm run build
npm start
```

By default Next.js serves the production build at `http://localhost:3000`. To select another port, set `PORT` for `next start`.

## Optional hosted preview

The app is a standard Next.js project and can be imported into a hosting provider such as Vercel for a **demo preview**. No environment variables or database are needed. Configure the framework as Next.js and use the repository's build command, `npm run build`.

No hosting account was provided or configured in this release. There is no verified public demo URL.

## Before accepting real users

Do not treat deployment of the current demo as a production service. Before handling private memories, first implement and independently test authentication, server-side authorization, durable database persistence, account export/deletion, private object storage, secure backups, abuse controls, privacy disclosures, and a deployment-specific incident/rollback plan. Review the launch blockers in [SECURITY.md](../SECURITY.md).
