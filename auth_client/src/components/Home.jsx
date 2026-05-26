import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FaUser, FaCog, FaSignOutAlt, FaTools, FaChartBar, FaBolt, FaLock, FaShieldAlt } from 'react-icons/fa'

const Home = () => {
  const { logout, isAuthenticated, user } = useAuth()
  const [showDropdown, setShowDropdown] = useState(false)

  const handleLogout = () => {
    logout()
    setShowDropdown(false)
  }

  const getInitials = (username) => {
    return username?.charAt(0).toUpperCase() || 'U'
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* 1. NAVIGATION BAR */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo */}
            <div className="flex items-center gap-2">
              <FaTools className="text-2xl text-indigo-600" />
              <div className="text-xl font-extrabold text-gray-900 tracking-tight">
                Executive Insights
              </div>
            </div>
            
            {/* Nav Actions */}
            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <div className="relative">
                  {/* Profile Image Button */}
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="w-10 h-10 rounded-full bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition-all flex items-center justify-center shadow-md overflow-hidden"
                    title={user?.UserName || 'Profile'}
                  >
                    {user?.ProfileImage ? (
                      <img
                        src={user.ProfileImage}
                        alt={user.UserName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      getInitials(user?.UserName)
                    )}
                  </button>

                  {/* Dropdown Menu */}
                  {showDropdown && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-10">
                      {/* User Info */}
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-900">{user?.UserName || 'User'}</p>
                        <p className="text-xs text-gray-500">{user?.Email || 'user@example.com'}</p>
                      </div>

                      {/* Menu Items */}
                      <div className="py-2">
                        <Link
                          to="/profile"
                          onClick={() => setShowDropdown(false)}
                          className="w-full block text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
                        >
                          <FaUser className="text-indigo-600" />
                          Profile
                        </Link>
                        <Link
                          to="/settings"
                          onClick={() => setShowDropdown(false)}
                          className="w-full block text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
                        >
                          <FaCog className="text-indigo-600" />
                          Settings
                        </Link>
                        <hr className="my-2" />
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                        >
                          <FaSignOutAlt className="text-red-600" />
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    to="/login"
                    className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm transition"
                  >
                    Sign up
                  </Link>
                </div>
              )}
            </div>

          </div>
        </div>
      </nav>

      {/* MAIN CONTENT AREA */}
      <main className="flex-grow">
        
        {/* 2. HERO SECTION (Shown only to logged-out users) */}
        {!isAuthenticated && (
          <section className="py-20 md:py-32 bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>
            
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
              
              {/* Badge Announcement */}
              <div className="mb-8 flex justify-center">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-semibold tracking-wide border border-indigo-500/30">
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
                  ✨ Record breaking 10,000+ users in first month! ✨
                </span>
              </div>
              
              {/* Main Headline */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6">
                Clarity for every <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">decision</span>
              </h1>
              
              {/* Subtext */}
              <p className="text-lg md:text-xl text-indigo-100 mb-12 max-w-2xl mx-auto leading-relaxed">
                A powerful dashboard platform for business insights. Track performance, monitor risks, and share executive briefings with your team in seconds.
              </p>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                <Link
                  to="/register"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                >
                  <FaTools className="text-lg" />
                  Get Started Now
                </Link>
                <Link
                  to="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/20 transition-all backdrop-blur-sm"
                >
                  Sign In
                </Link>
              </div>

              {/* Trust badges */}
              <div className="grid sm:grid-cols-3 gap-6 mt-20 pt-12 border-t border-white/10">
                <div className="flex flex-col items-center">
                  <div className="text-4xl text-indigo-400 mb-2">
                    <FaChartBar />
                  </div>
                  <p className="text-white font-semibold">Real-time Analytics</p>
                  <p className="text-indigo-200 text-sm mt-1">Track KPIs instantly</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-4xl text-purple-400 mb-2">
                    <FaShieldAlt />
                  </div>
                  <p className="text-white font-semibold">Enterprise Security</p>
                  <p className="text-indigo-200 text-sm mt-1">Your data is protected</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-4xl text-pink-400 mb-2">
                    <FaBolt />
                  </div>
                  <p className="text-white font-semibold">Lightning Fast</p>
                  <p className="text-indigo-200 text-sm mt-1">Instant insights</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 3. FEATURES SECTION (Visible to everyone or dashboard placeholder) */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {isAuthenticated && (
              <div className="mb-10 text-center md:text-left">
                <h2 className="text-2xl font-bold text-gray-900">Your Dashboard Overview</h2>
                <p className="text-gray-500 text-sm mt-1">Welcome back! Here is your latest business overview data.</p>
              </div>
            )}

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-white p-8 rounded-2xl border border-gray-200/60 shadow-sm hover:shadow-md transition duration-200">
                <div className="text-4xl bg-indigo-50 w-12 h-12 flex items-center justify-center rounded-xl mb-5 text-indigo-600">
                  <FaChartBar />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Live KPIs</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Revenue, growth, retention and runway — refreshed automatically.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white p-8 rounded-2xl border border-gray-200/60 shadow-sm hover:shadow-md transition duration-200">
                <div className="text-4xl bg-amber-50 w-12 h-12 flex items-center justify-center rounded-xl mb-5 text-amber-600">
                  <FaBolt />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Executive summary</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  A concise, board-ready snapshot of how the business is performing.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white p-8 rounded-2xl border border-gray-200/60 shadow-sm hover:shadow-md transition duration-200">
                <div className="text-4xl bg-green-50 w-12 h-12 flex items-center justify-center rounded-xl mb-5 text-green-600">
                  <FaLock />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Secure by default</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Email and password authentication with encrypted sessions.
                </p>
              </div>
            </div>

          </div>
        </section>
      </main>
    </div>
  )
}

export default Home

