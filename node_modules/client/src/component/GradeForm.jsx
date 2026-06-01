import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const GradeForm = () => {
  const [formData, setFormData] = useState({
    CandidateId: '',
    LicenseExamCategory: '',
    ObtainedMarks: '',
    Decision: '',
  });
  const [candidates, setCandidates] = useState([]);
  const [loadingCandidates, setLoadingCandidates] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const res = await axios.get('/api/candidateList');
        setCandidates(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        setError('Failed to load candidates',err);
      } finally {
        setLoadingCandidates(false);
      }
    };
    fetchCandidates();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await axios.post('/api/grades', formData);
      navigate('/grades');
    } catch (err) {
      setError('Failed to create grade',err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Add Grade</h2>
            <p className="text-sm text-slate-600">Create a new grade record.</p>
          </div>
          <Link
            to="/grades"
            className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:border-slate-300 hover:bg-slate-50"
          >
            Back to List
          </Link>
        </header>

        <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-slate-700">
              Candidate National ID
              <select
                name="CandidateId"
                value={formData.CandidateId}
                onChange={handleChange}
                required
                disabled={loadingCandidates}
                className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-slate-400 focus:outline-none"
              >
                <option value="">Select candidate</option>
                {candidates.map((candidate) => (
                  <option key={candidate._id} value={candidate._id}>
                    {candidate.CandidateNationalId} - {candidate.FirstName} {candidate.LastName}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm text-slate-700">
              License Exam Category
              <input
                name="LicenseExamCategory"
                value={formData.LicenseExamCategory}
                onChange={handleChange}
                required
                className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-slate-400 focus:outline-none"
              />
            </label>
            <label className="text-sm text-slate-700">
              Obtained Marks (out of 20)
              <input
                name="ObtainedMarks"
                type="number"
                min="0"
                max="20"
                step="1"
                placeholder="0 - 20"
                value={formData.ObtainedMarks}
                onChange={handleChange}
                required
                className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-slate-400 focus:outline-none"
              />
            </label>
          </div>

          {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving || loadingCandidates}
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Grade'}
            </button>
            <Link
              to="/grades"
              className="rounded-md border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GradeForm;
