import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth.js';
import { resumeRouter } from './routes/resume.js';
import { pool } from './db.js';

if (!process.env.JWT_SECRET) {
  console.error(
    '\n[CV_Studio] Missing JWT_SECRET. Add it to backend/.env (see .env.example).\n'
  );
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5000;

// In dev, reflect any Origin (localhost vs 127.0.0.1, custom ports). In production set CLIENT_ORIGIN.
app.use(
  cors({
    origin:
      process.env.NODE_ENV === 'production'
        ? process.env.CLIENT_ORIGIN || 'http://localhost:5173'
        : true,
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/auth', authRouter);
app.use('/resume', resumeRouter);

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

async function start() {
  try {
    await pool.query('SELECT 1');
    console.log('[CV_Studio] Database connection OK');
  } catch (e) {
    console.error('\n[CV_Studio] Cannot reach PostgreSQL.');
    console.error('Check DATABASE_URL in backend/.env and that the server is running.');
    console.error('Apply backend/schema.sql to your database if you have not yet.\n');
    console.error(e.message);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`CV_Studio API listening on http://localhost:${PORT}`);
  });
}

start();
