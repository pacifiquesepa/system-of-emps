import express from 'express';
import session from 'express-session';
import bcrypt from 'bcryptjs';
import mysql from 'mysql2/promise';

const app = express();
app.use(express.json());
app.use(session({
  secret: 'test',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, httpOnly: true }
}));

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'EPMS',
  waitForConnections: true,
  connectionLimit: 10
});

app.post('/test-login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const [rows] = await pool.query('SELECT * FROM Users WHERE username = ?', [username]);
    if (rows.length === 0) return res.status(401).json({ message: 'User not found' });
    const user = rows[0];
    console.log('DB user:', user);
    const valid = await bcrypt.compare(password, user.password);
    console.log('Password valid:', valid);
    res.json({ valid, user: { id: user.id, username: user.username } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5001, () => {
  console.log('Test server on 5001');
  // Test immediately
  fetch('http://localhost:5001/test-login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'admin', password: 'admin123' })
  })
  .then(r => r.json())
  .then(console.log)
  .catch(console.error);
});
