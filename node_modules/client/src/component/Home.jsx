import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AutContext';
import { 
  Home, Users, UserCheck, BarChart3, Shield, 
  LogOut, Menu, X, ChevronLeft, ChevronRight, 
  UserPlus, List, Plus, Activity, Zap, Settings,
  ArrowRight, AlertCircle
} from 'lucide-react';
import rdlLogo from '../assets/rdl-logo.svg';
import Logout from '../delete/Logout';

// --- Navigation Configuration ---
const navLinks = [
  { title: 'Dashboard', to: '/', icon: Home },
  { title: 'Candidates', to: '/candlist', icon: Users },
  { title: 'Supervisors', to: '/supervisors', icon: UserCheck },
  { title: 'Grades', to: '/grades', icon: BarChart3 },
  { title: 'Final Report', to: '/overview', icon: Activity },
  { title: 'Admin Panel', to: '/admin-register', icon: Shield },
];

// --- Quick Links Configuration ---
const quickLinks = [
  { title: 'Register Candidate', to: '/newcand/to/list', accent: 'from-cyan-500 to-sky-500', icon: UserPlus, description: 'Add a new candidate' },
  { title: 'Candidate List', to: '/candlist', accent: 'from-emerald-500 to-teal-500', icon: List, description: 'View all candidates' },
  { title: 'Register Supervisor', to: '/supervisors/new', accent: 'from-indigo-500 to-purple-500', icon: UserPlus, description: 'Add a new supervisor' },
  { title: 'Supervisors List', to: '/supervisors', accent: 'from-indigo-500 to-blue-500', icon: List, description: 'View all supervisors' },
  { title: 'Grades List', to: '/grades', accent: 'from-amber-500 to-orange-500', icon: BarChart3, description: 'View exam grades' },
  { title: 'Add Grade', to: '/grades/new', accent: 'from-violet-500 to-fuchsia-500', icon: Plus, description: 'Record new grade' },
  { title: 'Final Overview', to: '/overview', accent: 'from-rose-500 to-pink-500', icon: Activity, description: 'View final report' },
  { title: 'Admin Settings', to: '/admin-register', accent: 'from-slate-600 to-slate-800', icon: Settings, description: 'Manage admins' },
];

