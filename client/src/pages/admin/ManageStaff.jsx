import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import AdminLayout from '../../components/AdminLayout';
import BASE_URL from '../../utils/api';

const EMPTY = {
  name: '',
  email: '',
  password: '',
  staffId: '',
  department: '',
  subject: '',
  phone: '',
  qualification: '',
  joinDate: '',
};

export default function ManageStaff() {
  const { user } = useAuth();
  const [staff, setStaff] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const headers = { Authorization: `Bearer ${user.token}` };
  const API = `${BASE_URL}/staff`;

  const fetchStaff = async () => {
    const { data } = await axios.get(API, { headers });
    setStaff(data);
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await axios.put(`${API}/${editing}`, form, { headers });
    } else {
      await axios.post(API, form, { headers });
    }
    setForm(EMPTY);
    setEditing(null);
    setShowModal(false);
    fetchStaff();
  };

  const handleEdit = (s) => {
    setForm({
      name: s.user?.name || '',
      email: s.user?.email || '',
      password: '',
      staffId: s.staffId || '',
      department: s.department || '',
      subject: s.subject || '',
      phone: s.phone || '',
      qualification: s.qualification || '',
      joinDate: s.joinDate?.split('T')[0] || '',
    });
    setEditing(s._id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this staff member?')) return;
    await axios.delete(`${API}/${id}`, { headers });
    fetchStaff();
  };

  const fields = [
    ['name', 'Full Name', 'text'],
    ['email', 'Email', 'email'],
    ['password', 'Password', 'password'],
    ['staffId', 'Staff ID', 'text'],
    ['department', 'Department', 'text'],
    ['subject', 'Subject', 'text'],
    ['phone', 'Phone', 'text'],
    ['qualification', 'Qualification', 'text'],
    ['joinDate', 'Join Date', 'date'],
  ];

  return (
    <AdminLayout>
      <div className="p-6 md:p-8">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h2 className="text-3xl font-black text-slate-900">Manage Staff</h2>
          <button
            onClick={() => {
              setForm(EMPTY);
              setEditing(null);
              setShowModal(true);
            }}
            className="rounded-lg bg-emerald-700 px-5 py-2.5 font-semibold text-white transition hover:bg-emerald-800"
          >
            Add Staff
          </button>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-slate-900 text-white">
              <tr>
                {['Staff ID', 'Name', 'Department', 'Subject', 'Phone', 'Qualification', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {staff.map((s, i) => (
                <tr key={s._id} className={i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                  <td className="px-4 py-3">{s.staffId}</td>
                  <td className="px-4 py-3 font-medium">{s.user?.name}</td>
                  <td className="px-4 py-3">{s.department}</td>
                  <td className="px-4 py-3">{s.subject}</td>
                  <td className="px-4 py-3">{s.phone}</td>
                  <td className="px-4 py-3">{s.qualification}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(s)} className="rounded bg-amber-500 px-3 py-1 text-xs font-semibold text-white">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(s._id)} className="rounded bg-rose-600 px-3 py-1 text-xs font-semibold text-white">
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
            <div className="w-full max-w-3xl rounded-2xl bg-white p-6 shadow-2xl">
              <h3 className="mb-5 text-2xl font-bold text-slate-900">{editing ? 'Edit Staff Member' : 'Add Staff Member'}</h3>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {fields.map(([field, label, type]) => (
                  <div key={field}>
                    <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
                    <input
                      type={type}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      value={form[field]}
                      onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                      required={!(editing && field === 'password')}
                    />
                  </div>
                ))}
                <div className="col-span-1 mt-2 flex gap-3 md:col-span-2">
                  <button type="submit" className="flex-1 rounded-lg bg-emerald-700 py-2 font-semibold text-white">
                    {editing ? 'Update' : 'Create'} Staff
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
