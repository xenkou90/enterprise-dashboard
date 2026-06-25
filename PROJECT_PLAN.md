# Project Plan — Enterprise Analytics Dashboard

This document captures the deliberate, up-front planning for the project: technology choices and their rationale, the target architecture, and the phased development roadmap. It is intended to serve as a reference during development and as evidence of engineering thinking for portfolio review.

---

## Goals

The project simulates a realistic internal business application built at a consulting or enterprise firm. Primary objectives:

1. **Portfolio quality** — strong enough to anchor a CV and demonstrate professional-level frontend engineering.
2. **Learning value** — build understanding of full-stack TypeScript, monorepos, JWT auth, charting, i18n, and production deployment.
3. **Job alignment** — directly aligned with mid-level frontend roles in enterprise / consulting / fintech (e.g. EY's stated stack: React, TypeScript, REST APIs, RDMS, responsive design, Greek/English).

---

## Tech Stack

### Frontend

| Choice | Reasoning |
|---|---|
| React + Vite | Industry standard. Vite replaces the deprecated Create React App with instant startup and fast HMR. |
| TypeScript (strict) | Non-negotiable for enterprise roles. Type-safe refactoring and self-documenting code. |
| Tailwind CSS | Fast, consistent, easy theming (dark mode is one class). Demonstrably modern. |
| React Router v6 | Standard SPA routing, widely used across enterprise codebases. |
| TanStack Query | Modern pattern for server state: caching, loading, errors, refetching. Replaces ad-hoc `useEffect` + `fetch`. |
| Zustand | Tiny, ergonomic global state for UI (theme, sidebar). Lighter than Redux, avoids Context re-render issues. |
| Recharts | React-native charting library with clean API. Good balance between Chart.js (basic) and D3 (complex). |
| React Hook Form + Zod | Best-in-class form handling and schema validation. Zod schemas shared across frontend and backend. |
| i18next + react-i18next | Standard i18n library for React. Powers the Greek/English toggle. |
| shadcn/ui (selective use) | Accessible primitives (modals, dropdowns) built on Radix UI. Components are copy-pasted into the codebase, so we own and can modify them. |

### Backend

| Choice | Reasoning |
|---|---|
| Node.js + Express + TypeScript | Lowest learning curve, massive ecosystem. JS-to-Node transition is natural. |
| Prisma ORM | Type-safe DB access. Schema is single source of truth; types are auto-generated. |
| jsonwebtoken + bcrypt | Custom JWT auth — chosen deliberately for learning value (vs Auth0, Supabase Auth). |
| Zod | Same schemas as frontend → validation on both ends with one source of truth. |

### Database & Hosting

- **Database:** Neon (serverless PostgreSQL with free tier and database branching).
- **Frontend hosting:** Hetzner VPS, behind nginx, with GitHub Actions for build/deploy.
- **Backend hosting:** Render (simplest Git-based deploy, generous free tier).

### Tooling

- **pnpm** as package manager (fast, disk-efficient, first-class monorepo support).
- **ESLint + Prettier** for code quality.
- **Husky + lint-staged** for pre-commit hooks (planned).
- **Conventional Commits** for a clean Git history.
- **GitHub Actions** for CI (lint + typecheck on every PR).

---

## Architecture

### Monorepo

The project uses a **pnpm-workspace monorepo** containing both apps and shared packages.

~~~
enterprise-dashboard/
├── apps/
│   ├── web/         React frontend
│   └── api/         Express backend
├── packages/
│   └── shared/      Shared TypeScript types and Zod schemas
├── .github/
│   └── workflows/   GitHub Actions (CI)
└── package.json     Workspace root
~~~

**Why monorepo:** shared types between frontend and backend, atomic cross-cutting changes, simpler setup for reviewers.

### Frontend: Feature-Based Architecture

Instead of organizing files by type (`components/`, `hooks/`, `utils/`), the frontend is organized by **feature**.

~~~
apps/web/src/
├── app/                  App-level setup (router, providers, root component)
├── features/             Heart of the app — one folder per domain feature
│   ├── auth/             Login, register, JWT handling
│   ├── dashboard/        KPI cards, charts
│   ├── analytics/        Data tables, filters
│   └── settings/
├── components/ui/        Truly generic UI components (Button, Card, Modal)
├── lib/                  Utilities (formatters, API client)
├── hooks/                Generic hooks (useDebounce, useMediaQuery)
├── styles/               Global styles + Tailwind
├── i18n/                 Translation files (en, el)
└── main.tsx              Entry point
~~~

**Rule:** if a component is used by only one feature, it lives in that feature's folder. If it's truly reusable, it lives in `components/ui/`.

This pattern scales better than flat-by-type folders. Changing or deleting a feature touches one directory.

### Backend: Layered Architecture

The backend follows a controller / service / repository separation — borrowing from NestJS conventions without using NestJS itself.

~~~
apps/api/src/
├── modules/              One folder per domain
│   ├── auth/             auth.controller.ts, auth.service.ts, auth.routes.ts, auth.schemas.ts
│   ├── users/
│   └── analytics/
├── middleware/           Auth middleware, error handling, CORS
├── lib/                  Prisma client, JWT helpers
├── config/               Validated env vars (with Zod)
└── server.ts             Entry point
~~~

**Layer responsibilities:**

- **Controllers** — handle HTTP request/response only.
- **Services** — business logic, no HTTP concerns.
- **Prisma client** — data access only.

Mixing these is the most common backend anti-pattern.

---

## Feature Roadmap

Development proceeds in vertical slices — each phase ends with a working, committable, deployable state. The MVP is intentionally small; differentiators come later.

### MVP (Phases 1–5)

1. Monorepo scaffold, both apps running.
2. Database connected, Users model.
3. JWT auth (register, login, protected route).
4. Frontend shell: routing, layout, sidebar, dark mode.
5. One dashboard page with KPI cards and a chart.

### Core (Phases 6–8)

6. Real data model (e.g. transactions/sales), seeded DB.
7. Multiple chart types reading real data.
8. Data table with sort, search, pagination.

### Differentiators (Phases 9–11)

9. Date-range filtering across the dashboard.
10. Drill-down chart interactions.
11. CSV + PDF export.
12. Greek/English i18n toggle.

### Polish (Phase 12)

- Loading skeletons, error boundaries, empty states.
- Accessibility audit (keyboard nav, ARIA, contrast).
- Performance pass (code splitting, memoization).

### Production (Phase 13)

- Deploy frontend to Hetzner, backend to Render, DB to Neon.
- GitHub Actions for CI/CD.

### Documentation (Phase 14)

- Final README with screenshots and demo video.
- Architecture diagram.
- CV-ready summary.

---

## Milestone Tags

Each phase ends with a Git tag so progress is legible in the commit history.

| Phase | Tag | What |
|---|---|---|
| 1 | `v0.1-foundation` | Monorepo scaffold, both apps boot |
| 2 | `v0.2-backend` | Express + Prisma + Neon, health endpoint |
| 3 | `v0.3-auth` | JWT auth complete |
| 4 | `v0.4-shell` | Frontend layout, routing, theme |
| 5 | `v0.5-auth-ui` | Login wired up end-to-end |
| 6 | `v0.6-dashboard` | KPI cards + first chart from DB |
| 7 | `v0.7-charts` | Multiple chart types, drill-down |
| 8 | `v0.8-table` | Data table with search/sort/pagination |
| 9 | `v0.9-filters` | Date-range and global filters |
| 10 | `v0.10-export` | CSV + PDF export |
| 11 | `v0.11-i18n` | Greek + English |
| 12 | `v0.12-polish` | A11y, loading/error states |
| 13 | `v1.0` | Deployed and live |

---

## Git Workflow

- `main` is always deployable.
- Each feature gets a branch: `feat/auth-jwt`, `feat/dashboard-kpis`, etc.
- Branches merged via PR (even when working alone — the discipline matters).
- After merge, the branch is deleted.

### Conventional Commits

All commits follow `type(scope): subject` format.

- `feat` — new user-facing feature
- `fix` — bug fix
- `refactor` — code restructure, no behavior change
- `chore` — tooling, setup, dependencies, build config
- `docs` — documentation only
- `test` — tests only
- `style` — formatting only

---

## What "Done" Looks Like

By project completion, this repository will demonstrate:

- Production-style folder structure and architecture.
- TypeScript end-to-end with strict mode.
- Real backend, real database, real auth, real deployment.
- Multiple chart types reading real data with drill-down.
- Date-range and other filters.
- Bilingual UI (Greek/English).
- CSV and PDF export.
- Loading, error, and empty states throughout.
- Accessibility considerations baked in.
- Clean Git history with conventional commits and milestone tags.
- A README with screenshots, live demo link, and clear setup instructions.

This is the level of polish that gets a portfolio project taken seriously by enterprise hiring managers.
