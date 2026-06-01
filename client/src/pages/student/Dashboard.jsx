import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaBookOpen,
  FaCalendarAlt,
  FaCheckCircle,
  FaClock,
  FaUserGraduate,
} from 'react-icons/fa';
import StudentLayout from '../../components/StudentLayout';

export default function StudentDashboard() {
  const stats = [
    { label: 'Enrolled Courses', value: '3', icon: <FaBookOpen /> },
    { label: 'Pending Tasks', value: '4', icon: <FaClock /> },
    { label: 'Submitted', value: '7', icon: <FaCheckCircle /> },
    { label: 'Attendance', value: '92%', icon: <FaUserGraduate /> },
  ];

  return (
    <StudentLayout>
      <section className="relative overflow-hidden bg-slate-900 px-6 pb-10 pt-10 text-white md:px-10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-52 w-52 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-200">Student Dashboard</p>
          <h1 className="text-4xl font-black">Welcome Back, Learner</h1>
          <p className="mt-3 max-w-2xl text-slate-300">Track your learning progress, complete assignments on time, and stay connected with your courses.</p>
          <Link to="/student/courses" className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-2.5 text-sm font-bold uppercase tracking-wide text-slate-900 transition hover:bg-amber-200">
            Open My Courses <FaArrowRight />
          </Link>
        </div>
      </section>

      <section className="px-6 py-8 md:px-10">
        <div className="mx-auto grid w-full max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-cyan-100 text-cyan-700">{item.icon}</div>
              <p className="text-2xl font-black text-slate-900">{item.value}</p>
              <p className="text-sm text-slate-600">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-10 md:px-10">
        <div className="mx-auto grid w-full max-w-6xl gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">Upcoming Activities</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Mathematics Quiz</p>
                <p className="mt-1 inline-flex items-center gap-2 text-slate-600"><FaCalendarAlt /> Due: Mar 06, 2026</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Physics Lab Report</p>
                <p className="mt-1 inline-flex items-center gap-2 text-slate-600"><FaCalendarAlt /> Due: Mar 04, 2026</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">Learning Tip</h2>
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
              Spend at least 30 minutes daily reviewing one lesson and one assignment checklist to maintain steady progress.
            </p>
            <Link to="/course/computer-studies" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 transition hover:text-cyan-800">
              Continue Last Course <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </StudentLayout>
  );
}
