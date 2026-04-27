import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

router.get('/payroll', async (req, res) => {
  const { month } = req.query;
  try {
    const [rows] = await pool.query(`
      SELECT 
        e.FirstName,
        e.LastName,
        e.Position,
        d.DepartmentName AS Department,
        s.NetSalary
      FROM Salary s
      JOIN Employee e ON s.employeeNumber = e.employeeNumber
      LEFT JOIN Department d ON e.DepartmentCode = d.DepartmentCode
      WHERE s.month = ?
    `, [month]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;

