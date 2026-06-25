# Enterprise Analytics Dashboard

A full-stack, production-style analytics dashboard built as a portfolio project — modeling the kind of internal business application built at consulting and enterprise firms.

**Status:** 🚧 In active development. See [PROJECT_PLAN.md](./PROJECT_PLAN.md) for the roadmap.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, TanStack Query, Recharts, i18next
- **Backend:** Node.js, Express, TypeScript, Prisma ORM
- **Database:** PostgreSQL (Neon)
- **Auth:** JWT (custom implementation)
- **Tooling:** pnpm workspaces, ESLint, Prettier
- **Deployment:** Hetzner (frontend), Render (backend), Neon (database)

## Project Structure

This is a monorepo managed with pnpm workspaces.

~~~
apps/
  web/      React frontend
  api/      Express backend
packages/
  shared/   Shared TypeScript types and Zod schemas (coming soon)
~~~

## Local Development

### Prerequisites

- Node.js >= 20
- pnpm >= 9

### Setup

~~~bash
pnpm install
~~~

### Run the frontend

~~~bash
pnpm --filter @enterprise-dashboard/web dev
~~~

The app will be available at http://localhost:5173.

### Run the backend

~~~bash
pnpm --filter @enterprise-dashboard/api dev
~~~

The API will be available at http://localhost:3001. A health check is exposed at `/health`.

## Roadmap

See [PROJECT_PLAN.md](./PROJECT_PLAN.md) for the full phased development plan.

## License

MIT
