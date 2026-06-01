import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import DeleteGrade from '../delete/DeleteGrade';
import { Trash2, CheckCircle, XCircle } from 'lucide-react';


const GradeList = () => {
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState('');
  const PASS_THRESHOLD = 12; // Passing marks threshold

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('/api/grades');
        setGrades(Array.isArray(res.data) ? res.data : []);
      } catch {
        setError('Failed to fetch grades');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmTargetId, setConfirmTargetId] = useState('');

  const handleDeleteClick = (gradeId) => {
    if (!gradeId) return;
    setConfirmTargetId(String(gradeId));
    setConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    const gradeId = confirmTargetId;
    if (!gradeId) return;

    setDeletingId(String(gradeId));
    try {
      await axios.delete(`/api/grade/${gradeId}`);
      setGrades((prev) => prev.filter((item) => item._id !== gradeId));
    } catch {
      setError('Failed to delete grade');
    } finally {
      setDeletingId('');
      setConfirmOpen(false);
      setConfirmTargetId('');
    }
  };

  if (loading) return <p className="p-6 text-slate-600">Loading grades...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      {confirmOpen && (
        <DeleteGrade
          gradeId={confirmTargetId}
          gradeName=""
          onConfirm={async (gradeId) => {
            setConfirmTargetId(String(gradeId));
            await handleConfirmDelete();
          }}
          onCancel={() => {
            setConfirmOpen(false);
            setConfirmTargetId('');
          }}
        />
      )}

      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Grades
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {grades.length} grade{grades.length === 1 ? '' : 's'} found
            </p>
          </div>
          <Link
            to="/grades/new"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-slate-900 to-slate-800 px-6 py-2.5 text-sm font-semibold text-white shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            + Add Grade
          </Link>
        </header>

        {grades.length === 0 ? (
          <div className="rounded-xl border-2 border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
            <p className="text-slate-600 text-lg">No grades to display yet.</p>
            <p className="text-slate-500 text-sm mt-2">Create your first grade to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-md">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
                  <th className="px-6 py-4 font-bold text-slate-900">Candidate</th>
                  <th className="px-6 py-4 font-bold text-slate-900">License Exam</th>
                  <th className="px-6 py-4 font-bold text-slate-900">Obtained Marks</th>
                  <th className="px-6 py-4 font-bold text-slate-900">Status</th>
                  <th className="px-6 py-4 text-right font-bold text-slate-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {grades.map((grade) => {
                  const obtainedMarks = Number(grade.ObtainedMarks);
                  const isPass = !Number.isNaN(obtainedMarks) && obtainedMarks >= PASS_THRESHOLD;

                  return (
                    <tr
                      key={grade._id}
                      className="border-b border-slate-200 hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="px-6 py-4 text-slate-900 font-medium">
                        {grade.CandidateId?.CandidateNationalId || grade.CandidateId?._id || grade.CandidateId || '—'}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {grade.LicenseExamCategory || '—'}
                      </td>
                      <td className="px-6 py-4 text-slate-900 font-semibold">
                        {grade.ObtainedMarks || '—'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="inline-flex items-center gap-2">
                          {isPass ? (
                            <>
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                                Pass
                              </span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4 text-red-600" />
                              <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
                                Fail
                              </span>
                            </>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/grades/${grade._id}`}
                            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all"
                          >
                            Read
                          </Link>
                          <Link
                            to={`/grades/${grade._id}/edit`}
                            className="rounded-lg border border-amber-300 px-3 py-1.5 text-sm font-medium text-amber-700 hover:bg-amber-50 hover:border-amber-400 transition-all"
                          >
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDeleteClick(grade._id)}
                            disabled={String(grade._id) === deletingId}
                            className="rounded-lg border border-red-300 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 hover:border-red-400 transition-all disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {String(grade._id) === deletingId ? 'Deleting...' : 'Delete'}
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

export default GradeList;
