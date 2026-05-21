import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import AdminLayout from '../../components/AdminLayout';
import BASE_URL from '../../utils/api';

const API = BASE_URL;

const EMPTY_FORM = {
  name: '',
  email: '',
  password: '',
  studentId: '',
  class: '',
  stream: '',
  gender: '',
  parentName: '',
  parentContact: '',
  address: '',
  enrollmentYear: new Date().getFullYear(),
};

const EMPTY_REVIEW = {
  studentId: '',
  class: '',
  stream: '',
  enrollmentYear: new Date().getFullYear(),
  adminReply: '',
};

export default function ManageStudents() {
  const { user } = useAuth();
  const headers = { Authorization: `Bearer ${user.token}` };
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [requests, setRequests] = useState([]);
  const [reviewFormById, setReviewFormById] = useState({});
  const [reviewMessage, setReviewMessage] = useState('');
  const [reviewError, setReviewError] = useState('');

  const fetchStudents = async () => {
    const { data } = await axios.get(`${API}/students`, { headers });
    setStudents(data);
  };

  const fetchRequests = async () => {
    const { data } = await axios.get(`${API}/students/requests`, { headers });
    setRequests(data);
  };

  useEffect(() => {
    fetchStudents();
    fetchRequests();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await axios.put(`${API}/students/${editing}`, form, { headers });
      } else {
        await axios.post(`${API}/students`, form, { headers });
      }
      fetchStudents();
      setShowForm(false);
      setEditing(null);
      setForm(EMPTY_FORM);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save student');
    }
  };

  const handleEdit = (s) => {
    setEditing(s._id);
    setForm({
      name: s.user?.name || '',
      email: s.user?.email || '',
      password: '',
      studentId: s.studentId || '',
      class: s.class || '',
      stream: s.stream || '',
      gender: s.gender || '',
      parentName: s.parentName || '',
      parentContact: s.parentContact || '',
      address: s.address || '',
      enrollmentYear: s.enrollmentYear || new Date().getFullYear(),
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this student?')) return;
    await axios.delete(`${API}/students/${id}`, { headers });
    fetchStudents();
  };

  const setReviewForm = (id, patch) => {
    const current = reviewFormById[id] || EMPTY_REVIEW;
    setReviewFormById((prev) => ({
      ...prev,
      [id]: { ...current, ...patch },
    }));
  };

  const handleReview = async (requestId, action) => {
    const review = reviewFormById[requestId] || EMPTY_REVIEW;
    try {
      const { data } = await axios.patch(
        `${API}/students/requests/${requestId}/review`,
        {
          action,
          ...review,
        },
        { headers }
      );
      const mailStatus = data?.emailSent
        ? 'Email sent to student successfully.'
        : `Email not sent${data?.emailError ? `: ${data.emailError}` : '.'}`;
      setReviewError('');
      setReviewMessage(`${data?.message || 'Request reviewed.'} ${mailStatus}`);
      await Promise.all([fetchStudents(), fetchRequests()]);
    } catch (err) {
      setReviewMessage('');
      setReviewError(err.response?.data?.message || `Failed to ${action} request`);
    }
  };

  const filtered = students.filter(
    (s) =>
      s.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
      s.studentId?.toLowerCase().includes(search.toLowerCase())
  );

  const fields = [
    ['name', 'Full Name', 'text'],
    ['email', 'Email', 'email'],
    ['password', 'Password', 'password'],
    ['studentId', 'Student ID', 'text'],
    ['class', 'Class', 'text'],
    ['stream', 'Stream', 'text'],
    ['parentName', 'Parent Name', 'text'],
    ['parentContact', 'Parent Contact', 'text'],
    ['address', 'Address', 'text'],
    ['enrollmentYear', 'Enrollment Year', 'number'],
  ];

  return (
    <AdminLayout>
      <div className="p-6 md:p-8">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h1 className="text-3xl font-black text-slate-900">Manage Students</h1>
          <button
            onClick={() => {
              setForm(EMPTY_FORM);
              setEditing(null);
              setShowForm(true);
            }}
            className="rounded-lg bg-cyan-700 px-5 py-2.5 font-semibold text-white transition hover:bg-cyan-800"
          >
            Add Student
          </button>
        </div>

        <input
          className="mb-4 w-full max-w-md rounded-lg border border-slate-300 bg-white px-3 py-2"
          placeholder="Search by name or ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
          <h2 className="text-xl font-bold text-slate-900">Public Account Requests</h2>
          <p className="mt-1 text-sm text-slate-600">Approve requests and reply to the phone number provided during registration.</p>
          {reviewMessage ? (
            <p className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              {reviewMessage}
            </p>
          ) : null}
          {reviewError ? (
            <p className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
              {reviewError}
            </p>
          ) : null}
          <div className="mt-4 space-y-4">
            {requests.filter((r) => r.status === 'pending').length === 0 ? (
              <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">No pending requests.</p>
            ) : (
              requests
                .filter((r) => r.status === 'pending')
                .map((r) => {
                  const review = reviewFormById[r._id] || EMPTY_REVIEW;
                  return (
                    <div key={r._id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <div className="grid grid-cols-1 gap-2 text-sm text-slate-700 md:grid-cols-2">
                        <p><strong>Name:</strong> {r.fullName}</p>
                        <p><strong>Email:</strong> {r.email}</p>
                        <p><strong>Parent Contact:</strong> {r.parentContact}</p>
                        <p><strong>Program:</strong> {r.program}</p>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4">
                        <input
                          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                          placeholder="Student ID"
                          value={review.studentId}
                          onChange={(e) => setReviewForm(r._id, { studentId: e.target.value })}
                        />
                        <input
                          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                          placeholder="Class"
                          value={review.class}
                          onChange={(e) => setReviewForm(r._id, { class: e.target.value })}
                        />
                        <input
                          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                          placeholder="Stream"
                          value={review.stream}
                          onChange={(e) => setReviewForm(r._id, { stream: e.target.value })}
                        />
                        <input
                          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                          type="number"
                          placeholder="Enrollment Year"
                          value={review.enrollmentYear}
                          onChange={(e) => setReviewForm(r._id, { enrollmentYear: e.target.value })}
                        />
                      </div>

                      <textarea
                        className="mt-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        rows={2}
                        placeholder="Reply message for student/parent"
                        value={review.adminReply}
                        onChange={(e) => setReviewForm(r._id, { adminReply: e.target.value })}
                      />

                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          onClick={() => handleReview(r._id, 'approve')}
                          className="rounded bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReview(r._id, 'reject')}
                          className="rounded bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Reject
                        </button>
                        <span className="rounded bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">
                          Reply target: {r.parentContact}
                        </span>
                      </div>
                    </div>
                  );
                })
            )}
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-slate-900 text-white">
              <tr>
                {['Student ID', 'Name', 'Class', 'Stream', 'Gender', 'Parent', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, i) => (
                <tr key={s._id} className={i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                  <td className="px-4 py-3 font-mono">{s.studentId}</td>
                  <td className="px-4 py-3">{s.user?.name}</td>
                  <td className="px-4 py-3">{s.class}</td>
                  <td className="px-4 py-3">{s.stream}</td>
                  <td className="px-4 py-3">{s.gender}</td>
                  <td className="px-4 py-3">{s.parentName}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-semibold ${
                        s.status === 'active'
                          ? 'bg-emerald-100 text-emerald-700'
                          : s.status === 'graduated'
                            ? 'bg-cyan-100 text-cyan-700'
                            : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      {s.status || 'inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(s)} className="rounded bg-amber-500 px-2 py-1 text-xs font-semibold text-white">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(s._id)} className="rounded bg-rose-600 px-2 py-1 text-xs font-semibold text-white">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
            <form
              onSubmit={handleSubmit}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            >
              <h2 className="mb-4 text-2xl font-bold text-slate-900">{editing ? 'Edit Student' : 'Add Student'}</h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {fields.map(([key, label, type]) => {
                  const required = key !== 'stream' && !(editing && key === 'password');
                  const fullWidth = key === 'address';
                  return (
                    <div key={key} className={fullWidth ? 'md:col-span-2' : ''}>
                      <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
                      <input
                        className="w-full rounded-lg border border-slate-300 px-3 py-2"
                        type={type}
                        value={form[key]}
                        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                        required={required}
                      />
                    </div>
                  );
                })}
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Gender</label>
                  <select
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    value={form.gender}
                    onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  >
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditing(null);
                  }}
                  className="rounded-lg border border-slate-300 px-4 py-2 font-semibold"
                >
                  Cancel
                </button>
                <button type="submit" className="rounded-lg bg-cyan-700 px-4 py-2 font-semibold text-white">
                  {editing ? 'Update' : 'Create'} Student
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
