# Project Memory

## 2026-06-23 — Initial Portfolio Build

**Decision:** Built complete Next.js 15 portfolio from scratch in empty workspace.

**Key points:**
- Workspace only contained `.cursorrules` — no existing code
- Content based on developer profile: 15+ years PHP/Laravel, Next.js, UI/UX, automation
- Dark professional theme chosen for enterprise developer positioning
- Placeholder content uses "Hendik Saputra" — user should customize in `src/data/portfolio.ts`
- Deploy target: IDCloudHost VPS with PM2 + Nginx + Let's Encrypt SSL

**Files to customize before publish:**
1. `src/data/portfolio.ts` — all personal info, projects, experience
2. `public/projects/*.svg` — replace with real screenshots
3. `siteConfig.url` — set actual domain

**Deployment:** See `docs/deploy-idcloudhost.md` for full guide.
