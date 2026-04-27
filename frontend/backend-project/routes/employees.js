import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT e.*, d.DepartmentName 
      FROM Employee e 
      LEFT JOIN Department d ON e.DepartmentCode = d.DepartmentCode
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  const { employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode } = req.body;
  try {
    await pool.query(
      'INSERT INTO Employee (employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode]
    );
    res.status(201).json({ message: 'Employee added successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;

