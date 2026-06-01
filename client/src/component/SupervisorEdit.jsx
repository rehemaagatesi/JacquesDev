import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiUser, FiMail, FiPhone, FiFileText, FiMapPin, FiUsers, FiImage, FiCheck } from 'react-icons/fi';

const SupervisorEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    SupervisorId: '',
    SupervisorName: '',
    Email: '',
    Phone: '',
    supervisorTitle: '',
    Address: '',
    CandidateId: '',
  });
  const [supervisorImage, setSupervisorImage] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSupervisor();
    fetchCandidates();
  }, [id]);

  const fetchSupervisor = async () => {
    try {
      const res = await axios.get(`/api/supervisor/${id}`);
      setFormData({
        SupervisorId: res.data.SupervisorId,
        SupervisorName: res.data.SupervisorName,
        Email: res.data.Email,
        Phone: res.data.Phone,
        supervisorTitle: res.data.supervisorTitle,
        Address: res.data.Address,
        CandidateId: res.data.CandidateId?._id || '',
      });
    } catch (err) {
      console.error('Error fetching supervisor:', err);
      setError(err.response?.data?.message || 'Failed to fetch supervisor');
    } finally {
      setLoading(false);
    }
  };

  const fetchCandidates = async () => {
    try {
      const res = await axios.get('/api/candidateList');
      setCandidates(res.data || []);
    } catch (err) {
      console.error('Failed to fetch candidates:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB");
      setSupervisorImage(null);
      return;
    }
    
    setError("");
    setSupervisorImage(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      await axios.put(`/api/supervisor/${id}`, formData);
      navigate(`/supervisors/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update supervisor');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-10 flex items-center justify-center">
        <div className="text-xl font-semibold text-slate-900">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 px-4 py-12">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <button
          onClick={() => navigate(`/supervisors/${id}`)}
          className="mb-8 flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium transition"
        >
          <FiArrowLeft size={20} /> Back to Details
        </button>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <FiUser className="text-blue-600" size={28} />
            </div>
            <h1 className="text-4xl font-bold text-slate-900">Edit Supervisor</h1>
          </div>
          <p className="text-slate-600">Update supervisor information and manage their profile.</p>
        </div>

        {/* Main Form Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg backdrop-blur">
          {/* Messages */}
          {error && (
            <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4 flex items-start gap-3">
              <div className="text-red-600 mt-0.5">⚠</div>
              <div>
                <h3 className="text-sm font-semibold text-red-900">Error</h3>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          )}
          {success && (
            <div className="mb-6 rounded-lg bg-green-50 border border-green-200 p-4 flex items-start gap-3">
              <FiCheck className="text-green-600 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-green-900">Success</h3>
                <p className="text-sm text-green-700">{success}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information Section */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FiUser className="text-blue-600" size={20} />
                <h2 className="text-lg font-semibold text-slate-900">Personal Information</h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Supervisor ID
                  </label>
                  <input
                    type="text"
                    name="SupervisorId"
                    value={formData.SupervisorId}
                    onChange={handleChange}
                    disabled
                    className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-700 bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Supervisor Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="SupervisorName"
                    value={formData.SupervisorName}
                    onChange={handleChange}
                    required
                    placeholder="Enter supervisor name"
                    className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-50 focus:outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-2">
                    <FiMail size={16} /> Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="Email"
                    value={formData.Email}
                    onChange={handleChange}
                    required
                    placeholder="supervisor@email.com"
                    className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-50 focus:outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-2">
                    <FiPhone size={16} /> Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="Phone"
                    value={formData.Phone}
                    onChange={handleChange}
                    required
                    placeholder="+1 (555) 000-0000"
                    className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-50 focus:outline-none transition"
                  />
                </div>
              </div>
            </div>

            {/* Professional Information Section */}
            <div className="pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2 mb-4">
                <FiFileText className="text-blue-600" size={20} />
                <h2 className="text-lg font-semibold text-slate-900">Professional Information</h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="supervisorTitle"
                    value={formData.supervisorTitle}
                    onChange={handleChange}
                    required
                    placeholder="e.g., Senior Manager"
                    className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-50 focus:outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-2">
                    <FiUsers size={16} /> Assigned Candidate <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="CandidateId"
                    value={formData.CandidateId}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 focus:border-blue-400 focus:ring-2 focus:ring-blue-50 focus:outline-none transition"
                  >
                    <option value="">Select a candidate</option>
                    {candidates.map((cand) => (
                      <option key={cand._id} value={cand._id}>
                        {cand.CandidateName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Address Section */}
            <div className="pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2 mb-4">
                <FiMapPin className="text-blue-600" size={20} />
                <h2 className="text-lg font-semibold text-slate-900">Address</h2>
              </div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Address <span className="text-red-500">*</span>
              </label>
              <textarea
                name="Address"
                value={formData.Address}
                onChange={handleChange}
                required
                placeholder="Enter complete address"
                rows="3"
                className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-50 focus:outline-none transition"
              />
            </div>

            {/* Image Upload Section */}
            <div className="pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2 mb-4">
                <FiImage className="text-blue-600" size={20} />
                <h2 className="text-lg font-semibold text-slate-900">Profile Photo</h2>
              </div>
              <div className="rounded-lg border-2 border-dashed border-slate-300 p-6 text-center hover:border-blue-400 transition">
                <input
                  type="file"
                  name="SupervisorImage"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-input"
                />
                <label htmlFor="file-input" className="cursor-pointer">
                  {supervisorImage ? (
                    <div className="flex flex-col items-center gap-2">
                      <FiCheck className="text-green-600" size={32} />
                      <p className="text-sm font-medium text-green-600">{supervisorImage.name}</p>
                      <p className="text-xs text-slate-500">Click to change</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <FiImage className="text-slate-400" size={32} />
                      <p className="text-sm font-medium text-slate-700">Click to upload or drag and drop</p>
                      <p className="text-xs text-slate-500">JPG, PNG, GIF, WebP (max 5MB)</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-6 border-t border-slate-200">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-blue-800 disabled:cursor-not-allowed disabled:opacity-60 transition"
              >
                {saving ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </span>
                ) : (
                  'Save Changes'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SupervisorEdit;
