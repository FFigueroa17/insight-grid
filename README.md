# Insight Grid

<img width="1200" height="600" alt="Insight Grid app UI showing dataset profiling and chart exploration overview" src="https://github.com/user-attachments/assets/a005f557-5129-4bb6-b457-212407c0ed68" />

Note: This project is intended to present my abilities as part of an interview assessment.

## Project structure
Each part of the Full Stack app lives in its own folder:
- `insight-grid-client`: Front-end app
- `insight-grid-api`: Back-end API

## What the app does
Insight Grid lets a user upload a dataset, get a quick profile with AI-powered suggestions, and then generate chart-ready data for visualization. The UI focuses on exploring datasets and chart options, while the API handles profiling, storage, and chart payload generation.

**Front-end tech stack**
- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- shadcn/ui + Base UI
- TanStack Query
- React Router
- Recharts

**Back-end tech stack**
- FastAPI
- SQLModel + SQLite
- Pydantic Settings
- Pandas
- SlowAPI (rate limiting)
- OpenAI SDK (optional)

## Thought process
At first, I started with a brainstorming session, evaluating the project requirements, what kind of technologies, what kind of libraries, etc. I could use in general.

From there, I began to prepare a prompt to use in v0, which would cover the main idea, the different modules to be developed, and the user flow. Then, in v0, I began to develop the ideas I had previously noted down, trying above all to explore different components, themes, visualizations, etc. 

Once the direction felt right, I treated the prototype as a visual contract and moved into Cursor to hand-build it, using the prompt results as guidance rather than a final source of truth. That let me keep quality high while still getting the speed benefit of AI.

On the front end, I started by setting up the route structure and the main layout shell, then iterated on the dataset upload flow and the chart exploration views. I wired up API calls with TanStack Query early so I could validate loading, error, and empty states while the UI was still evolving. I kept refining the components as the data shapes became clearer and matched the "look and feel" back to the v0 direction.

On the backend, I focused first on the data flow: upload, profile, store, and retrieve. I implemented a clear profile schema, saved the dataset metadata, and only then built the chart-data endpoint so the UI could request consistent payloads. After that, I added AI suggestions as an optional layer, starting with deterministic mock responses to keep the app stable, and then wiring in the structured OpenAI path for real suggestions.

## Local setup
### Prerequisites
- Node.js 20+
- pnpm
- Python 3.12+

### Backend
```bash
cd insight-grid-api
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
fastapi dev app/main.py
```

Optional environment variables (defaults are defined in `app/core/config.py`):
- `AI_MODE=mock` to use mock AI responses (default)
- `AI_MODE=llm` and `OPENAI_API_KEY=...` to enable OpenAI calls
- `CORS_ORIGINS=http://localhost:5173`

Optional query params on `/datasets/analyze`:
- `include_details=true` to return the full profile
- `clean=true` to apply a light data-cleaning pass

### Frontend
```bash
cd insight-grid-client
pnpm install
pnpm dev
```

The client runs on `http://localhost:5173`. Set `VITE_API_URL=http://localhost:8000/api/v1` to target the API.

## Technical decisions
- **React + Vite + TypeScript** for fast iteration, type-safe UI work, and a low-friction dev loop that keeps feedback tight while building UI-heavy flows.
- **Tailwind CSS v4 + shadcn/ui + Base UI** to compose a consistent design system quickly while keeping styling decisions explicit and easy to refactor.
- **TanStack Query** for predictable data fetching, caching, and loading/error orchestration across the dataset and chart workflows.
- **FastAPI + SQLModel** to stay concise on the API side while keeping strong typing, clear schemas, and an approachable data layer.
- **SQLite** for a zero-config local database that matches the assessment scope and supports quick iteration.
- **SlowAPI** to add rate limiting without extra infrastructure, especially around dataset analysis endpoints.
- **OpenAI SDK** kept optional so the app runs end-to-end in mock mode, with a clean path to live AI when needed.

## Prompt engineering approach

### Prompt for dataset analysis
For the dataset analysis prompt, I needed something deterministic because the API consumes it directly, so I used OpenAI Structured Outputs via `responses.parse` with a strict `ChartSuggestionsEnvelope` schema. The prompt tells the model to act like a senior data analyst, generate 1–5 suggestions, and only use columns present in the dataset profile JSON. It also locks chart types to `bar|line|area|pie|scatter|radar|radialbar` and enforces parameter rules per chart (x/y axis, aggregation, and optional sort/order_by/limit). I tuned the wording to require 2–4 sentence insights that are specific and grounded in the chosen fields, because generic commentary is not useful. When AI mode is off, the API falls back to deterministic mock suggestions so the app still behaves consistently.
