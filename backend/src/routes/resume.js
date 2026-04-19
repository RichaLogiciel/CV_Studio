import { Router } from 'express';
import { pool } from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

export const resumeRouter = Router();

resumeRouter.use(authMiddleware);

resumeRouter.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, resume_data, created_at FROM resumes
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT 1`,
      [req.userId]
    );

    if (result.rows.length === 0) {
      return res.json({ resume: null });
    }

    const row = result.rows[0];
    res.json({
      resume: {
        id: row.id,
        resume_data: row.resume_data,
        created_at: row.created_at,
      },
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

resumeRouter.post('/', async (req, res) => {
  try {
    const resumeData = req.body?.resume_data;
    if (resumeData === undefined || resumeData === null || typeof resumeData !== 'object') {
      return res.status(400).json({ error: 'resume_data must be a JSON object' });
    }

    const existing = await pool.query(
      'SELECT id FROM resumes WHERE user_id = $1 LIMIT 1',
      [req.userId]
    );
    if (existing.rows.length > 0) {
      return res.status(409).json({
        error: 'Resume already exists. Use update to save changes.',
      });
    }

    const result = await pool.query(
      `INSERT INTO resumes (user_id, resume_data) VALUES ($1, $2::jsonb)
       RETURNING id, resume_data, created_at`,
      [req.userId, JSON.stringify(resumeData)]
    );

    const row = result.rows[0];
    res.status(201).json({
      resume: {
        id: row.id,
        resume_data: row.resume_data,
        created_at: row.created_at,
      },
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

resumeRouter.put('/', async (req, res) => {
  try {
    const resumeData = req.body?.resume_data;
    if (resumeData === undefined || resumeData === null || typeof resumeData !== 'object') {
      return res.status(400).json({ error: 'resume_data must be a JSON object' });
    }

    const existing = await pool.query(
      `SELECT id FROM resumes WHERE user_id = $1 ORDER BY created_at DESC LIMIT 1`,
      [req.userId]
    );
    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'No resume found. Save a new resume first.' });
    }

    const resumeId = existing.rows[0].id;
    const result = await pool.query(
      `UPDATE resumes SET resume_data = $1::jsonb WHERE id = $2 AND user_id = $3
       RETURNING id, resume_data, created_at`,
      [JSON.stringify(resumeData), resumeId, req.userId]
    );

    const row = result.rows[0];
    res.json({
      resume: {
        id: row.id,
        resume_data: row.resume_data,
        created_at: row.created_at,
      },
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});
