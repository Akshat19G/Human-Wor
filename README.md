# HumanWor

HumanWor is a free AI humanizer interface: paste text, get a natural rewrite in real time.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## What is real in this build

- No templates, categories, presets, login, pricing, testimonials, or fake reviews.
- A local text-aware humanization engine analyzes sentence shape, repeated patterns, readability, robotic phrasing, transitions, and flow.
- The workspace streams output as it is generated.
- Optional environment variables are included for connecting a hosted AI endpoint later.

## FastAPI backend

A matching backend is included in `backend/main.py` for deployment paths that need Python/FastAPI.

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
