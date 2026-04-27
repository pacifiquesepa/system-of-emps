import express from 'express';
import cors from 'cors';
import session from 'express-session';
import authRoutes from './routes/auth.js';
import employeeRoutes from './routes/employees.js';
import departmentRoutes from './routes/departments.js';
import salaryRoutes from './routes/salaries.js';
import reportRoutes from './routes/reports.js';
import { requireAuth } from './middleware/auth.js';

const app = express();
const PORT = 5000;

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));

app.use(express.json());

app.use(session({
  secret: 'epms-secret-key-2025',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24
  }
}));

app.use('/api', authRoutes);
app.use('/api/employees', requireAuth, employeeRoutes);
app.use('/api/departments', requireAuth, departmentRoutes);
app.use('/api/salaries', requireAuth, salaryRoutes);
app.use('/api/reports', requireAuth, reportRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

