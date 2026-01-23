# Insight Grid Client

This is the front-end for Insight Grid. It provides the dataset upload flow, the analysis summary view, and the chart exploration UI. It talks to the FastAPI backend via REST and validates responses with Zod.

## Features
- Guided upload flow for CSV/XLSX datasets
- Analysis summary with chart suggestions
- Interactive chart exploration with multiple chart types
- Client-side validation of API responses

## Tech stack
- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- shadcn/ui + Base UI
- TanStack Query
- React Router
- Recharts
- Zod

## Project structure
- `src/app.tsx`: Router + app shell
- `src/pages/home`: Landing flow
- `src/features/steps`: Upload + analysis steps (API calls, hooks, UI)
- `src/features/dashboard`: Charting, suggestions, and widgets
- `src/components`: Shared UI building blocks
- `src/lib`: Utilities and shared helpers

## Configuration
Create a `.env.local` file in this folder:
```
VITE_API_URL=http://localhost:8000/api/v1
```

The client expects the API to expose:
- `POST /datasets/analyze`
- `POST /datasets/{datasetId}/chart-data`

## Local development
```bash
pnpm install
pnpm dev
```

The dev server runs at `http://localhost:5173`.

## Scripts
- `pnpm dev`: Start the Vite dev server
- `pnpm build`: Type-check and build
- `pnpm preview`: Preview the production build
- `pnpm lint`: Lint the project
- `pnpm lint:fix`: Auto-fix lint issues
- `pnpm format`: Format source files
- `pnpm format:check`: Check formatting

## Notes
- API responses are validated in the client using Zod schemas before the UI consumes them.
- Chart requests are sent using the chart parameters returned by the analysis endpoint.
