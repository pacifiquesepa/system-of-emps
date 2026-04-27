import { useState, useEffect } from 'react';
import api from '../api/axios.js';
import { Plus, Building2 } from 'lucide-react';

export default function DepartmentForm() {
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    DepartmentCode: '',
    DepartmentName: '',
    GrossSalary: ''
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const res = await api.get('/departments');
      setDepartments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/departments', form);
      setMessage('Department added successfully!');
      setForm({ DepartmentCode: '', DepartmentName: '', GrossSalary: '' });
      fetchDepartments();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error adding department');
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Building2 className="text-indigo-600" size={28} />
        <h1 className="text-2xl font-bold text-gray-800">Department Management</h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <Plus size={20} className="text-indigo-600" />
            Add New Department
          </h2>
          {message && (
            <div className={`p-3 rounded-lg mb-4 text-sm ${message.includes('success') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
              {message}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department Code</label>
              <input name="DepartmentCode" value={form.DepartmentCode} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department Name</label>
              <input name="DepartmentName" value={form.DepartmentName} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gross Salary (RWF)</label>
              <input type="number" name="GrossSalary" value={form.GrossSalary} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" required />
            </div>
            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition">
              Add Department
            </button>
          </form>
        </div>

        {/* List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Department List</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600 font-medium">
                <tr>
                  <th className="px-3 py-2 text-left">Code</th>
                  <th className="px-3 py-2 text-left">Name</th>
                  <th className="px-3 py-2 text-left">Gross Salary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {departments.map(d => (
                  <tr key={d.DepartmentCode} className="hover:bg-gray-50">
                    <td className="px-3 py-2 font-medium">{d.DepartmentCode}</td>
                    <td className="px-3 py-2">{d.DepartmentName}</td>
                    <td className="px-3 py-2">{Number(d.GrossSalary).toLocaleString()} RWF</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {departments.length === 0 && <p className="text-gray-400 text-center py-6">No departments found</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

