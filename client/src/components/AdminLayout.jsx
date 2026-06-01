import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FaTachometerAlt,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBookOpen,
  FaMoneyBillWave,
  FaClipboardList,
} from 'react-icons/fa';
import { FiArrowLeft, FiLogOut, FiMenu, FiX } from 'react-icons/fi';

const navLinks = [
  { path: '/admin', label: 'Dashboard', icon: <FaTachometerAlt /> },
  { path: '/admin/students', label: 'Students', icon: <FaUserGraduate /> },
  { path: '/admin/staff', label: 'Staff', icon: <FaChalkboardTeacher /> },
  { path: '/admin/courses', label: 'Courses', icon: <FaBookOpen /> },
  { path: '/admin/fees', label: 'Fees', icon: <FaMoneyBillWave /> },
  { path: '/admin/lms', label: 'LMS', icon: <FaClipboardList /> },
];

export default function AdminLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 md:flex">
      <button
        type="button"
        onClick={() => setIsSidebarVisible((prev) => !prev)}
        className="fixed left-4 top-4 z-50 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-800"
      >
        {isSidebarVisible ? <FiX /> : <FiMenu />}
        <span>{isSidebarVisible ? 'Hide menu' : 'Show menu'}</span>
      </button>

      {isSidebarVisible && (
        <aside className="w-full bg-slate-950 pt-16 text-white md:min-h-screen md:w-72 md:pt-20">
        <div className="border-b border-white/10 px-6 py-6">
          <div className="flex items-center gap-3">
            <img src="/logo2.png" alt="GS Kiyanzi TSS logo" className="h-11 w-11 rounded-full border border-amber-300/40 object-cover" />
            <div>
              <h1 className="text-xl font-black tracking-wide text-amber-300">GS KIYANZI TSS</h1>
              <p className="text-xs text-slate-300">Admin Portal</p>
            </div>
          </div>
        </div>

        <nav className="grid gap-1 p-4">
          {navLinks.map(({ path, label, icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                pathname === path ? 'bg-cyan-700 text-white' : 'text-slate-200 hover:bg-white/10'
              }`}
            >
              <span className="text-base">{icon}</span>
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4 md:mt-auto">
          <p className="mb-3 text-sm text-slate-300">{user?.name}</p>
          <Link
            to="/"
            className="mb-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
          >
            <FiArrowLeft />
            Back to Home
          </Link>
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            <FiLogOut />
            Logout
          </button>
        </div>
      </aside>
      )}

      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
