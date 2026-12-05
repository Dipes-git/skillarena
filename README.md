# SkillArena

A developer skill assessment and peer evaluation web application built with **React (Vite)**, **Node.js + Express v5**, and **PostgreSQL**.

## Project Structure

- `Backend/` — Express v5 REST API, PostgreSQL schema/migrations, JWT HTTP-only cookie auth, `node --test` suite
- `Frontend/` — React + Vite single-page client
- `0.0-notes/` — Development notes and commit conventions
- `SPRINT_PLAN.md` — 8-sprint individual project roadmap

## Run Locally

### Backend
```bash
cd Backend
npm install
# Configure Backend/.env (copy from .env.example if needed)
npm run dev
```
Runs on `http://localhost:8000` by default and initializes the configured PostgreSQL database (`skillarena_db`) and tables on startup.

### Frontend
```bash
cd Frontend
npm install
npm run dev
```
Runs on `http://localhost:5173` by default.

## Tests
```bash
cd Backend
npm test
```
