import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import AdminLayout from '../../components/AdminLayout';
import BASE_URL from '../../utils/api';

const EMPTY = { student: '', amount: '', type: 'tuition', term: '', year: new Date().getFullYear(), status: 'unpaid' };

export default function ManageFees() {
  const { user } = useAuth();
  const [fees, setFees] = useState([]);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all');
  const headers = { Authorization: `Bearer ${user.token}` };
  const FEES_API = `${BASE_URL}/fees`;
  const STUDENTS_API = `${BASE_URL}/students`;

  const fetchAll = async () => {
    const [f, s] = await Promise.all([axios.get(FEES_API, { headers }), axios.get(STUDENTS_API, { headers })]);
    setFees(f.data);
    setStudents(s.data);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(FEES_API, form, { headers });
    setForm(EMPTY);
    setShowModal(false);
    fetchAll();
  };

  const markPaid = async (id) => {
    await axios.patch(`${FEES_API}/${id}/pay`, {}, { headers });
    fetchAll();
  };

  const filtered = filter === 'all' ? fees : fees.filter((f) => f.status === filter);
  const totalCollected = fees.filter((f) => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0);
  const totalPending = fees.filter((f) => f.status !== 'paid').reduce((sum, f) => sum + f.amount, 0);

  return (
    <AdminLayout>
      <div className="p-6 md:p-8">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h2 className="text-3xl font-black text-slate-900">Fee Management</h2>
          <button onClick={() => setShowModal(true)} className="rounded-lg bg-indigo-700 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-800">
            Add Fee Record
          </button>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="text-2xl font-black text-emerald-800">UGX {totalCollected.toLocaleString()}</p>
            <p className="text-sm text-emerald-700">Total Collected</p>
          </div>
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
            <p className="text-2xl font-black text-rose-800">UGX {totalPending.toLocaleString()}</p>
            <p className="text-sm text-rose-700">Total Pending</p>
          </div>
          <div className="rounded-2xl border border-cyan-200 bg-cyan-50 p-5">
            <p className="text-2xl font-black text-cyan-800">{fees.length}</p>
            <p className="text-sm text-cyan-700">Total Records</p>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {['all', 'paid', 'unpaid', 'partial'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1 text-sm font-semibold capitalize ${
                filter === f ? 'bg-indigo-700 text-white' : 'border border-slate-300 bg-white text-slate-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-slate-900 text-white">
              <tr>
                {['Student', 'Amount (UGX)', 'Type', 'Term', 'Year', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((f, i) => (
                <tr key={f._id} className={i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                  <td className="px-4 py-3 font-medium">{f.student?.user?.name}</td>
                  <td className="px-4 py-3">{f.amount?.toLocaleString()}</td>
                  <td className="px-4 py-3 capitalize">{f.type}</td>
                  <td className="px-4 py-3">{f.term}</td>
                  <td className="px-4 py-3">{f.year}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-semibold ${
                        f.status === 'paid'
                          ? 'bg-emerald-100 text-emerald-700'
                          : f.status === 'partial'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      {f.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {f.status !== 'paid' && (
                        <button onClick={() => markPaid(f._id)} className="rounded bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
                          Mark Paid
                        </button>
                      )}
                      <button
                        onClick={async () => {
                          await axios.delete(`${FEES_API}/${f._id}`, { headers });
                          fetchAll();
                        }}
                        className="rounded bg-rose-600 px-3 py-1 text-xs font-semibold text-white"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
              <h3 className="mb-5 text-2xl font-bold text-slate-900">Add Fee Record</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Student</label>
                  <select
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    value={form.student}
                    onChange={(e) => setForm({ ...form, student: e.target.value })}
                    required
                  >
                    <option value="">Select Student</option>
                    {students.map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.user?.name} ({s.studentId})
                      </option>
                    ))}
                  </select>
                </div>

                {[
                  ['amount', 'Amount (UGX)', 'number'],
                  ['term', 'Term', 'text'],
                  ['year', 'Year', 'number'],
                ].map(([f, label, type]) => (
                  <div key={f}>
                    <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
                    <input
                      type={type}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      value={form[f]}
                      onChange={(e) => setForm({ ...form, [f]: e.target.value })}
                      required
                    />
                  </div>
                ))}

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Fee Type</label>
                  <select
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                  >
                    {['tuition', 'exam', 'library', 'other'].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3 pt-1">
                  <button type="submit" className="flex-1 rounded-lg bg-indigo-700 py-2 font-semibold text-white">
                    Save Record
                  </button>
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 rounded-lg border border-slate-300 py-2 font-semibold">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
