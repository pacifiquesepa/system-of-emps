import { useState, useEffect } from 'react';
import api from '../api/axios.js';
import { Plus, Wallet, Pencil, Trash2, X } from 'lucide-react';

export default function SalaryForm() {
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState('');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    employeeNumber: '',
    GrossSalary: '',
    TotalDeduction: '',
    NetSalary: '',
    month: ''
  });

  useEffect(() => { fetchSalaries(); fetchEmployees(); fetchDepartments(); }, []);

  const fetchSalaries = async () => { try { const res = await api.get('/salaries'); setSalaries(res.data); } catch (err) { console.error(err); } };
  const fetchEmployees = async () => { try { const res = await api.get('/employees'); setEmployees(res.data); if (res.data.length > 0) setForm(prev => ({ ...prev, employeeNumber: res.data[0].employeeNumber })); } catch (err) { console.error(err); } };
  const fetchDepartments = async () => { try { const res = await api.get('/departments'); setDepartments(res.data); } catch (err) { console.error(err); } };

  const getEmployeeGross = (empNumber) => {
    const emp = employees.find(e => e.employeeNumber === empNumber);
    if (!emp) return '';
    const dept = departments.find(d => d.DepartmentCode === emp.DepartmentCode);
    return dept ? dept.GrossSalary : '';
  };

  const handleEmployeeChange = (e) => {
    const empNumber = e.target.value;
    const gross = getEmployeeGross(empNumber);
    setForm(prev => ({ ...prev, employeeNumber: empNumber, GrossSalary: gross, NetSalary: gross && prev.TotalDeduction ? (gross - prev.TotalDeduction) : '' }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => {
      const updated = { ...prev, [name]: value };
      if (name === 'GrossSalary' || name === 'TotalDeduction') {
        const gross = parseFloat(name === 'GrossSalary' ? value : prev.GrossSalary) || 0;
        const deduction = parseFloat(name === 'TotalDeduction' ? value : prev.TotalDeduction) || 0;
        updated.NetSalary = gross - deduction;
      }
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) { await api.put(`/salaries/${editing}`, form); setMessage('Salary record updated!'); setEditing(null); }
      else { await api.post('/salaries', form); setMessage('Salary record added!'); }
      setForm({ employeeNumber: employees[0]?.employeeNumber || '', GrossSalary: '', TotalDeduction: '', NetSalary: '', month: '' });
      fetchSalaries(); setTimeout(() => setMessage(''), 3000);
    } catch (err) { setMessage(err.response?.data?.message || 'Error'); }
  };

  const handleEdit = (salary) => {
    setEditing(salary.salaryId);
    setForm({ employeeNumber: salary.employeeNumber, GrossSalary: salary.GrossSalary, TotalDeduction: salary.TotalDeduction, NetSalary: salary.NetSalary, month: salary.month });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete?')) return;
    try { await api.delete(`/salaries/${id}`); setMessage('Deleted!'); fetchSalaries(); setTimeout(() => setMessage(''), 3000); }
    catch (err) { setMessage(err.response?.data?.message || 'Error'); }
  };

  const cancelEdit = () => { setEditing(null); setForm({ employeeNumber: employees[0]?.employeeNumber || '', GrossSalary: '', TotalDeduction: '', NetSalary: '', month: '' }); };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Wallet className="text-indigo-600" size={28} />
        <h1 className="text-2xl font-bold text-gray-800">Salary Management</h1>
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <Plus size={20} className="text-indigo-600" />
            {editing ? 'Edit Salary' : 'Add Salary'}
          </h2>
          {message && <div className={`p-3 rounded-lg mb-4 text-sm ${message.includes('!') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>{message}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Employee</label>
              <select name="employeeNumber" value={form.employeeNumber} onChange={handleEmployeeChange} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
                {employees.map(e => <option key={e.employeeNumber} value={e.employeeNumber}>{e.FirstName} {e.LastName}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gross Salary</label>
                <input type="number" name="GrossSalary" value={form.GrossSalary} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Deduction</label>
                <input type="number" name="TotalDeduction" value={form.TotalDeduction} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" required />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Net Salary</label>
              <input type="number" name="NetSalary" value={form.NetSalary} readOnly className="w-full px-3 py-2 border rounded-lg bg-gray-50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
              <input type="month" name="month" value={form.month} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" required />
            </div>
            <div className="flex gap-3">
              <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition">{editing ? 'Update' : 'Add'}</button>
              {editing && <button type="button" onClick={cancelEdit} className="px-4 py-2.5 bg-gray-200 hover:bg-gray-300 rounded-lg flex items-center gap-2"><X size={18} /> Cancel</button>}
            </div>
          </form>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Salary Records</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="bg-gray-50"><th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Employee</th><th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Gross</th><th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Deduction</th><th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Net</th><th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Month</th><th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Actions</th></tr></thead>
              <tbody>
                {salaries.map(s => (
                  <tr key={s.salaryId} className="border-t">
                    <td className="px-3 py-2 text-sm">{s.FirstName} {s.LastName}</td>
                    <td className="px-3 py-2 text-sm">{s.GrossSalary?.toLocaleString()}</td>
                    <td className="px-3 py-2 text-sm">{s.TotalDeduction?.toLocaleString()}</td>
                    <td className="px-3 py-2 text-sm font-semibold text-indigo-600">{s.NetSalary?.toLocaleString()}</td>
                    <td className="px-3 py-2 text-sm">{s.month}</td>
                    <td className="px-3 py-2 flex gap-2">
                      <button onClick={() => handleEdit(s)} className="text-amber-600 hover:bg-amber-50 p-1.5 rounded-lg transition"><Pencil size={16} /></button>
                      <button onClick={() => handleDelete(s.salaryId)} className="text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

