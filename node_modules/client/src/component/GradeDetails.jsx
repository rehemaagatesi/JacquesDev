import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Edit2, CheckCircle, XCircle, Award, User, FileText } from 'lucide-react';

const GradeDetails = () => {
  const { id } = useParams();
  const [grade, setGrade] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const PASS_THRESHOLD = 12;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`/api/grade/${id}`);
        setGrade(res.data);
      } catch (err) {
        setError('Failed to fetch grade',err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-6">
        <div className="text-center">
          <div className="inline-block animate-spin">
            <FileText className="w-12 h-12 text-slate-400" />
          </div>
          <p className="mt-4 text-slate-600 font-medium">Loading grade details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-6">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 max-w-md text-center">
          <XCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
          <p className="text-red-700 font-semibold mb-4">{error}</p>
          <Link
            to="/grades"
            className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Grades
          </Link>
        </div>
      </div>
    );
  }

  const obtainedMarks = Number(grade?.ObtainedMarks);
  const isPass = !Number.isNaN(obtainedMarks) && obtainedMarks >= PASS_THRESHOLD;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="mx-auto max-w-4xl">
        
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-sm">
          <Link to="/grades" className="text-slate-600 hover:text-slate-900 font-medium flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" />
            Grades
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-slate-900 font-semibold">Grade Details</span>
        </div>

        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-2">
                Grade Details
              </h1>
              <p className="text-slate-600">
                <span className="font-medium">Candidate ID:</span> {grade?.CandidateId?._id || grade?.CandidateId || '—'}
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                to={`/grades/${id}/edit`}
                className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-700 hover:bg-amber-100 hover:border-amber-400 transition-all"
              >
                <Edit2 className="w-4 h-4" />
                Edit
              </Link>
              <Link
                to="/grades"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Grade Information Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <FileText className="w-5 h-5 text-slate-600" />
                Grade Information
              </h3>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">License Exam Category</p>
                  <p className="text-lg font-semibold text-slate-900">
                    {grade?.LicenseExamCategory || '—'}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">Obtained Marks</p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-3xl font-bold text-slate-900">
                      {grade?.ObtainedMarks || '—'}
                    </p>
                    <p className="text-sm text-slate-500">/ 20</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">Status Decision</p>
                  <p className="text-base font-medium text-slate-900">
                    {grade?.Decision || '—'}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">Passing Threshold</p>
                  <p className="text-base font-medium text-slate-900">
                    {PASS_THRESHOLD} / 20
                  </p>
                </div>
              </div>
            </div>

            {/* Candidate Information Card */}
            {grade?.CandidateId && (
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <User className="w-5 h-5 text-slate-600" />
                  Candidate Information
                </h3>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">Name</p>
                    <p className="text-base font-semibold text-slate-900">
                      {grade?.CandidateId?.FirstName && grade?.CandidateId?.LastName
                        ? `${grade.CandidateId.FirstName} ${grade.CandidateId.LastName}`
                        : '—'}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">National ID</p>
                    <p className="text-base font-semibold text-slate-900">
                      {grade?.CandidateId?.CandidateNationalId || '—'}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">Email</p>
                    <p className="text-base font-medium text-slate-900">
                      {grade?.CandidateId?.Email || '—'}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">Phone</p>
                    <p className="text-base font-medium text-slate-900">
                      {grade?.CandidateId?.PhoneNumber || '—'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Status Card */}
          <div className="lg:col-span-1">
            <div className={`rounded-xl p-8 shadow-lg text-center transition-all ${
              isPass
                ? 'bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200'
                : 'bg-gradient-to-br from-red-50 to-rose-50 border border-red-200'
            }`}>
              <div className="mb-4">
                {isPass ? (
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                ) : (
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100">
                    <XCircle className="w-8 h-8 text-red-600" />
                  </div>
                )}
              </div>

              <h3 className={`text-3xl font-bold mb-2 ${
                isPass ? 'text-green-900' : 'text-red-900'
              }`}>
                {isPass ? 'PASS' : 'FAIL'}
              </h3>

              <p className={`text-sm mb-6 ${
                isPass ? 'text-green-700' : 'text-red-700'
              }`}>
                {isPass
                  ? `Congratulations! Passed with ${obtainedMarks} marks`
                  : `Score: ${obtainedMarks} marks (Minimum: ${PASS_THRESHOLD})`}
              </p>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-xs font-semibold mb-2">
                  <span className={isPass ? 'text-green-700' : 'text-red-700'}>Score</span>
                  <span className="text-slate-600">20</span>
                </div>
                <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isPass
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                        : 'bg-gradient-to-r from-red-500 to-rose-500'
                    }`}
                    style={{ width: `${(obtainedMarks / 20) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Score Details */}
              <div className={`rounded-lg p-4 mb-6 ${
                isPass ? 'bg-green-100/50' : 'bg-red-100/50'
              }`}>
                <p className={`text-xs uppercase tracking-wider font-bold mb-2 ${
                  isPass ? 'text-green-900' : 'text-red-900'
                }`}>
                  Score Breakdown
                </p>
                <div className="flex items-center justify-between">
                  <span className={isPass ? 'text-green-800' : 'text-red-800'}>Obtained</span>
                  <span className={`text-xl font-bold ${isPass ? 'text-green-900' : 'text-red-900'}`}>
                    {obtainedMarks}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className={isPass ? 'text-green-800' : 'text-red-800'}>Required</span>
                  <span className={`text-xl font-bold ${isPass ? 'text-green-900' : 'text-red-900'}`}>
                    {PASS_THRESHOLD}
                  </span>
                </div>
              </div>

              {isPass && (
                <div className="flex items-center justify-center gap-2 p-3 bg-green-100/60 rounded-lg">
                  <Award className="w-5 h-5 text-green-700" />
                  <span className="text-sm font-bold text-green-900">Qualified</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GradeDetails;
