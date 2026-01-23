# Insight Grid API

This is the FastAPI backend for Insight Grid. It handles dataset uploads, profiling, AI-powered chart suggestions, and chart-ready data aggregation for the UI.

## Features
- CSV/XLSX upload and normalization
- Dataset profiling (columns, missingness, numeric summary)
- Chart suggestion generation (mock or OpenAI)
- Chart-ready payloads for multiple chart types
- SQLite persistence for datasets and suggestions
- Basic rate limiting on analysis requests

## Tech stack
- FastAPI
- SQLModel + SQLite
- Pydantic Settings
- Pandas
- SlowAPI
- OpenAI SDK (optional)

## Project structure
- `app/main.py`: FastAPI app, middleware, routes
- `app/api/v1`: HTTP routes
- `app/services`: Profiling, charting, AI suggestions
- `app/db`: Database models and session
- `app/core`: Config, logging, rate limiting

## API endpoints
Base path: `/api/v1`

### Analyze dataset
`POST /datasets/analyze?include_details=false&clean=false`
- Uploads a file as `multipart/form-data` with field `file`
- Supports `.csv`, `.xlsx`, `.xls`
- Returns `dataset_id`, a dataset profile, and chart suggestions
- Rate limited to 5 requests per minute
- Optional `clean=true` applies a light cleaning pass:
  - trims column names and string values
  - normalizes empty strings to null
  - drops fully empty rows

### Dataset profile
`GET /datasets/{dataset_id}/profile`
- Returns the stored dataset profile

### Chart data
`POST /datasets/{dataset_id}/chart-data`
- Accepts:
```json
{
  "chart_type": "bar|line|area|pie|scatter|radar|radialbar",
  "parameters": { "x_axis": "...", "y_axis": "...", "aggregation": "sum|avg|mean|count" }
}
```
- Returns chart-ready payloads:
  - Bar/Line/Area/Radar/Radialbar: `{ labels: string[], values: number[] }`
  - Pie: `{ labels: string[], values: number[] }`
  - Scatter: `{ points: { x: number, y: number }[] }`

## Dataset profiling details
- Files are normalized to CSV and stored under `storage/datasets/{dataset_id}/data.csv`
- Default limits:
  - Max upload size: 25 MB
  - Max rows read: 200,000
- Profile includes:
  - Row/column counts
  - Column names + inferred dtypes
  - Missingness per column
  - Numeric summary (`describe` stats)
  - Categorical previews (top values for low-cardinality columns)

## AI suggestions
- `AI_MODE=mock` (default): deterministic suggestions built from the profile
- Any other `AI_MODE`: uses OpenAI Structured Outputs with a strict schema
- Requires `OPENAI_API_KEY` when using OpenAI
- Model default: `gpt-5-mini`

## Configuration
Environment variables (defaults in `app/core/config.py`):
- `AI_MODE=mock`
- `OPENAI_API_KEY=...`
- `OPENAI_MODEL=gpt-5-mini`
- `CORS_ORIGINS=http://localhost:5173`
- `MAX_UPLOAD_MB=25`
- `MAX_ROWS=200000`
- `STORAGE_DIR=./storage/datasets`

## Local development
```bash
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
fastapi dev app/main.py
```

The API runs on `http://localhost:8000`.

## Docker
```bash
docker build -t insight-grid-api .
docker run -p 8000:8000 insight-grid-api
```
