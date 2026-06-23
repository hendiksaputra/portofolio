# Architecture — Portfolio Website

## Overview

Single-page portfolio website built with Next.js 15 App Router. Designed for freelance developer showcasing skills in full-stack development, UI/UX design, and automation.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Deployment | Standalone output + PM2 + Nginx |

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout, metadata, fonts
│   ├── page.tsx        # Home page (all sections)
│   └── globals.css     # Tailwind + custom theme
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx  # Fixed navigation with mobile menu
│   │   └── Footer.tsx  # Site footer with links
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   └── Contact.tsx
│   └── ui/
│       └── SectionHeading.tsx
└── data/
    └── portfolio.ts    # Centralized content configuration
```

## Data Flow

```mermaid
graph TD
    A[portfolio.ts] --> B[Layout - metadata]
    A --> C[Navbar/Footer - site config]
    A --> D[Section Components - content]
    D --> E[Rendered HTML]
    F[Contact Form] --> G[mailto: client handler]
```

## Key Design Decisions

1. **Centralized content** — All portfolio data in `src/data/portfolio.ts` for easy customization
2. **Standalone output** — Optimized for VPS deployment on IDCloudHost
3. **Client-side animations** — Framer Motion with `whileInView` for scroll-triggered effects
4. **Contact via mailto** — No backend required; opens user's email client
5. **Dark theme** — Professional look suitable for developer portfolio

## Deployment Architecture

```mermaid
graph LR
    A[User Browser] --> B[Nginx :443]
    B --> C[PM2 / Node.js :3000]
    C --> D[Next.js Standalone Server]
```

## Performance

- Server-side rendering for initial page load
- Font optimization via `next/font`
- Minimal client-side JavaScript (only animated sections)
- SVG project thumbnails (no heavy images)
