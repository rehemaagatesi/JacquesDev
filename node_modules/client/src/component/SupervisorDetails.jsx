import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Edit2, User, Mail, Phone, Briefcase, MapPin, Users, Calendar, Loader } from 'lucide-react';

const SupervisorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [supervisor, setSupervisor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSupervisor();
  }, [id]);

  const fetchSupervisor = async () => {
    try {
      const res = await axios.get(`/api/supervisor/${id}`);
      setSupervisor(res.data);
    } catch (err) {
      console.error('Error fetching supervisor details:', err);
      setError(err.response?.data?.message || 'Failed to fetch supervisor details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 px-6 py-10 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin mb-4">
            <Loader className="w-12 h-12 text-slate-400" />
          </div>
          <p className="text-slate-600 font-medium">Loading supervisor details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 px-6 py-10 flex items-center justify-center">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 max-w-md text-center">
          <div className="inline-block p-3 bg-red-100 rounded-full mb-4">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <p className="text-red-700 font-semibold mb-4">{error}</p>
          <Link
            to="/supervisors"
            className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Supervisors
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-sm">
          <button
            onClick={() => navigate('/supervisors')}
            className="text-slate-600 hover:text-slate-900 font-medium flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Supervisors
          </button>
          <span className="text-slate-400">/</span>
          <span className="text-slate-900 font-semibold">Supervisor Details</span>
        </div>

        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="p-4 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-2">
                  {supervisor.SupervisorName}
                </h1>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-slate-500" />
                  <p className="text-slate-600 font-medium">{supervisor.supervisorTitle || 'Position Not Set'}</p>
                </div>
              </div>
            </div>
            <Link
              to={`/supervisors/${supervisor._id}/edit`}
              className="inline-flex items-center gap-2 rounded-lg border border-blue-300 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100 hover:border-blue-400 transition-all"
            >
              <Edit2 className="w-4 h-4" />
              Edit
            </Link>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Contact Information Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Mail className="w-5 h-5 text-blue-600" />
                Contact Information
              </h3>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">Email Address</p>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <Mail className="w-4 h-4 text-blue-600" />
                    </div>
                    <p className="text-base font-semibold text-slate-900">
                      {supervisor.Email || '—'}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">Phone Number</p>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-50 rounded-lg">
                      <Phone className="w-4 h-4 text-green-600" />
                    </div>
                    <p className="text-base font-semibold text-slate-900">
                      {supervisor.Phone || '—'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Information Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-slate-600" />
                Personal Information
              </h3>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">Supervisor ID</p>
                  <p className="text-base font-semibold text-slate-900">
                    {supervisor.SupervisorId || '—'}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">Job Title</p>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-50 rounded-lg">
                      <Briefcase className="w-4 h-4 text-purple-600" />
                    </div>
                    <p className="text-base font-semibold text-slate-900">
                      {supervisor.supervisorTitle || '—'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Address Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-600" />
                Address
              </h3>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-orange-50 rounded-lg flex-shrink-0">
                  <MapPin className="w-4 h-4 text-orange-600" />
                </div>
                <p className="text-base text-slate-900">
                  {supervisor.Address || '—'}
                </p>
              </div>
            </div>

            {/* Assignment Information Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Users className="w-5 h-5 text-cyan-600" />
                Assignment Information
              </h3>

              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">Assigned Candidate</p>
                  <div className="flex items-center gap-3 p-3 bg-cyan-50 rounded-lg border border-cyan-200">
                    <div className="p-2 bg-cyan-100 rounded-lg">
                      <User className="w-4 h-4 text-cyan-600" />
                    </div>
                    <p className="text-base font-semibold text-slate-900">
                      {supervisor.CandidateId?.CandidateName || supervisor.CandidateId?.FirstName && supervisor.CandidateId?.LastName 
                        ? `${supervisor.CandidateId.FirstName} ${supervisor.CandidateId.LastName}`
                        : '—'}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">Candidate National ID</p>
                  <p className="text-base font-semibold text-slate-900">
                    {supervisor.CandidateId?.CandidateNationalId || '—'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Summary Card */}
          <div className="lg:col-span-1">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow sticky top-6">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-slate-600" />
                Summary
              </h3>

              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-xs uppercase tracking-wider font-semibold text-blue-600 mb-1">Status</p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <p className="text-sm font-bold text-blue-900">Active</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <p className="text-xs uppercase tracking-wider font-semibold text-slate-600 mb-2">Date Created</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-500" />
                    <p className="text-sm font-semibold text-slate-900">
                      {new Date(supervisor.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>

                {supervisor.updatedAt && (
                  <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <p className="text-xs uppercase tracking-wider font-semibold text-slate-600 mb-2">Last Updated</p>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-500" />
                      <p className="text-sm font-semibold text-slate-900">
                        {new Date(supervisor.updatedAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-200">
                  <Link
                    to="/supervisors"
                    className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-all"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to List
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupervisorDetails;
