## OMERS Pension Planning Calculator

This project is an interactive pension planning simulator for OMERS-style defined benefit plans. It lets you adjust key assumptions and see how they impact the plan’s funded status over a 20‑year horizon.

The tool is intended for educational and exploratory use only. It does **not** represent official OMERS projections or investment advice.

### Features

- **Actuarial simulator**: Projects assets, liabilities, and funded ratio over time using a simple deterministic model.
- **Interactive controls**: Sliders for annual market return, inflation rate, and contribution level.
- **Visualizations**:
  - Funded ratio gauges for mid-horizon and final-year outcomes.
  - 20‑year projection chart for assets and liabilities.
  - Tabular “Key Milestones” view for selected years.
- **Modern UI**: Built with React, TypeScript, Tailwind CSS, shadcn/ui components, and Lucide icons.

### Tech stack

- **Framework**: React 18 + TypeScript
- **Build tool**: Vite
- **Routing**: React Router
- **Data fetching/state**: TanStack React Query
- **Styling**: Tailwind CSS + shadcn/ui component primitives
- **Charts**: Recharts
- **Testing**: Vitest + Testing Library

### Getting started

#### Prerequisites

- Node.js 18+ (LTS recommended)
- npm, pnpm, or yarn (examples below use `npm`)

#### Installation

```bash
npm install
```

#### Development server

Runs the app in development mode with hot reloading:

```bash
npm run dev
```

Then open the printed local URL in your browser (typically `http://localhost:5173`).

#### Production build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

#### Linting and tests

- **Lint** the codebase:

```bash
npm run lint
```

- **Run tests** once:

```bash
npm test
```

- **Run tests in watch mode**:

```bash
npm run test:watch
```

### Project structure (high level)

- `src/App.tsx` – Application shell, router, providers.
- `src/pages/Index.tsx` – Main pension planning simulator page (sliders, charts, tables).
- `src/lib/pension-calc.ts` – Core projection logic and baseline actuarial parameters.
- `src/components/` – Reusable UI components (sliders, charts, gauges, shadcn/ui primitives).

### Disclaimers

- This is a **simulation tool for educational purposes only**.
- It is **not** an official OMERS application and should not be used for financial planning or investment decisions.
- The baseline data and assumptions are simplified representations based on public OMERS reporting and may differ from internal actuarial models.

