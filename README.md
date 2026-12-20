<div align="center">

# FraudShield – Intelligent Transaction Analysis & Fraud Detection Platform

An intelligent financial transaction analysis platform that identifies suspicious activity, detects anomalies, discovers transaction patterns, analyzes account-level risk, and helps analysts investigate potential fraud. FraudShield recreates the reference application's React and FastAPI architecture while retaining its implemented workflows and analytical methods.
<div align="center">

# 🛡️ FraudShield

### Upload transactions. Catch fraud. Understand why.

An intelligent fraud detection platform that scores every transaction, profiles risky accounts, and explains the results in an interactive dashboard.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-F7931E?logo=scikitlearn&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

</div>

---

## ✨ Features

| | Feature | What it does |
|---|---|---|
| 📥 | **Smart Upload** | Drag and drop CSV or Excel files. Map your own columns, so any format works |
| 🧹 | **Auto Cleaning** | Cleans the data and reports how many bad rows were dropped |
| 🎯 | **Fraud Scoring** | Combines 7 signals into one risk score: **Low, Medium, High, Critical** |
| 📈 | **Z-Score and IQR** | Catches amounts far from an account's normal spending, and global outliers |
| 🔢 | **Benford's Law** | Detects fabricated or manipulated numbers using forensic accounting |
| ⚡ | **Velocity Check** | Spots many transactions in a short time |
| 🌙 | **Off-Hours and Round Amounts** | Flags weekend, night-time and suspiciously round transactions |
| 🏪 | **Risky Merchants** | Build your own merchant watchlist |
| 🤖 | **DBSCAN Clustering** | Machine learning that groups behavior and isolates outliers, with no labeled data |
| 👤 | **Account Profiling** | Risk score for each account, not just each transaction |
| 🕸️ | **Network Graph** | Interactive map linking accounts and merchants, colored by risk |
| 📝 | **Analyst Report** | Plain-language report written by the backend, exportable as Markdown |
| 🎛️ | **Live Filters** | Change dates and thresholds, then re-analyze instantly |
| 📊 | **8 Dashboard Tabs** | Overview, Report, Fraud Detection, Clusters, Accounts, Network, Merchants, Forensics |
| 💾 | **Export** | Download flagged or full results as CSV |
| 🌗 | **Dark / Light Mode** | Follows your system theme |

---

## 🚀 Quick Start

**Requires:** Python 3.10+ and Node.js 18+

**Terminal 1: Backend**
```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**Terminal 2: Frontend**
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**, download a sample file from the landing page, map the columns (Amount, Account ID and Type are required), and click **Run Analysis**.

---

## 🧰 Tech Stack

**Frontend:** React, TypeScript, Vite, Recharts
**Backend:** Python, FastAPI, pandas, NumPy, SciPy, scikit-learn
**Deploy:** Render (backend), Vercel (frontend), Docker

---

## 📸 Screenshots

<p align="center">
  <img width="49%" src="https://github.com/user-attachments/assets/578b6ace-45eb-4805-8822-702effdba1d6" />
  <img width="49%" src="https://github.com/user-attachments/assets/1e61f264-8d28-4b3e-b600-52d303810f72" />
</p>
<p align="center">
  <img width="49%" src="https://github.com/user-attachments/assets/ac5177cf-d869-49b9-a175-3d9f49c30178" />
  <img width="49%" src="https://github.com/user-attachments/assets/1dba4f82-54ff-4d11-abcd-278ea3695962" />
</p>
<p align="center">
  <img width="49%" src="https://github.com/user-attachments/assets/c5aa5902-a1a6-4354-a4f0-83fe21d20f1f" />
  <img width="49%" src="https://github.com/user-attachments/assets/1dd842ca-b2f9-489b-bea5-ea7dd84b8627" />
</p>
<p align="center">
  <img width="49%" src="https://github.com/user-attachments/assets/4a41f0c9-3c6f-43b6-ab52-395eed0ff270" />
  <img width="49%" src="https://github.com/user-attachments/assets/5cf0b447-386a-4b2b-b66b-df3e33c4a48f" />
</p>

---

## 🔌 API

Interactive docs at `http://localhost:8000/docs`

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/upload` | Upload a file, get columns and preview |
| `POST` | `/api/analyze` | Run the full analysis |
| `GET` | `/api/download-flagged` | Export flagged transactions (CSV) |
| `GET` | `/api/download-full` | Export full results (CSV) |
| `GET` | `/api/sample/csv` · `/api/sample/xlsx` | Download sample data |

---

## ⚠️ Note

No database: the backend keeps one dataset in memory and clears it on restart. Fraud scores are statistical indicators to guide investigation, not proof of fraud.

## 📄 License and Credits

MIT License. Based on [Transaction-Analysis-Fraud-Detection](https://github.com/MinThu63/Transaction-Analysis-Fraud-Detection) by MinThu63, adapted by [shubhamjaiswal72](https://github.com/shubhamjaiswal72).
```
