# Security Policy

## Supported version

Only the latest `main` branch is currently supported. This project is a local-only prototype and is not suitable for production or sensitive memories.

## Reporting a vulnerability

Please report security issues privately through [GitHub Security Advisories](https://github.com/xiaotianlin717-del/MemoryJar/security/advisories/new), rather than posting exploit details in a public issue. Include the affected commit, impact, and a minimal reproduction. Do not include real personal memories, tokens, or credentials.

## Current security boundaries

- No application server, user accounts, authentication, database, or multi-user authorization exists.
- Browser `localStorage` is not encrypted and can be accessed by scripts running in the same origin or a person with access to the browser profile.
- Imported JSON is structurally checked and size-limited, but client validation is not a security boundary for a server (there is no server in this release).
- No photo upload, AI provider, payment provider, or analytics service is integrated.

Review [docs/SECURITY.md](docs/SECURITY.md) before using or extending the prototype.
