import { useState } from 'react';
import api from '../api/axios.js';
import { FileText, Search } from 'lucide-react';

export default function Reports() {
  const [month, setMonth] = useState('');
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const generateReport = async (e) => {
    e.preventDefault();
    if (!month) return;
    setLoading(true);
    try {
      const res = await api.get(`/reports/payroll?month=${month}`);
      setReport(res.data);
      setSearched(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const totalNet = report.reduce((sum, r) => sum + Number(r.NetSalary || 0), 0);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <FileText className="text-indigo-600" size={28} />
        <h1 className="text-2xl font-bold text-gray-800">Monthly Payroll Report</h1>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <form onSubmit={generateReport} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Month</label>
            <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" required />
          </div>
          <button type="submit" disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-lg transition flex items-center gap-2">
            <Search size={18} /> {loading ? 'Generating...' : 'Generate Report'}
          </button>
        </form>
      </div>

      {searched && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
            <h2 className="font-semibold text-gray-700">Payroll for {month}</h2>
            <span className="text-sm text-gray-500">{report.length} employees</span>
          </div>
          {report.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No records found for this month.</div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">First Name</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Last Name</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Position</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Department</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Net Salary (RWF)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.map((r, i) => (
                      <tr key={i} className="border-t hover:bg-gray-50 transition">
                        <td className="px-4 py-3 text-sm">{r.FirstName}</td>
                        <td className="px-4 py-3 text-sm">{r.LastName}</td>
                        <td className="px-4 py-3 text-sm">{r.Position}</td>
                        <td className="px-4 py-3 text-sm">{r.Department}</td>
                        <td className="px-4 py-3 text-sm font-semibold text-indigo-600 text-right">{Number(r.NetSalary).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-4 bg-gray-50 border-t flex justify-between items-center">
                <span className="font-semibold text-gray-700">Total Net Salary:</span>
                <span className="text-xl font-bold text-indigo-600">{totalNet.toLocaleString()} RWF</span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

