import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import { FaUser, FaArrowLeft, FaEdit, FaCheck, FaTools } from 'react-icons/fa'

const Profile = () => {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    UserName: user?.UserName || '',
    Email: user?.Email || '',
    Bio: user?.Bio || '',
    PhoneNumber: user?.PhoneNumber || '',
  })

  const getInitials = (username) => {
    return username?.charAt(0).toUpperCase() || 'U'
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    // TODO: Add API call to update profile
    console.log('Profile updated:', profileData)
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <FaTools className="text-2xl text-indigo-600" />
              <div className="text-xl font-extrabold text-gray-900 tracking-tight">
                Executive Insights
              </div>
            </Link>
            <Link to="/" className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center gap-2">
              <FaArrowLeft /> Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Profile Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          
          {/* Header with Profile Image */}
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 px-6 py-12 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-24 h-24 rounded-full bg-white text-indigo-600 font-bold text-4xl flex items-center justify-center shadow-lg border-4 border-indigo-300 overflow-hidden">
                {user?.ProfileImage ? (
                  <img
                    src={user.ProfileImage}
                    alt={user.UserName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  getInitials(user?.UserName)
                )}
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white">{user?.UserName}</h1>
            <p className="text-indigo-100 mt-2">{user?.Email}</p>
          </div>

          {/* Profile Information */}
          <div className="px-6 py-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Profile Information</h2>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold flex items-center gap-2"
              >
                <FaEdit /> {isEditing ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>

            {isEditing ? (
              <form onSubmit={handleSaveProfile} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    name="UserName"
                    value={profileData.UserName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="Email"
                    value={profileData.Email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="PhoneNumber"
                    value={profileData.PhoneNumber}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Bio
                  </label>
                  <textarea
                    name="Bio"
                    value={profileData.Bio}
                    onChange={handleInputChange}
                    placeholder="Tell us about yourself..."
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"
                  ></textarea>
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold flex items-center justify-center gap-2"
                  >
                    <FaCheck /> Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold text-gray-600">Username</p>
                  <p className="text-lg text-gray-900 mt-1">{profileData.UserName}</p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-600">Email</p>
                  <p className="text-lg text-gray-900 mt-1">{profileData.Email}</p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-600">Phone Number</p>
                  <p className="text-lg text-gray-900 mt-1">{profileData.PhoneNumber || 'Not provided'}</p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-600">Bio</p>
                  <p className="text-lg text-gray-900 mt-1">{profileData.Bio || 'Not provided'}</p>
                </div>

                <div className="pt-4">
                  <p className="text-sm font-semibold text-gray-600">Member Since</p>
                  <p className="text-lg text-gray-900 mt-1">
                    {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