const AdminHome = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const handleLogoutConfirm = () => {
    logout();
    navigate('/admin-login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white flex">
      
      {/* --- Mobile Overlay --- */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* --- Sidebar (Aside) --- */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-slate-900/95 backdrop-blur-xl border-r border-white/10 transition-all duration-300 ease-in-out 
        ${isCollapsed ? 'w-20' : 'w-64'} 
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          
          {/* Sidebar Header */}
          <div className={`flex items-center h-16 border-b border-white/10 ${isCollapsed ? 'justify-center px-2' : 'justify-between px-4'}`}>
            {!isCollapsed && (
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex-shrink-0">
                  <img src={rdlLogo} alt="RDL Logo" className="h-6 w-6" />
                </div>
                <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent whitespace-nowrap">RDL Admin</span>
              </div>
            )}
            {isCollapsed && (
              <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
                <img src={rdlLogo} alt="RDL Logo" className="h-6 w-6" />
              </div>
            )}
            
            {/* Mobile Close Button */}
            <button 
              onClick={() => setIsSidebarOpen(false)} 
              className="lg:hidden text-slate-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Sidebar Navigation */}
          <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto scrollbar-hide">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-200 group hover:bg-white/5 relative ${isCollapsed ? 'justify-center' : ''}`}
                title={isCollapsed ? link.title : ''}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/10 group-hover:to-blue-500/10 rounded-xl transition-all"></div>
                <link.icon className={`flex-shrink-0 transition-colors relative z-10 ${isCollapsed ? 'text-cyan-400 group-hover:text-cyan-300' : 'text-slate-400 group-hover:text-cyan-400'}`} size={20} />
                {!isCollapsed && (
                  <span className="font-medium text-slate-300 group-hover:text-white whitespace-nowrap relative z-10 transition-colors">{link.title}</span>
                )}
              </Link>
            ))}
          </nav>

          {/* Sidebar Footer / Collapse Controls */}
          <div className="p-3 border-t border-white/10 space-y-2 bg-gradient-to-t from-slate-900/50 to-transparent">
            <button
              onClick={() => setLogoutOpen(true)}
              className={`w-full flex items-center gap-4 px-3 py-3 text-rose-300 rounded-xl transition-all hover:bg-rose-500/10 hover:text-rose-200 group ${isCollapsed ? 'justify-center' : ''}`}
            >
              <LogOut className="group-hover:scale-110 transition-transform" size={20} />
              {!isCollapsed && <span className="font-medium">Logout</span>}
            </button>

            {/* Desktop Collapse Toggle */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className={`hidden lg:flex w-full items-center gap-4 px-3 py-3 text-slate-400 rounded-xl transition-all hover:bg-white/5 hover:text-white group ${isCollapsed ? 'justify-center' : ''}`}
            >
              {isCollapsed ? <ChevronRight className="group-hover:scale-110 transition-transform" size={20} /> : <ChevronLeft className="group-hover:scale-110 transition-transform" size={20} />}
              {!isCollapsed && <span className="font-medium text-sm">Collapse</span>}
            </button>
          </div>
        </div>
      </aside>

      {logoutOpen && (
        <Logout
          onConfirm={async () => {
            handleLogoutConfirm();
          }}
          onCancel={() => setLogoutOpen(false)}
        />
      )}

      {/* --- Main Content Area --- */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${isCollapsed ? 'lg:ml-20' : 'lg:ml-64'}`}>

        {/* --- Top Navigation Bar --- */}
        <header className="sticky top-0 z-30 bg-slate-900/50 backdrop-blur-xl border-b border-white/10">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 -ml-2 text-slate-400 rounded-lg lg:hidden hover:text-white hover:bg-white/10 transition-all"
              >
                <Menu size={24} />
              </button>
              <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">Dashboard</h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 text-xs text-cyan-300 bg-cyan-500/10 px-4 py-2 rounded-full border border-cyan-500/30 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                <span className="font-semibold">System Online</span>
              </div>
            </div>
          </div>
        </header>

        {/* --- Page Content --- */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {/* Welcome Section */}
          <div className="mb-10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">Modern Driving License System</h2>
                <p className="text-slate-400 text-lg">Manage candidates, supervisors, grades, and generate comprehensive reports from one unified dashboard.</p>
              </div>
              <div className="p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl border border-cyan-500/30 hidden md:block">
                <Zap className="w-8 h-8 text-cyan-400" />
              </div>
            </div>
          </div>

          {/* Quick Links Grid */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Quick Actions</h3>
              <div className="text-sm text-slate-400">8 modules available</div>
            </div>
            
            <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {quickLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-sm p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-2xl hover:shadow-cyan-500/10"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${item.accent} text-white shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                        <item.icon className="h-5 w-5" />
                      </div>
                      <ArrowRight className="text-slate-600 group-hover:text-cyan-400 transition-all transform group-hover:translate-x-1 group-hover:-translate-y-1" size={18} />
                    </div>
                    
                    <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">{item.description}</p>
                  </div>
                  
                  {/* Decorative Gradient Line */}
                  <div className={`absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r ${item.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                </Link>
              ))}
            </section>
          </div>
        </main>

        {/* --- Modern Footer --- */}
        <footer className="border-t border-white/10 bg-slate-900/50 backdrop-blur-xl mt-auto">
          <div className="px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              
              {/* Brand & Description */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
                    <img src={rdlLogo} alt="RDL Logo" className="h-5 w-5" />
                  </div>
                  <span className="text-white font-bold text-lg">RDL System</span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  A modern, efficient platform for managing driving license examinations, candidate records, supervisor assignments, and comprehensive reporting.
                </p>
                <p className="text-xs text-slate-500">
                  Built with ❤️ by <span className="font-semibold text-cyan-400">Jacques Dev</span>
                </p>
              </div>

              {/* Quick Navigation */}
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Navigation</h3>
                <ul className="space-y-3">
                  {navLinks.slice(0, 4).map(link => (
                    <li key={link.to}>
                      <Link 
                        to={link.to} 
                        className="text-slate-400 hover:text-cyan-300 transition-colors duration-200 text-sm flex items-center gap-2 group"
                      >
                        <link.icon className="group-hover:translate-x-1 transition-transform" size={14} />
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Developer Info */}
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Support</h3>
                <div className="space-y-3 text-sm text-slate-400">
                  <p className="font-semibold text-white">Jacques Dev</p>
                  <p>Full Stack Developer</p>
                  <p className="text-xs">Providing enterprise-grade solutions</p>
                  <Link to="/admin/register" className="inline-block mt-3 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/50 rounded-lg hover:from-cyan-500/30 hover:to-blue-500/30 transition-all text-cyan-300 font-semibold text-sm">
                    Admin Portal
                  </Link>
                </div>
              </div>

            </div>

            <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
              <span>© 2026 RDL Management System. All rights reserved.</span>
              <div className="flex gap-6">
                <Link to="/privacy" className="hover:text-cyan-400 transition-colors duration-200">Privacy Policy</Link>
                <Link to="/terms" className="hover:text-cyan-400 transition-colors duration-200">Terms of Service</Link>
                <Link to="/contact" className="hover:text-cyan-400 transition-colors duration-200">Contact</Link>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default AdminHome;
