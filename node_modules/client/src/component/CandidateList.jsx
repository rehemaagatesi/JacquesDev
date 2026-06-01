import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import DeleteCandidate from '../delete/deleteCandidate';
import { UserX } from 'lucide-react';


const CandidateList = () => {
  const [candidateList, setCandidateList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('/api/candidateList');
        setCandidateList(Array.isArray(res.data) ? res.data : []);
      } catch {
        setError('Failed to fetch candidates');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const formatDate = (value) => {
    if (!value) return '�';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString();
  };

  const getCandidateId = (candidate) =>
    candidate.id || candidate._id || candidate.CandidateNationalId;

  const [confirmTargetId, setConfirmTargetId] = useState('');


  const handleDeleteClick = (candidateId) => {
    if (!candidateId) return;
    setConfirmTargetId(String(candidateId));
  };


  const handleConfirmDelete = async () => {
    const candidateId = confirmTargetId;
    if (!candidateId) return;

    setDeletingId(String(candidateId));
    try {
      await axios.delete(`/api/candidate/${candidateId}`);
      setCandidateList((prev) => prev.filter((item) => getCandidateId(item) !== candidateId));
    } catch {
      setError('Failed to delete candidate');
    } finally {
      setDeletingId('');
      setConfirmTargetId('');
    }

  };

  if (loading) return <p className="p-6 text-slate-600">Loading candidates...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {String(confirmTargetId) ? (
        <DeleteCandidate
          candidateId={confirmTargetId}
          candidateName=""
          onConfirm={async (candidateId) => {
            setConfirmTargetId(String(candidateId));
            await handleConfirmDelete();
          }}
          onCancel={() => {
            setConfirmTargetId('');
          }}
        />
      ) : null}

      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Candidate List</h2>
            <p className="text-sm text-slate-600">
              {candidateList.length} candidate{candidateList.length === 1 ? '' : 's'} found
            </p>
          </div>
          <Link
            to="/newcand/to/list"
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow hover:bg-slate-800"
          >
            Add Candidate
          </Link>
        </header>

        {candidateList.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="text-slate-600">No candidates to display yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-6 py-3 font-semibold text-slate-900">National ID</th>
                  <th className="px-6 py-3 font-semibold text-slate-900">Full Name</th>
                  <th className="px-6 py-3 font-semibold text-slate-900">Gender</th>
                  <th className="px-6 py-3 font-semibold text-slate-900">DOB</th>
                  <th className="px-6 py-3 font-semibold text-slate-900">Exam Date</th>
                  <th className="px-6 py-3 font-semibold text-slate-900">Phone</th>
                  <th className="px-6 py-3 text-right font-semibold text-slate-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {candidateList.map((candidate) => {
                  const candidateId = getCandidateId(candidate);
                  return (
                    <tr key={candidateId} className="border-b border-slate-200 hover:bg-slate-50">
                      <td className="px-6 py-4 text-slate-900">
                        {candidate.CandidateNationalId || '�'}
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        {candidate.FirstName || '�'} {candidate.LastName || ''}
                      </td>
                      <td className="px-6 py-4 text-slate-600">{candidate.Gender || 'N/A'}</td>
                      <td className="px-6 py-4 text-slate-600">{formatDate(candidate.DOB)}</td>
                      <td className="px-6 py-4 text-slate-600">{formatDate(candidate.ExamDate)}</td>
                      <td className="px-6 py-4 text-slate-600">{candidate.PhoneNumber || '�'}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <Link
                            to={`/cand/${candidateId}`}
                            className="rounded-md border border-slate-200 px-3 py-1.5 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                          >
                            Read
                          </Link>
                          <Link
                            to={`/cand/${candidateId}/edit`}
                            className="rounded-md border border-amber-200 px-3 py-1.5 text-amber-700 hover:border-amber-300 hover:bg-amber-50"
                          >
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDeleteClick(candidateId)}
                            disabled={String(candidateId) === deletingId}
                            className="rounded-md border border-red-200 px-3 py-1.5 text-red-600 hover:border-red-300 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {String(candidateId) === deletingId ? 'Deleting...' : 'Delete'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default CandidateList;
