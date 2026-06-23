# Architecture Decisions

## ADR-001: Next.js over Laravel for Portfolio

**Date:** 2026-06-23  
**Status:** Accepted

### Context
Portfolio needs to be fast, SEO-friendly, and easy to deploy on IDCloudHost VPS.

### Decision
Use Next.js 15 with App Router instead of Laravel Blade or PHP.

### Rationale
- Static/SSR performance excellent for portfolio sites
- Built-in SEO metadata support
- Standalone output simplifies VPS deployment
- Aligns with developer's Next.js expertise
- No database needed for static portfolio content

### Alternatives Considered
- Laravel + Blade: Overkill for static portfolio, requires PHP-FPM setup
- Static HTML: No component reusability, harder to maintain
- Astro: Good alternative but less familiar ecosystem

---

## ADR-002: Centralized Content in TypeScript

**Date:** 2026-06-23  
**Status:** Accepted

### Context
Portfolio content (projects, skills, experience) needs to be easily editable.

### Decision
Store all content in `src/data/portfolio.ts` as typed TypeScript objects.

### Rationale
- Type safety prevents content errors
- Single file to edit for all content
- No CMS overhead for a personal portfolio
- Easy to migrate to CMS later if needed

---

## ADR-003: Standalone Output for Deployment

**Date:** 2026-06-23  
**Status:** Accepted

### Context
Deploying to IDCloudHost VPS with Node.js + PM2 + Nginx.

### Decision
Use `output: "standalone"` in next.config.ts.

### Rationale
- Minimal deployment footprint (~50MB vs full node_modules)
- Self-contained server.js for PM2
- Standard pattern for VPS deployment
- No need for Vercel-specific features

---

## ADR-004: Contact Form via mailto

**Date:** 2026-06-23  
**Status:** Accepted

### Context
Contact form needs to work without backend infrastructure.

### Decision
Use client-side mailto: link generation on form submit.

### Rationale
- Zero backend cost and complexity
- Works immediately without email service setup
- Can upgrade to Resend/SendGrid API later
- Suitable for freelance portfolio with low form volume

### Review Date
2026-09-23 — Revisit if contact volume increases
