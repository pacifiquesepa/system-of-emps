import bcrypt from 'bcryptjs';
import mysql from 'mysql2/promise';

async function resetAdminPassword() {
  const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'EPMS'
  });

  const hash = await bcrypt.hash('admin123', 10);
  console.log('New hash:', hash);

  await pool.execute(
    "UPDATE Users SET password = ? WHERE username = 'admin'",
    [hash]
  );

  console.log('Password updated');

  // Verify
  const [rows] = await pool.execute("SELECT * FROM Users WHERE username = 'admin'");
  console.log('User:', rows[0]);

  const valid = await bcrypt.compare('admin123', rows[0].password);
  console.log('Test login:', valid ? 'SUCCESS' : 'FAILED');

  await pool.end();
}

resetAdminPassword().catch(console.error);
