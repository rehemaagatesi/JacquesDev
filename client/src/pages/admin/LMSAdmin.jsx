import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import AdminLayout from '../../components/AdminLayout';
import BASE_URL from '../../utils/api';

const EMPTY = { title: '', description: '', course: '', dueDate: '' };

export default function LMSAdmin() {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const headers = { Authorization: `Bearer ${user.token}` };
  const ASSIGNMENTS_API = `${BASE_URL}/lms/assignments`;
  const COURSES_API = `${BASE_URL}/courses`;

  const fetchData = async () => {
    const [a, c] = await Promise.all([
      axios.get(ASSIGNMENTS_API, { headers }),
      axios.get(COURSES_API, { headers }),
    ]);
    setAssignments(a.data);
    setCourses(c.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(ASSIGNMENTS_API, form, { headers });
    setForm(EMPTY);
    setShowModal(false);
    fetchData();
  };

  const gradeSubmission = async (assignmentId, studentId, grade, feedback) => {
    await axios.patch(`${ASSIGNMENTS_API}/${assignmentId}/grade/${studentId}`, { grade, feedback }, { headers });
    fetchData();
  };

  return (
    <AdminLayout>
      <div className="p-6 md:p-8">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h2 className="text-3xl font-black text-slate-900">LMS Assignments</h2>
          <button onClick={() => setShowModal(true)} className="rounded-lg bg-indigo-700 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-800">
            Create Assignment
          </button>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {assignments.map((a) => (
            <div
              key={a._id}
              className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-cyan-300 hover:shadow"
              onClick={() => setSelected(selected?._id === a._id ? null : a)}
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <h3 className="font-bold text-slate-800">{a.title}</h3>
                <span className="rounded-full bg-indigo-100 px-2 py-1 text-xs font-semibold text-indigo-700">{a.course?.code}</span>
              </div>
              <p className="mb-3 text-sm text-slate-600">{a.description}</p>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Due: {new Date(a.dueDate).toLocaleDateString()}</span>
                <span>{a.submissions?.length || 0} submissions</span>
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-xl font-bold text-slate-800">Submissions: {selected.title}</h3>
            {selected.submissions?.length === 0 ? (
              <p className="text-slate-500">No submissions yet.</p>
            ) : (
              selected.submissions.map((sub, i) => (
                <div key={i} className="mb-3 flex flex-col justify-between gap-3 rounded-lg border border-slate-200 p-4 md:flex-row md:items-center">
                  <div>
                    <p className="font-medium text-slate-800">{sub.student}</p>
                    <p className="text-sm text-slate-500">Submitted: {new Date(sub.submittedAt).toLocaleString()}</p>
                    {sub.grade && <p className="text-sm font-semibold text-emerald-700">Grade: {sub.grade}/100</p>}
                    {sub.feedback && <p className="text-sm text-cyan-700">Feedback: {sub.feedback}</p>}
                  </div>
                  <div className="flex gap-2">
                    <input id={`grade-${i}`} type="number" placeholder="Grade" className="w-24 rounded border border-slate-300 px-2 py-1 text-sm" />
                    <input id={`feedback-${i}`} placeholder="Feedback" className="rounded border border-slate-300 px-2 py-1 text-sm" />
                    <button
                      className="rounded bg-indigo-700 px-3 py-1 text-sm font-semibold text-white"
                      onClick={() =>
                        gradeSubmission(
                          selected._id,
                          sub.student,
                          document.getElementById(`grade-${i}`).value,
                          document.getElementById(`feedback-${i}`).value
                        )
                      }
                    >
                      Grade
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
              <h3 className="mb-5 text-2xl font-bold text-slate-900">Create Assignment</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  placeholder="Title"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
                <textarea
                  placeholder="Description"
                  className="h-24 w-full rounded-lg border border-slate-300 px-3 py-2"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
                <select
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  value={form.course}
                  onChange={(e) => setForm({ ...form, course: e.target.value })}
                  required
                >
                  <option value="">Select Course</option>
                  {courses.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name} ({c.code})
                    </option>
                  ))}
                </select>
                <input
                  type="date"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  value={form.dueDate}
                  onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                  required
                />
                <div className="flex gap-3">
                  <button type="submit" className="flex-1 rounded-lg bg-indigo-700 py-2 font-semibold text-white">
                    Create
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
