# Agentic AI Expense Tracker

## Overview
A comprehensive Expense Tracker powered by Agentic AI, supporting Individual and Business personas.

## Tech Stack
- **Backend**: FastAPI, Python
- **Frontend**: Next.js (App Router), TailwindCSS, TypeScript
- **Agents**: Custom Agent Orchestrator with mocked LLM/OCR capabilities.

## Quick Start

### Backend
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000` to view the app.
