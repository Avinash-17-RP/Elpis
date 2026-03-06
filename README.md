# Environmental Intelligence Dashboard

A full-stack **ML-powered environmental analytics platform** that combines real-time data analysis, predictive modelling, and an AI recommendation engine to track global greenhouse gas emissions, forest coverage trends, and climate risk.

---

## Features

### Emissions Analytics
- Live CH4/N2O emissions data from uploaded datasets
- Top emitters bar chart with country-level breakdown
- Dataset coverage summary (countries, years, averages)

### Environmental Dashboard
- **Forest sub-dashboard** — overview, trends, changes, and data explorer across 236 countries (1990–2020)
- **Air & Climate sub-dashboard** — sector emissions, greenhouse gas breakdown, and explorer
- Dual-theme system (light/dark) with animated transitions

### Elpis Predictive Intelligence
- **Emission Prediction** — 6 ML models (CO2, CH4, N2O, NOx, SO2, GHG by sector)
- **Forest Coverage Forecast** — RF + XGBoost ensemble predicting forest area to 2030
- **Country-level forest prediction** — select any of 236 countries for targeted forecasts
- **Scenario analysis** — Current Trend, Industrial Growth (+10%), Green Transition (−20%)
- **Simulation** — step-by-step emission pressure evolution over time
- **Dataset Explorer** — browse all 7 CSV datasets directly in the UI

### AI Solutions Engine
- Automated climate policy recommendations powered by `SolutionAgent`
- Urgency scoring (0–100) and priority ranking for each recommendation
- Analysis across emission pressure, deforestation rate, and country-level forest changes
- Actionable items covering renewable energy, reforestation, carbon capture, and policy reform

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 5, Tailwind CSS 3, Recharts |
| Backend | Node.js, Express.js (port 8787) |
| ML / Python | pandas, numpy, scikit-learn, XGBoost, joblib |
| Models | Random Forest, XGBoost, Linear Regression (9 `.pkl` files) |
| Deployment | Netlify (frontend), any Node/Python host (backend) |

---

## Project Structure

```
Rush-a-thon/
├── App.jsx                          # React app root
├── main.jsx                         # Entry point
├── index.html                       # HTML shell
├── index.css                        # Global styles
├── vite.config.js                   # Vite config with API proxy
├── tailwind.config.js               # Tailwind config
├── netlify.toml                     # Netlify deployment config
├── package.json                     # Dependencies & scripts
│
├── pages/
│   └── Dashboard.jsx                # Main dashboard layout
│
├── components/
│   ├── EnvironmentalDashboard.jsx   # Forest + Air dual dashboard
│   ├── ElpisPredictionPanel.jsx     # ML predictions, AI solutions, dataset explorer
│   ├── Navbar.jsx                   # Top navigation bar
│   └── ...                          # StatCard, AlertCard, etc.
│
├── charts/
│   └── EmissionsBarChart.jsx        # CH4/N2O emissions chart
│
├── services/
│   ├── elpisApi.js                  # Elpis API client (8 endpoints)
│   ├── emissionsData.js             # Emissions data loader
│   ├── http.js                      # Shared base URL helper
│   └── ...
│
├── backend/
│   ├── server.js                    # Express API (all routes)
│   └── services/
│       ├── elpisService.js          # Python bridge (execFile + cache)
│       ├── emissionsService.js      # Emissions data service
│       └── forestPythonService.js   # Forest preprocessing service
│
├── Elpis/
│   ├── api_bridge.py                # CLI bridge: Node ↔ Python ML
│   ├── agents/
│   │   ├── climate_agent.py         # Loads 6 emission models, runs predictions
│   │   ├── forest_agent.py          # RF+XGBoost ensemble for forest forecast
│   │   └── solution_agent.py        # AI recommendation engine
│   ├── models/                      # 9 trained .pkl model files
│   ├── data/                        # 7 CSV datasets
│   └── training/                    # Model training scripts
│
└── Data_set/                        # Additional raw datasets
```

---

## Getting Started

### Prerequisites
- **Node.js** 18+ and npm
- **Python** 3.10+

### Install

```bash
# Clone
git clone <your-repo-url>
cd Rush-a-thon

# Install Node dependencies
npm install

# Install Python dependencies
pip install pandas numpy scikit-learn xgboost joblib
```

### Run Locally

```bash
# Terminal 1 — Start backend API
npm run start:api
# → http://localhost:8787

# Terminal 2 — Start frontend dev server
npm run dev
# → http://localhost:5173

# Or run both at once
npm run dev:full
```

### Build for Production

```bash
npm run build
# Output → dist/
```

---

## API Endpoints

All endpoints are served from the Express backend on port **8787**.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/emissions/summary` | Emissions dataset summary |
| GET | `/api/emissions/top?limit=10&sortBy=ch4` | Top emitting countries |
| GET | `/api/forest/dashboard` | Forest dashboard preprocessed data |
| GET | `/api/elpis/datasets` | List all Elpis CSV datasets |
| GET | `/api/elpis/dataset-preview?dataset=...&limit=10` | Preview a dataset |
| GET | `/api/elpis/climate?scenario=current` | Run emission prediction models |
| GET | `/api/elpis/forest?country=Brazil` | Forest forecast (global or per-country) |
| GET | `/api/elpis/forest-countries` | List 236 available countries |
| GET | `/api/elpis/combined?scenario=current` | Combined climate + forest risk |
| GET | `/api/elpis/simulate?scenario=current&steps=20` | Step-by-step simulation |
| GET | `/api/elpis/solutions?scenario=current` | AI-generated recommendations |

Add `?refresh=true` to any Elpis endpoint to bypass the 5-minute cache.

---

## Deployment

### Frontend (Netlify)

The project includes a `netlify.toml` ready for deploy:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "20"
```

Set the environment variable `VITE_API_BASE_URL` to point to your backend host (e.g. `https://your-api.onrender.com`).

### Backend

The Express + Python backend needs a host that supports both Node.js and Python:

- **Render** — add a `render.yaml` web service
- **Railway** — deploy from repo with Nixpacks
- **Fly.io** — use a Dockerfile with Node + Python

Required environment: Node 18+, Python 3.10+, all pip packages installed.

---

## ML Models

| Model File | Type | Predicts |
|-----------|------|----------|
| `CO2_Emissions copy_model.pkl` | Linear Regression | CO2 pressure index |
| `CH4_Emissions copy_model.pkl` | Linear Regression | CH4 pressure index |
| `N2O_Emissions copy_model.pkl` | Linear Regression | N2O pressure index |
| `NOx_Emissions_model.pkl` | Linear Regression | NOx pressure index |
| `SO2_emissions_model.pkl` | Linear Regression | SO2 pressure index |
| `GHG_Emissions_by_Sector_model.pkl` | Linear Regression | GHG sector index |
| `co2_model.pkl` | Linear Regression | CO2 alternative |
| `forest_rf_trend.pkl` | Random Forest | Forest area 2030 |
| `forest_xgb_trend.pkl` | XGBoost | Forest area 2030 |

Forest prediction uses the **average of RF and XGBoost** for ensemble accuracy.

---

## Scenarios

| Scenario | Multiplier | Effect |
|----------|-----------|--------|
| Current Trend | 1.0× | Predicts based on existing data |
| Industrial Growth | 1.1× | +10% emission amplification |
| Green Transition | 0.8× | −20% emission reduction |

---

## License

MIT
