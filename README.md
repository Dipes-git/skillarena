# SkillArena

SkillArena is a daily skill challenge and peer evaluation web application built with React (Vite), Node.js + Express, and PostgreSQL.

## Project Structure

- `Backend/`: Express REST API, PostgreSQL database setup, JWT HTTP-only cookie authentication, RBAC middleware, and tests
- `Frontend/`: React + Vite client with React Router and Tailwind CSS
- `0.0-notes/`: Development notes and commit conventions

## Run Locally

### Backend
```bash
cd Backend
npm install
# Configure Backend/.env from .env.example
npm run dev
```
Runs on `http://localhost:8000` by default and initializes `skillarena_db` tables on startup.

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
