import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PublicHeader() {
  const { user } = useAuth();

  const portalPath =
    user?.role === 'admin'
      ? '/admin'
      : user?.role === 'student'
        ? '/student'
        : user?.role === 'parent'
          ? '/parent'
          : user?.role === 'stakeholder'
            ? '/stakeholder'
            : '/login';

  const portalLabel = user ? `${user.role[0].toUpperCase()}${user.role.slice(1)} Portal` : 'Portal Login';
  const showRoleLogins = !user;

  return (
    <nav className="sticky top-0 z-50 border-b border-amber-200/40 bg-slate-950/90 px-6 py-4 text-white backdrop-blur md:px-10">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo2.png" alt="GS Kiyanzi TSS logo" className="h-10 w-10 rounded-full border border-amber-300/40 object-cover" />
          <div>
            <h1 className="text-lg font-black tracking-wide text-amber-300">GS KIYANZI TSS</h1>
            <p className="text-xs text-slate-300">Technical Secondary School</p>
          </div>
        </div>

        <div className="hidden items-center gap-6 text-sm md:flex">
          <Link to="/" className="transition hover:text-amber-300">Home</Link>
          <Link to="/about" className="transition hover:text-amber-300">About</Link>
          <Link to="/admissions" className="transition hover:text-amber-300">Admissions</Link>
          {showRoleLogins ? (
            <>
              <Link to="/login?role=student" className="rounded-full border border-amber-300 px-4 py-1.5 font-semibold text-amber-200 transition hover:bg-amber-300 hover:text-slate-900">
                Student Login
              </Link>
              <Link to="/login?role=admin" className="rounded-full bg-amber-300 px-4 py-1.5 font-semibold text-slate-900 transition hover:bg-amber-200">
                Admin Login
              </Link>
            </>
          ) : (
            <Link to={portalPath} className="rounded-full bg-amber-300 px-4 py-1.5 font-semibold text-slate-900 transition hover:bg-amber-200">
              {portalLabel}
            </Link>
          )}
        </div>
      </div>

      <div className="mx-auto mt-3 flex w-full max-w-6xl items-center gap-2 text-xs md:hidden">
        <Link to="/" className="transition hover:text-amber-300">Home</Link>
        <Link to="/about" className="transition hover:text-amber-300">About</Link>
        <Link to="/admissions" className="transition hover:text-amber-300">Admissions</Link>
        {showRoleLogins ? (
          <>
            <Link to="/login?role=student" className="ml-auto rounded-full border border-amber-300 px-3 py-1 font-semibold text-amber-200">
              Student
            </Link>
            <Link to="/login?role=admin" className="rounded-full bg-amber-300 px-3 py-1 font-semibold text-slate-900">
              Admin
            </Link>
          </>
        ) : (
          <Link to={portalPath} className="ml-auto rounded-full bg-amber-300 px-3 py-1 font-semibold text-slate-900">
            Portal
          </Link>
        )}
      </div>
    </nav>
  );
}
