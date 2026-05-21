import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AdminLayout from '../../components/AdminLayout';
import { FaUserGraduate, FaChalkboardTeacher, FaBookOpen, FaMoneyBillWave, FaArrowRight } from 'react-icons/fa';
import BASE_URL from '../../utils/api';

const stats = [
  { label: 'Total Students', value: '320', icon: <FaUserGraduate />, tone: 'bg-cyan-50 text-cyan-800 border-cyan-200' },
  { label: 'Total Staff', value: '24', icon: <FaChalkboardTeacher />, tone: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  { label: 'Courses', value: '18', icon: <FaBookOpen />, tone: 'bg-amber-50 text-amber-800 border-amber-200' },
  { label: 'Fees Collected', value: 'UGX 4.2M', icon: <FaMoneyBillWave />, tone: 'bg-indigo-50 text-indigo-800 border-indigo-200' },
];

const quickLinks = [
  { to: '/admin/students', label: 'Manage Students' },
  { to: '/admin/staff', label: 'Manage Staff' },
  { to: '/admin/courses', label: 'Courses and Timetable' },
  { to: '/admin/fees', label: 'Fee Management' },
  { to: '/admin/lms', label: 'LMS' },
];

export default function AdminDashboard() {
  const { user } = useAuth();
  const [pendingRequests, setPendingRequests] = useState(0);

  useEffect(() => {
    const fetchPendingRequests = async () => {
      try {
        const headers = { Authorization: `Bearer ${user?.token}` };
        const { data } = await axios.get(`${BASE_URL}/students/requests`, { headers });
        const pending = data.filter((item) => item.status === 'pending').length;
        setPendingRequests(pending);
      } catch (_) {
        setPendingRequests(0);
      }
    };

    if (user?.token) fetchPendingRequests();
  }, [user?.token]);

  return (
    <AdminLayout>
      <div className="p-6 md:p-8">
        <h2 className="text-3xl font-black text-slate-900">Welcome back, {user?.name}</h2>
        <p className="mt-2 text-slate-600">Overview of school activity and quick access to admin tools.</p>

        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">Admissions Registration</p>
          <p className="mt-1 text-2xl font-black text-amber-900">{pendingRequests} Pending Student Requests</p>
          <p className="mt-1 text-sm text-amber-800">Students who registered from Admissions are waiting for admin confirmation.</p>
          <Link to="/admin/students" className="mt-3 inline-flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700">
            Review Pending Students <FaArrowRight />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className={`rounded-2xl border p-5 ${stat.tone}`}>
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/70 text-lg">
                {stat.icon}
              </div>
              <p className="text-2xl font-black">{stat.value}</p>
              <p className="text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h3 className="text-lg font-bold text-slate-800">Quick Actions</h3>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {quickLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 font-medium text-slate-700 shadow-sm transition hover:border-cyan-300 hover:shadow"
              >
                <span>{link.label}</span>
                <FaArrowRight className="text-slate-400 transition group-hover:text-cyan-700" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
