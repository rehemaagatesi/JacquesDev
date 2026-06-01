import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';

const CandidateEdit = () => {
  const { id } = useParams();
  const [form, setForm] = useState({
    CandidateNationalId: '',
    FirstName: '',
    LastName: '',
    DOB: '',
    Gender: '',
    ExamDate: '',
    PhoneNumber: '',
  });
  const [candidateImage, setCandidateImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);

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
          setForm({
            CandidateNationalId: found.CandidateNationalId || '',
            FirstName: found.FirstName || '',
            LastName: found.LastName || '',
            DOB: found.DOB ? String(found.DOB).slice(0, 10) : '',
            Gender: found.Gender || '',
            ExamDate: found.ExamDate ? String(found.ExamDate).slice(0, 10) : '',
            PhoneNumber: found.PhoneNumber || '',
          });
        }
      } catch (err) {
        setError('Failed to fetch candidate');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError("Please select an image file (JPG, PNG, etc.)");
      setCandidateImage(null);
      return;
    }
    
    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB");
      setCandidateImage(null);
      return;
    }
    
    setError("");
    setCandidateImage(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setNotice('');
    setError('');
    setSaving(true);
    try {
      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        payload.append(key, value);
      });
      if (candidateImage) {
        payload.append('CandidateImage', candidateImage);
      }

      await axios.put(`/api/candidate/${id}`, payload, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
      });
      setNotice('✓ Candidate updated successfully.');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to update candidate';
      setError(errorMsg);
      console.error('Error:', err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="p-6 text-slate-600">Loading candidate...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-3xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Edit Candidate</h2>
            <p className="text-sm text-slate-600">National ID: {form.CandidateNationalId || '�'}</p>
          </div>
          <Link
            to={`/cand/${id}`}
            className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:border-slate-300 hover:bg-slate-50"
          >
            Back to Details
          </Link>
        </header>

        <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          {error && (
            <div className="mb-4 rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-700">
              {error}
            </div>
          )}
          {notice && (
            <div className="mb-4 rounded-md bg-green-50 border border-green-200 p-3 text-sm text-green-700">
              {notice}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-slate-700">
              Candidate Image
              <input
                type="file"
                name="CandidateImage"
                accept="image/*"
                onChange={handleFileChange}
                className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-slate-400 focus:outline-none"
              />
              <p className="mt-1 text-xs text-slate-500">Max 5MB. Supported: JPG, PNG, GIF, WebP</p>
              {candidateImage && (
                <p className="mt-1 text-sm text-green-600">✓ {candidateImage.name}</p>
              )}
            </label>
            <label className="text-sm text-slate-700">
              National ID
              <input
                className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-slate-400 focus:outline-none"
                name="CandidateNationalId"
                value={form.CandidateNationalId}
                onChange={handleChange}
              />
            </label>
            <label className="text-sm text-slate-700">
              First Name
              <input
                className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-slate-400 focus:outline-none"
                name="FirstName"
                value={form.FirstName}
                onChange={handleChange}
              />
            </label>
            <label className="text-sm text-slate-700">
              Last Name
              <input
                className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-slate-400 focus:outline-none"
                name="LastName"
                value={form.LastName}
                onChange={handleChange}
              />
            </label>
            <label className="text-sm text-slate-700">
              Date of Birth
              <input
                type="date"
                className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-slate-400 focus:outline-none"
                name="DOB"
                value={form.DOB}
                onChange={handleChange}
              />
            </label>
            <label className="text-sm text-slate-700">
              Gender
              <input
                className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-slate-400 focus:outline-none"
                name="Gender"
                value={form.Gender}
                onChange={handleChange}
              />
            </label>
            <label className="text-sm text-slate-700">
              Exam Date
              <input
                type="date"
                className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-slate-400 focus:outline-none"
                name="ExamDate"
                value={form.ExamDate}
                onChange={handleChange}
              />
            </label>
            <label className="text-sm text-slate-700">
              Phone Number
              <input
                className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-slate-400 focus:outline-none"
                name="PhoneNumber"
                value={form.PhoneNumber}
                onChange={handleChange}
              />
            </label>
          </div>

          {notice ? <p className="mt-4 text-sm text-green-600">{notice}</p> : null}

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <Link
              to="/candlist"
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

export default CandidateEdit;
