import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';

const CandidateDetails = () => {
  const { id } = useParams();
  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('/api/candidateList');
        const list = Array.isArray(res.data) ? res.data : [];
        const found = list.find((item) => {
          const candidateId = item.id || item._id || item.CandidateNationalId;
          return String(candidateId) === String(id);
        });
        if (!found) {
          setError('Candidate not found');
        } else {
          setCandidate(found);
        }
      } catch (err) {
        setError('Failed to fetch candidate');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const formatDate = (value) => {
    if (!value) return '�';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString();
  };

  const imageSrc = candidate?.CandidateImagePath ? candidate.CandidateImagePath : '';

  if (loading) return <p className="p-6 text-slate-600">Loading candidate...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-3xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Candidate Details</h2>
            <p className="text-sm text-slate-600">National ID: {candidate.CandidateNationalId || '�'}</p>
          </div>
          <div className="flex gap-2">
            <Link
              to={`/cand/${id}/edit`}
              className="rounded-md border border-amber-200 px-3 py-2 text-sm text-amber-700 hover:border-amber-300 hover:bg-amber-50"
            >
              Edit
            </Link>
            <Link
              to="/candlist"
              className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            >
              Back to List
            </Link>
          </div>
        </header>

        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-24 w-24 overflow-hidden rounded-full border border-slate-200 bg-slate-100">
              {imageSrc ? (
                <img
                  src={imageSrc}
                  alt="Candidate"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-slate-500">
                  No Image
                </div>
              )}
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Candidate Image</p>
              <p className="text-sm text-slate-600">{imageSrc ? 'Uploaded' : 'Not provided'}</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">First Name</p>
              <p className="text-base font-medium text-slate-900">{candidate.FirstName || '�'}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Last Name</p>
              <p className="text-base font-medium text-slate-900">{candidate.LastName || '�'}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Date of Birth</p>
              <p className="text-base font-medium text-slate-900">{formatDate(candidate.DOB)}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Gender</p>
              <p className="text-base font-medium text-slate-900">{candidate.Gender || '�'}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Exam Date</p>
              <p className="text-base font-medium text-slate-900">{formatDate(candidate.ExamDate)}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Phone Number</p>
              <p className="text-base font-medium text-slate-900">{candidate.PhoneNumber || '�'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDetails;
