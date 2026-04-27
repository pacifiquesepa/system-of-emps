import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT s.*, e.FirstName, e.LastName, e.Position, d.DepartmentName 
      FROM Salary s
      JOIN Employee e ON s.employeeNumber = e.employeeNumber
      LEFT JOIN Department d ON e.DepartmentCode = d.DepartmentCode
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  const { employeeNumber, GrossSalary, TotalDeduction, NetSalary, month } = req.body;
  try {
    await pool.query(
      'INSERT INTO Salary (employeeNumber, GrossSalary, TotalDeduction, NetSalary, month) VALUES (?, ?, ?, ?, ?)',
      [employeeNumber, GrossSalary, TotalDeduction, NetSalary, month]
    );
    res.status(201).json({ message: 'Salary record added successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  const { employeeNumber, GrossSalary, TotalDeduction, NetSalary, month } = req.body;
  try {
    await pool.query(
      'UPDATE Salary SET employeeNumber=?, GrossSalary=?, TotalDeduction=?, NetSalary=?, month=? WHERE salaryId=?',
      [employeeNumber, GrossSalary, TotalDeduction, NetSalary, month, req.params.id]
    );
    res.json({ message: 'Salary record updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM Salary WHERE salaryId = ?', [req.params.id]);
    res.json({ message: 'Salary record deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;

