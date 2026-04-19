# CV_Studio

## Purpose

**CV_Studio** is a full-stack resume builder web application. It lets users sign up, log in securely, and create or edit a professional resume using a form on one side and a **live preview** on the other. Resume content is stored as a single **JSON** document in PostgreSQL (minimal relational data: users and one resume record per user). Users can **save** and **update** their resume in the cloud and **download a PDF** for printing or sharing.

It is suitable as a college or portfolio project: modern UI (glass-style layout, gradients), JWT-based authentication, and a clear separation between **frontend** (`React` + `Vite` + `Tailwind CSS`) and **backend** (`Node.js` + `Express` + `PostgreSQL`).

---

## Prerequisites

- **Node.js** (v18+ recommended)
- **PostgreSQL** (running locally or remotely)
- **npm** (comes with Node)

---

## Project structure

```
CV_Studio/
├── frontend/     # React + Vite + Tailwind (web UI)
├── backend/      # Express API + JWT + PostgreSQL
└── README.md
```

---

## 1. Database setup

1. Create a PostgreSQL database, for example:

   ```sql
   CREATE DATABASE cv_studio;
   ```

2. Run the schema script against that database (path from the repo root):

   ```bash
   psql -U your_user -d cv_studio -f backend/schema.sql
   ```

   On Windows you can use `psql`, pgAdmin, or any SQL client to execute `backend/schema.sql`.

This creates the `users` table (email, hashed password) and the `resumes` table with a **jsonb** column `resume_data` for the full resume payload.

---

## 2. Backend (API)

1. Go to the backend folder:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file (copy from the example):

   ```bash
   copy .env.example .env
   ```

   On macOS/Linux: `cp .env.example .env`

4. Edit **`.env`** and set at least **`JWT_SECRET`**, plus database config using **either**:

   **Option A — one URL (recommended)**  
   `DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/cv_studio`  
   The **database name** is the part after the last `/` (`cv_studio` here). You still need user, password, host, and port in the URL.

   **Option B — separate fields** (if you prefer to set only a “db name” and user/password)  
   Do not set `DATABASE_URL`, and instead set: `DB_NAME=cv_studio`, `DB_USER`, `DB_PASSWORD`, and optionally `DB_HOST` (default `localhost`), `DB_PORT` (default `5432`).

   | Variable        | Description |
   |----------------|-------------|
   | `JWT_SECRET`   | A long random string used to sign JWTs (do not commit real secrets) |
   | `PORT`         | API port (default `5000`) |
   | `CLIENT_ORIGIN` | (Optional) Frontend origin for CORS; default is `http://localhost:5173` |

5. Start the API:

   ```bash
   npm run dev
   ```

   Or without file watching:

   ```bash
   npm start
   ```

The server listens on **http://localhost:5000** by default. You can check **GET** `http://localhost:5000/health` — it should return `{ "ok": true }`.

---

## 3. Frontend (web app)

1. Open a new terminal and go to the frontend folder:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the URL shown in the terminal (usually **http://localhost:5173**).

In development, Vite proxies **`/api`** to the backend, so the app talks to the API without extra configuration.

### Production build (optional)

```bash
cd frontend
npm run build
npm run preview
```

If the frontend is hosted on a **different origin** than the API, set **`VITE_API_URL`** in `frontend/.env` to your API base URL (no trailing slash). Otherwise the app uses `/api` relative to the same host.

---

## Typical workflow

1. Start PostgreSQL.
2. Start the **backend** (`cd backend && npm run dev`).
3. Start the **frontend** (`cd frontend && npm run dev`).
4. In the browser: **Sign up** → **Dashboard** → **Resume builder**, edit fields, use **Save resume** / **Update resume**, then **Download PDF** if needed.

---

## API overview (for reference)

| Method | Path            | Auth | Description |
|--------|-----------------|------|-------------|
| POST   | `/auth/signup`  | No   | Register; returns JWT |
| POST   | `/auth/login`   | No   | Login; returns JWT |
| GET    | `/resume`       | Yes  | Get current user’s resume (or `null`) |
| POST   | `/resume`       | Yes  | Create resume (only if none exists yet) |
| PUT    | `/resume`       | Yes  | Update existing resume |

Send `Authorization: Bearer <token>` for protected routes.

---

## Troubleshooting (signup / login fails)

1. **`backend/.env` must exist** — Copy `backend/.env.example` to `backend/.env` and set **`JWT_SECRET`** plus either **`DATABASE_URL`** (full URL) or **`DB_NAME`** / **`DB_USER`** / **`DB_PASSWORD`**. A database name alone is not enough: the driver also needs host, port, and credentials (either inside the URL or as separate variables).

2. **PostgreSQL must be running** — The API checks the database on startup (`SELECT 1`). If you see *Cannot reach PostgreSQL*, start your Postgres service and confirm `DATABASE_URL` (host, port, user, password, database name).

3. **Apply the schema** — Run `backend/schema.sql` on your database so the `users` and `resumes` tables exist.

4. **Backend must be running on port 5000** (or whatever you set in `PORT`) **before** you use the app — From `backend/`, run `npm run dev`. The frontend dev server proxies `/api` to `http://127.0.0.1:5000`. If the backend is not running, the browser may show **502 Bad Gateway** on `/api/...` requests (Vite’s proxy cannot forward to nothing). Start the backend first; you should see `Database connection OK` and `listening on http://localhost:5000`. Test **GET** `http://127.0.0.1:5000/health` in the browser — it should return `{"ok":true}`.

5. **Run both servers** — Use two terminals: one for `backend`, one for `frontend` (`npm run dev` in each).

---

## License

Use and modify freely for learning and portfolio use.
