import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import api from './api/axios.js';
import Login from './components/Login.jsx';
import ForgotPassword from './components/ForgotPassword.jsx';
import Layout from './components/Layout.jsx';
import EmployeeForm from './components/EmployeeForm.jsx';
import DepartmentForm from './components/DepartmentForm.jsx';
import SalaryForm from './components/SalaryForm.jsx';
import Reports from './components/Reports.jsx';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/me')
      .then(res => setUser(res.data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const handleLogin = (userData) => setUser(userData);
  const handleLogout = () => { setUser(null); api.post('/logout'); };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-100"><div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div></div>;

  return (
    <BrowserRouter>
      {!user ? (
        <Routes>
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="*" element={<Login onLogin={handleLogin} />} />
        </Routes>
      ) : (
        <Layout user={user} onLogout={handleLogout}>
          <Routes>
            <Route path="/" element={<Navigate to="/employees" />} />
            <Route path="/employees" element={<EmployeeForm />} />
            <Route path="/departments" element={<DepartmentForm />} />
            <Route path="/salaries" element={<SalaryForm />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </Layout>
      )}
    </BrowserRouter>
  );
}

export default App;

