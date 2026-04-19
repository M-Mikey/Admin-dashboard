# Acme Admin — React Dashboard

A production-grade admin dashboard built with **Vite + React + TypeScript + Tailwind CSS**, featuring a scalable feature-based architecture, reusable UI primitives (shadcn/ui), Recharts data visualisations, dark/light theming, and a clean services layer ready to be wired to any REST backend.

## ✨ Features

- 📊 **Dashboard** with KPI cards and Recharts area + bar charts
- 👥 **Users** — full CRUD UI: searchable/paginated table, modal forms, delete confirmation
- ⚙️ **Settings** — structured forms with `react-hook-form` + `zod` validation
- 🌗 **Dark / light theme** via React Context, persisted to `localStorage`, respects OS preference
- 📱 **Fully responsive** layout with collapsible sidebar (icon-rail mode), sticky header, and mobile-first breakpoints
- ♿ **Accessible** by default: semantic HTML, ARIA labels, keyboard-navigable Radix primitives, focus rings
- 🎨 **Design system** — semantic HSL tokens, gradients, shadows, and animations defined in `src/index.css` + `tailwind.config.ts`
- 🧱 **Scalable architecture** — features/modules separation, custom hooks, services layer, typed models
- 🔌 **API-ready** — swap mock services with real fetch calls in one place (`src/services/api.ts`)

## 🚀 Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:8080](http://localhost:8080).

### Scripts

| Script             | Description                                |
| ------------------ | ------------------------------------------ |
| `npm run dev`      | Start the Vite dev server                  |
| `npm run build`    | Production build to `dist/`                |
| `npm run preview`  | Preview the production build locally       |
| `npm run lint`     | Run ESLint over the project                |
| `npm run test`     | Run Vitest unit tests                      |

### Environment

Copy `.env.example` to `.env` and configure:

```
VITE_API_BASE_URL=https://api.your-backend.com
```

When unset, the app uses in-memory mock services in `src/services/`.

## 🗂 Project structure

```
src/
├── components/
│   ├── layout/          # AppLayout, AppSidebar, Header, ThemeToggle
│   └── ui/              # shadcn/ui primitives (Button, Card, Dialog, Table, …)
├── contexts/
│   └── ThemeContext.tsx # Dark/light theme provider
├── features/            # Feature-scoped components (one folder per domain)
│   ├── dashboard/       # KpiCard, RevenueChart, TrafficChart
│   └── users/           # UsersTable, UserFormDialog
├── hooks/               # Reusable hooks: useUsers, usePagination, useToast, useIsMobile
├── lib/utils.ts         # cn() helper
├── pages/               # Route-level components: Dashboard, Users, Settings, NotFound
├── services/            # API + domain services (swap mocks with real fetch here)
│   ├── api.ts
│   ├── mockData.ts
│   └── usersService.ts
├── types/               # Shared TypeScript models
├── App.tsx              # Providers + router
├── main.tsx             # Entry point
└── index.css            # Design tokens (HSL) + global styles
```

### Architectural conventions

- **Feature folders own their UI.** Anything specific to a domain lives in `src/features/<domain>/`. Cross-cutting primitives stay in `src/components/ui/`.
- **Services are the only network layer.** Pages and hooks import from `src/services/`, never call `fetch` directly.
- **Custom hooks encapsulate state + side effects.** See `useUsers` for the canonical pattern.
- **Design tokens, not ad-hoc classes.** All colors are HSL semantic tokens. Never hard-code `text-white` / `bg-black` in components.
- **Forms = `react-hook-form` + `zod`.** Schema-first validation with typed values.

## 🔌 Wiring a real backend

1. Set `VITE_API_BASE_URL` in `.env`.
2. Replace the body of `apiRequest` in `src/services/api.ts` with a real `fetch` (template included as a comment).
3. Update each domain service (`usersService.ts`, …) to call `apiRequest` instead of mutating the in-memory array.
4. Wrap async data with `@tanstack/react-query` for caching/refetch (already installed).

## 📦 Tech stack

- **Build:** Vite 5, TypeScript 5
- **UI:** React 18, Tailwind CSS 3, shadcn/ui (Radix primitives), lucide-react icons
- **Forms:** react-hook-form, zod, @hookform/resolvers
- **Charts:** Recharts
- **State / data:** React Context, @tanstack/react-query (ready to use)
- **Routing:** react-router-dom 6
- **Testing:** Vitest + Testing Library

## 📝 License

MIT
