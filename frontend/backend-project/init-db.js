import mysql from 'mysql2/promise';

const config = {
  host: 'localhost',
  user: 'root',
  password: ''
};

async function initDatabase() {
  const connection = await mysql.createConnection(config);

  try {
    await connection.query('CREATE DATABASE IF NOT EXISTS EPMS');
    await connection.query('USE EPMS');

    await connection.query(`
      CREATE TABLE IF NOT EXISTS Department (
        DepartmentCode VARCHAR(10) PRIMARY KEY,
        DepartmentName VARCHAR(100) NOT NULL,
        GrossSalary DECIMAL(12,2) NOT NULL
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS Employee (
        employeeNumber VARCHAR(20) PRIMARY KEY,
        FirstName VARCHAR(50) NOT NULL,
        LastName VARCHAR(50) NOT NULL,
        Position VARCHAR(50) NOT NULL,
        Address VARCHAR(100),
        Telephone VARCHAR(20),
        Gender ENUM('Male','Female','Other') NOT NULL,
        hiredDate DATE NOT NULL,
        DepartmentCode VARCHAR(10),
        FOREIGN KEY (DepartmentCode) REFERENCES Department(DepartmentCode)
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS Salary (
        salaryId INT AUTO_INCREMENT PRIMARY KEY,
        employeeNumber VARCHAR(20) NOT NULL,
        GrossSalary DECIMAL(12,2) NOT NULL,
        TotalDeduction DECIMAL(12,2) NOT NULL,
        NetSalary DECIMAL(12,2) NOT NULL,
        month VARCHAR(20) NOT NULL,
        FOREIGN KEY (employeeNumber) REFERENCES Employee(employeeNumber)
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS Users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL
      )
    `);

    const [deptRows] = await connection.query('SELECT * FROM Department');
    if (deptRows.length === 0) {
      await connection.query(`
        INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary) VALUES
        ('CW', 'Carwash', 300000),
        ('ST', 'Stock', 200000),
        ('MC', 'Mechanic', 450000),
        ('ADMS', 'Administration Staff', 600000)
      `);
      console.log('Departments seeded');
    }

    const [userRows] = await connection.query('SELECT * FROM Users');
    if (userRows.length === 0) {
      const bcrypt = await import('bcryptjs');
      const hashed = await bcrypt.hash('admin123', 10);
      await connection.query(
        'INSERT INTO Users (username, password) VALUES (?, ?)',
        ['admin', hashed]
      );
      console.log('Default user created: admin / admin123');
    }

    console.log('Database initialized successfully');
  } catch (err) {
    console.error('Database initialization error:', err);
  } finally {
    await connection.end();
  }
}

initDatabase();
