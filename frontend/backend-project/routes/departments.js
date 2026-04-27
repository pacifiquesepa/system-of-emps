import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Department');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  const { DepartmentCode, DepartmentName, GrossSalary } = req.body;
  try {
    await pool.query(
      'INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary) VALUES (?, ?, ?)',
      [DepartmentCode, DepartmentName, GrossSalary]
    );
    res.status(201).json({ message: 'Department added successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;

