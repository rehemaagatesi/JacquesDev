import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import AdminLayout from '../../components/AdminLayout';
import BASE_URL from '../../utils/api';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const EMPTY_COURSE = { name: '', code: '', description: '', class: '', schedule: [] };
const EMPTY_SLOT = { day: 'Monday', startTime: '', endTime: '', room: '' };

export default function ManageCourses() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(EMPTY_COURSE);
  const [slot, setSlot] = useState(EMPTY_SLOT);
  const [editing, setEditing] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const headers = { Authorization: `Bearer ${user.token}` };
  const API = `${BASE_URL}/courses`;

  const fetchCourses = async () => {
    const { data } = await axios.get(API, { headers });
    setCourses(data);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const addSlot = () => {
    setForm({ ...form, schedule: [...form.schedule, slot] });
    setSlot(EMPTY_SLOT);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await axios.put(`${API}/${editing}`, form, { headers });
    } else {
      await axios.post(API, form, { headers });
    }
    setForm(EMPTY_COURSE);
    setEditing(null);
    setShowModal(false);
    fetchCourses();
  };

  const timetable = {};
  DAYS.forEach((d) => {
    timetable[d] = [];
  });

  courses.forEach((course) => {
    course.schedule?.forEach((slotItem) => {
      if (timetable[slotItem.day]) {
        timetable[slotItem.day].push({ ...slotItem, courseName: course.name, code: course.code });
      }
    });
  });

  return (
    <AdminLayout>
      <div className="p-6 md:p-8">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h2 className="text-3xl font-black text-slate-900">Courses and Timetable</h2>
          <button
            onClick={() => {
              setForm(EMPTY_COURSE);
              setEditing(null);
              setShowModal(true);
            }}
            className="rounded-lg bg-amber-600 px-5 py-2.5 font-semibold text-white transition hover:bg-amber-700"
          >
            Add Course
          </button>
        </div>

        <div className="mb-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-slate-800">Weekly Timetable</h3>
          <table className="w-full text-sm">
            <thead>
              <tr>
                {DAYS.map((d) => (
                  <th key={d} className="bg-slate-900 px-3 py-2 text-left font-semibold text-white">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                {DAYS.map((d) => (
                  <td key={d} className="min-w-36 border border-slate-200 px-3 py-2 align-top">
                    {timetable[d].map((s, i) => (
                      <div key={i} className="mb-1 rounded bg-cyan-50 p-2 text-xs">
                        <p className="font-bold text-slate-800">{s.courseName}</p>
                        <p>{s.startTime} - {s.endTime}</p>
                        <p className="text-slate-500">Room: {s.room}</p>
                      </div>
                    ))}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-slate-900 text-white">
              <tr>
                {['Code', 'Name', 'Class', 'Description', 'Schedules', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {courses.map((c, i) => (
                <tr key={c._id} className={i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                  <td className="px-4 py-3 font-mono">{c.code}</td>
                  <td className="px-4 py-3 font-medium">{c.name}</td>
                  <td className="px-4 py-3">{c.class}</td>
                  <td className="px-4 py-3 text-slate-600">{c.description}</td>
                  <td className="px-4 py-3">{c.schedule?.length || 0} slots</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setForm(c);
                          setEditing(c._id);
                          setShowModal(true);
                        }}
                        className="rounded bg-amber-500 px-3 py-1 text-xs font-semibold text-white"
                      >
                        Edit
                      </button>
                      <button
                        onClick={async () => {
                          await axios.delete(`${API}/${c._id}`, { headers });
                          fetchCourses();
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
            <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
              <h3 className="mb-5 text-2xl font-bold text-slate-900">{editing ? 'Edit Course' : 'Add Course'}</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {[
                    ['name', 'Course Name'],
                    ['code', 'Course Code'],
                    ['class', 'Class'],
                    ['description', 'Description'],
                  ].map(([f, label]) => (
                    <div key={f} className={f === 'description' ? 'md:col-span-2' : ''}>
                      <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
                      <input
                        className="w-full rounded-lg border border-slate-300 px-3 py-2"
                        value={form[f] || ''}
                        onChange={(e) => setForm({ ...form, [f]: e.target.value })}
                        required
                      />
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="mb-3 font-semibold text-slate-800">Add Schedule Slot</p>
                  <div className="grid grid-cols-1 gap-2 md:grid-cols-4">
                    <select
                      className="rounded border border-slate-300 px-2 py-1"
                      value={slot.day}
                      onChange={(e) => setSlot({ ...slot, day: e.target.value })}
                    >
                      {DAYS.map((d) => (
                        <option key={d}>{d}</option>
                      ))}
                    </select>
                    <input
                      placeholder="Start 08:00"
                      className="rounded border border-slate-300 px-2 py-1"
                      value={slot.startTime}
                      onChange={(e) => setSlot({ ...slot, startTime: e.target.value })}
                    />
                    <input
                      placeholder="End 09:00"
                      className="rounded border border-slate-300 px-2 py-1"
                      value={slot.endTime}
                      onChange={(e) => setSlot({ ...slot, endTime: e.target.value })}
                    />
                    <input
                      placeholder="Room"
                      className="rounded border border-slate-300 px-2 py-1"
                      value={slot.room}
                      onChange={(e) => setSlot({ ...slot, room: e.target.value })}
                    />
                  </div>
                  <button type="button" onClick={addSlot} className="mt-3 rounded bg-cyan-700 px-4 py-1 text-sm font-semibold text-white">
                    Add Slot
                  </button>

                  <div className="mt-3 space-y-1">
                    {(form.schedule || []).map((s, i) => (
                      <div key={i} className="flex items-center justify-between rounded bg-white px-3 py-1 text-sm">
                        <span>{s.day} | {s.startTime}-{s.endTime} | Room {s.room}</span>
                        <button
                          type="button"
                          onClick={() => setForm({ ...form, schedule: form.schedule.filter((_, j) => j !== i) })}
                          className="text-rose-600"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button type="submit" className="flex-1 rounded-lg bg-amber-600 py-2 font-semibold text-white">
                    {editing ? 'Update' : 'Create'} Course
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
