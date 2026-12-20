<div align="center">

# FraudShield – Intelligent Transaction Analysis & Fraud Detection Platform

An intelligent financial transaction analysis platform that identifies suspicious activity, detects anomalies, discovers transaction patterns, analyzes account-level risk, and helps analysts investigate potential fraud. FraudShield recreates the reference application's React and FastAPI architecture while retaining its implemented workflows and analytical methods.

**React + TypeScript** · **FastAPI + Python** · **Recharts** · **scikit-learn**

[Features](#features) · [Architecture](#architecture) · [Getting Started](#getting-started) · [Screenshots](#screenshots)

</div>

---

## Table of Contents
- [Project Objectives](#project-objectives)
- [Motivation](#motivation)
- [Features](#features)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Technical Highlights](#technical-highlights)
- [Getting Started](#getting-started)
- [Screenshots](#screenshots)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Data Storage](#data-storage)
- [Technology Stack](#technology-stack)
- [Implemented Analysis Methods](#implemented-analysis-methods)
- [Future Improvements](#future-improvements)
- [Roadmap](#roadmap)
- [License](#license)

---

## Motivation
Fraud detection in financial systems is a critical challenge — global card fraud losses alone exceed $30 billion annually. Traditional rule-based systems catch obvious cases but miss sophisticated patterns that require statistical analysis.

This project was built to demonstrate how modern web technologies and data science techniques can be combined into a practical, interactive tool that:

- Applies **real forensic accounting methods** (Benford's Law, Z-score anomaly detection) used by auditors and investigators
- Uses **unsupervised machine learning** (DBSCAN clustering) to discover hidden behavioral patterns without labeled training data
- Provides **holistic risk profiling** at both the transaction and account level, rather than simple threshold-based flagging
- Generates **natural-language analyst reports** that translate raw numbers into actionable insights
- Visualizes **entity relationships** through network graphs to reveal coordinated fraud patterns

The goal is not just to flag suspicious transactions, but to tell the story behind the data — making it accessible to analysts, auditors, and decision-makers who may not have a data science background.

---

## Project Objectives

- Analyze uploaded CSV and Excel transaction datasets without requiring a fixed source schema.
- Surface transaction-level and account-level risk using the statistical and unsupervised methods implemented in the backend.
- Give analysts interactive summaries, investigation views, exports, and a readable deterministic analysis report.
- Preserve the original React + TypeScript frontend and FastAPI + Python analysis pipeline.

---

## Features

### Data Ingestion
- Drag-and-drop file upload (CSV and Excel)
- Dynamic column mapping — works with any schema, no fixed format required
- Automatic data cleaning with row-drop reporting
- Downloadable sample dataset (500 realistic transactions) for instant testing

### Multi-Signal Fraud Detection Engine
- **Z-Score Anomaly Detection** — flags transactions that deviate significantly from an account's normal spending pattern
- **IQR Outlier Detection** — identifies global statistical outliers using the interquartile range method
- **Benford's Law Analysis** — compares leading digit distribution against the expected mathematical distribution to detect data fabrication
- **Transaction Velocity Analysis** — detects rapid-fire transactions within configurable time windows
- **Off-Hours Detection** — flags weekend and night-time (midnight–6am) transactions
- **Round-Number Bias Detection** — identifies suspiciously round transaction amounts
- **Risky Merchant Flagging** — user-configurable merchant watchlist
- **Composite Fraud Scoring** — weighted combination of all signals into a single risk score per transaction

### Machine Learning
- **DBSCAN Clustering** — unsupervised anomaly clustering that groups transactions by behavioral similarity and isolates outliers that don't fit any pattern
- **Account Risk Profiling** — holistic per-account scoring based on flagged ratio, spending volatility, merchant diversity, and temporal patterns

### Visualization & Reporting
- 8 interactive dashboard tabs: Overview, Analysis Report, Fraud Detection, Anomaly Clusters, Account Profiles, Network Graph, Merchants, Forensics
- Interactive charts: histograms, pie charts, area charts, radar charts, scatter plots, horizontal bar charts
- **Force-directed network graph** — canvas-rendered visualization of account↔merchant relationships colored by risk level
- **Narrative analysis report** — deterministic Python-generated summary with risk breakdown, high-risk accounts, clustering insights, and spending pattern analysis (exportable as Markdown; no external AI service is used)
- Animated metric counters with eased transitions
- Staggered fade-in card animations
- Sortable tables with column-click sorting

### UX
- Dark / light theme with system preference detection
- Responsive layout
- Filter sidebar with date range, amount thresholds, velocity thresholds, and merchant chip selector
- CSV export for both flagged transactions and full analyzed dataset
- Markdown export for the analysis report

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Frontend (React)                     │
│                                                         │
│  Upload → Column Mapping → Dashboard (8 tabs)           │
│  Recharts · Canvas Network Graph · Animated Metrics     │
│                                                         │
│  Vite dev server :5173  ──proxy──►  /api/*              │
└──────────────────────────┬──────────────────────────────┘
                           │ HTTP/JSON
┌──────────────────────────▼──────────────────────────────┐
│                   Backend (FastAPI)                       │
│                                                         │
│  POST /api/upload      → parse file, return preview     │
│  POST /api/analyze     → run full analysis pipeline     │
│  GET  /api/sample/xlsx → download sample Excel file     │
│  GET  /api/sample/csv  → download sample CSV file       │
│  GET  /api/download-flagged → export flagged as CSV     │
│  GET  /api/download-full    → export full dataset       │
│                                                         │
│  Analysis Pipeline:                                     │
│  ┌─────────┐  ┌──────────┐  ┌─────────┐  ┌──────────┐ │
│  │ Cleaning │→│ Fraud    │→│ DBSCAN  │→│ Account  │  │
│  │ & Mapping│  │ Scoring  │  │Clustering│  │ Profiling│  │
│  └─────────┘  └──────────┘  └─────────┘  └──────────┘ │
│       ↓             ↓             ↓            ↓        │
│  ┌──────────┐  ┌──────────┐  ┌─────────┐  ┌─────────┐ │
│  │ Network  │  │ Benford  │  │Narrative│  │ Response│  │
│  │ Graph    │  │ Analysis │  │Generator│  │ Builder │  │
│  └──────────┘  └──────────┘  └─────────┘  └─────────┘ │
│                                                         │
│  Uvicorn server :8000                                   │
└─────────────────────────────────────────────────────────┘
```

The frontend sends multipart form requests to FastAPI. In local development, Vite proxies `/api` requests to `http://localhost:8000`. The backend parses uploaded files into pandas DataFrames, runs the analysis pipeline, and returns JSON for the dashboard charts and tables. There is no database in the reference implementation.

---

## Project Structure

```
├── backend/
│   ├── Dockerfile               # Container build and Uvicorn startup
│   ├── main.py                  # FastAPI app — routes, file upload, exports
│   ├── analysis.py              # TransactionAnalyzer — fraud scoring, DBSCAN,
│   │                            #   account profiling, network graph, narrative
│   ├── generate_sample.py       # Generates 500-row sample dataset with outliers
│   ├── requirements.txt         # Python dependencies
│   ├── sample_transactions.csv  # Pre-generated sample data
│   └── sample_transactions.xlsx # Pre-generated sample data (Excel)
│
├── frontend/
│   ├── index.html               # Entry HTML
│   ├── package.json             # Node dependencies
│   ├── tsconfig.json            # TypeScript config
│   ├── vite.config.ts           # Vite config with API proxy
│   ├── vercel.json              # Vercel SPA deployment configuration
│   └── src/
│       ├── main.tsx             # React entry point
│       ├── App.tsx              # Root component — upload/mapping/dashboard flow
│       ├── types.ts             # TypeScript interfaces for API responses
│       ├── index.css            # Global styles, dark/light theme, animations
│       └── components/
│           ├── Dashboard.tsx    # Main dashboard — 8 tabs, metrics, charts,
│           │                    #   network graph, filter sidebar, insights
│           ├── UploadSection.tsx # Drag-and-drop upload + sample file downloads
│           └── MappingSection.tsx# Column mapping UI + data preview table
│
├── render.yaml                  # Render backend deployment configuration
├── .gitignore
├── LICENSE
└── README.md
```

---

## Technical Highlights

These are the techniques and design decisions that go beyond a typical CRUD app:

### Fraud Scoring — Composite, Not Binary
Rather than a simple "flagged / not flagged" binary, each transaction receives a weighted fraud score from multiple independent signals. This allows risk classification into four tiers (low, medium, high, critical) and lets analysts prioritize by severity.

### Benford's Law (Forensic Accounting)
Benford's Law states that in naturally occurring datasets, the leading digit "1" appears ~30% of the time, "2" ~17.6%, and so on. Fabricated or manipulated financial data often violates this distribution. The app computes a deviation score and visualizes expected vs. observed distributions side by side.

### DBSCAN Clustering (Unsupervised ML)
DBSCAN (Density-Based Spatial Clustering of Applications with Noise) groups transactions by behavioral similarity in a multi-dimensional feature space (amount, z-score, hour of day, day of week). Unlike K-means, DBSCAN doesn't require specifying the number of clusters and naturally identifies outliers as "noise" points — exactly what we want for anomaly detection.

### Account-Level Risk Profiling
Individual transaction flags can miss patterns that only emerge at the account level. The profiling engine scores each account based on:
- Proportion of flagged transactions
- Maximum fraud score observed
- Spending volatility (coefficient of variation)
- Merchant diversity (single-merchant accounts are suspicious)
- Off-hours transaction ratio

### Force-Directed Network Graph
A custom canvas-rendered force simulation visualizes account↔merchant relationships. Nodes are colored by risk level, and the physics-based layout naturally clusters tightly connected entities together — making coordinated fraud patterns visually apparent.

### Narrative Analysis Report
The backend generates a deterministic structured Markdown report that reads like an analyst's findings — executive summary, risk breakdown, high-risk account callouts, clustering insights, Benford's Law alerts, and spending pattern analysis. This bridges the gap between raw data and actionable intelligence without relying on an external AI service.

### Zero-Config Column Mapping
The app doesn't require a fixed CSV schema. Users map their columns through a UI, and the backend builds a clean internal representation. This makes it usable with real-world datasets from any source.

---

## Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+

### Backend

```bash
cd backend
pip install -r requirements.txt
python generate_sample.py       # generates sample_transactions.xlsx and .csv
uvicorn main:app --reload       # starts API on http://localhost:8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev                     # starts dev server on http://localhost:5173
```

### Usage

1. Open **http://localhost:5173**
2. Download a sample file from the landing page (or upload your own CSV/Excel)
3. Map your columns: Amount, Account ID, Type (Merchant and Date are optional)
4. Click **Run Analysis**
5. Explore the 8 dashboard tabs
6. Use the **Filters** sidebar to adjust thresholds and re-analyze
7. Export flagged transactions as CSV or the analysis report as Markdown

### Environment Variables

The frontend supports the optional `VITE_API_URL` variable. Leave it unset for local development; Vite then proxies API calls to the local backend. For a separately hosted frontend, set it to the backend base URL, for example `VITE_API_URL=https://your-backend.example.com` (without a trailing slash). No secrets or credentials are required by the current application. The backend currently enables permissive CORS; restrict `allow_origins` before deploying it to a trusted production environment.

## API Documentation

The API is served by FastAPI at `http://localhost:8000`. The interactive API schema is available at `/docs` while the backend is running.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/sample/csv` | Download the bundled sample CSV. |
| `GET` | `/api/sample/xlsx` | Download the bundled sample Excel workbook. |
| `POST` | `/api/upload` | Upload a CSV or Excel file as multipart field `file`; returns column names, the first 10 rows, and row count. |
| `POST` | `/api/analyze` | Run analysis using multipart field `body`, containing a JSON string with column mappings and filter thresholds. |
| `GET` | `/api/download-flagged` | Download flagged rows from the most recent analysis as CSV. |
| `GET` | `/api/download-full` | Download the most recent analyzed dataset as CSV. |

The `body` JSON accepts `amountCol`, `accountCol`, and `typeCol` (required column names), plus optional `merchantCol`, `dateCol`, `startDate`, `endDate`, `highAmountThreshold`, `rapidTxnThreshold`, and `riskyMerchants`. The analysis response contains summary metrics, risk counts, distributions, flagged rows, cluster data, account profiles, network graph data, and the narrative report. Errors are returned as JSON objects with an `error` field.

## Data Storage

There is no database or durable upload store. The backend holds one module-global analyzer in process memory; uploading another file replaces the current dataset, and restarting the server clears it. Consequently, this deployment is intended for local/demo analysis and is not multi-user or persistent.

## Technology Stack

- Frontend: React 18, TypeScript, Vite, Recharts, and Lucide icons.
- Backend: Python, FastAPI, and Uvicorn.
- Data analysis: pandas, NumPy, SciPy, and scikit-learn (StandardScaler and DBSCAN).
- File handling: python-multipart, openpyxl, and pandas CSV/Excel readers.

## Implemented Analysis Methods

- Per-account positive Z-score scoring and global IQR upper-fence outlier scoring.
- Configurable high-amount and rapid-transaction scoring, plus weekend, night-hour, risky-merchant, and round-number signals.
- Composite transaction scores mapped to low, medium, high, and critical tiers; transactions scoring 15 or more are flagged.
- Benford leading-digit comparison when at least 50 positive amounts are available. This is a dataset-level diagnostic, not an individual transaction classifier.
- Standardized DBSCAN clustering when at least 10 transactions are available, using amount and Z-score, and date/time features when dates are present.
- Account risk profiles based on flagged ratio, maximum score, spending volatility, merchant concentration, and off-hours ratio.
- Account-to-merchant network aggregation, dashboard summaries, CSV exports, and a deterministic Markdown narrative.

## Future Improvements

The upstream roadmap includes real-time streaming, Isolation Forest, time-series anomaly detection, PDF export, authentication, persistent database storage, geolocation analysis, configurable scoring weights, API integration mode, and Docker Compose deployment. These are not implemented in the current project.

---

## Screenshots

  <img width="1024" height="559" alt="image" src="https://github.com/user-attachments/assets/578b6ace-45eb-4805-8822-702effdba1d6" />

> <img width="2559" height="1141" alt="image" src="https://github.com/user-attachments/assets/1e61f264-8d28-4b3e-b600-52d303810f72" />
  <img width="2559" height="1109" alt="image" src="https://github.com/user-attachments/assets/ac5177cf-d869-49b9-a175-3d9f49c30178" />
  <img width="2559" height="1211" alt="image" src="https://github.com/user-attachments/assets/1dba4f82-54ff-4d11-abcd-278ea3695962" />
  <img width="2559" height="1422" alt="image" src="https://github.com/user-attachments/assets/c5aa5902-a1a6-4354-a4f0-83fe21d20f1f" />
  <img width="2559" height="1324" alt="image" src="https://github.com/user-attachments/assets/1dd842ca-b2f9-489b-bea5-ea7dd84b8627" />
  <img width="2551" height="1342" alt="image" src="https://github.com/user-attachments/assets/4a41f0c9-3c6f-43b6-ab52-395eed0ff270" />
  <img width="2559" height="1349" alt="image" src="https://github.com/user-attachments/assets/5cf0b447-386a-4b2b-b66b-df3e33c4a48f" />
  <img width="2387" height="1206" alt="image" src="https://github.com/user-attachments/assets/c8fe01f1-0dec-430b-9c52-4c3d29c5d046" />
  <img width="2329" height="1341" alt="image" src="https://github.com/user-attachments/assets/c69dbbf5-bebe-444d-aabe-27a96c0604d1" />
  <img width="2261" height="929" alt="image" src="https://github.com/user-attachments/assets/3e681b4f-7a45-4b40-9bc5-91997cf46283" />
  <img width="2383" height="1369" alt="image" src="https://github.com/user-attachments/assets/832e6524-0210-4239-9e5a-cd41cba659b5" />
  <img width="1886" height="1206" alt="image" src="https://github.com/user-attachments/assets/bb04acf8-0fff-4f94-9076-30640a98a262" />
  <img width="1032" height="960" alt="image" src="https://github.com/user-attachments/assets/156bcf2d-c0b6-4899-abf9-7a17d57c2715" />


  

  









>
> Place images in a `screenshots/` folder and reference them like:
> ```
> ![Overview Dashboard](screenshots/overview.png)
> ```

---

## Roadmap

- [ ] **Real-time streaming** — WebSocket-based live transaction monitoring
- [ ] **Isolation Forest** — add a second ML model for comparison with DBSCAN
- [ ] **Time-series anomaly detection** — detect unusual spikes in daily volume using Prophet or ARIMA
- [ ] **PDF report export** — one-click professional PDF generation with charts embedded
- [ ] **User authentication** — multi-user support with saved analysis history
- [ ] **Database persistence** — PostgreSQL backend for storing uploaded datasets and results
- [ ] **Geolocation analysis** — map-based visualization if location data is available
- [ ] **Custom scoring weights** — let users adjust the relative importance of each fraud signal
- [ ] **API mode** — headless JSON API for integration into existing pipelines
- [ ] **Docker deployment** — single `docker-compose up` for production-ready setup

---

## License

This project is licensed under the [MIT License](LICENSE).

```
MIT License

Copyright (c) 2025

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
