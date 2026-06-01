import React, { useState, useEffect } from 'react';

import axios from 'axios';
import { Link } from 'react-router-dom';
import { Eye, PencilLine, Trash2 } from 'lucide-react';

import DeleteSupervisor from '../delete/DeleteSupervisor';
import { UserX } from 'lucide-react';


const SupervisorList = () => {
  const [supervisors, setSupervisors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSupervisors();
  }, []);

  const fetchSupervisors = async () => {
    try {
      const res = await axios.get('/api/supervisor');
      setSupervisors(res.data || []);
    } catch (err) {
      console.error('Error fetching supervisors:', err);
      setError(err.response?.data?.message || 'Failed to fetch supervisors');
    } finally {
      setLoading(false);
    }
  };

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmTargetId, setConfirmTargetId] = useState('');

  const handleDeleteClick = (id) => {
    if (!id) return;
    setConfirmTargetId(String(id));
    setConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    const id = confirmTargetId;
    if (!id) return;

    try {
      await axios.delete(`/api/supervisor/${id}`);
      setSupervisors(supervisors.filter((sup) => sup._id !== id));
    } catch {
      alert('Failed to delete supervisor');
    } finally {
      setConfirmOpen(false);
      setConfirmTargetId('');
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
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Supervisors</h1>
            <p className="mt-2 text-sm text-slate-600">Manage all supervisors in the system.</p>
          </div>
          <Link
            to="/supervisors/new"
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            + Add Supervisor
          </Link>
        </div>

        {error && (
          <div className="mb-4 rounded-md bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {confirmOpen && (
          <DeleteSupervisor
            supervisorId={confirmTargetId}
            supervisorName=""
            onConfirm={async (id) => {
              setConfirmTargetId(String(id));
              await handleConfirmDelete();
            }}
            onCancel={() => {
              setConfirmOpen(false);
              setConfirmTargetId('');
            }}
          />
        )}


        {supervisors.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
            <p className="text-slate-600">No supervisors found. Create your first one!</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Email</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Phone</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Title</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Candidate</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-slate-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {supervisors.map((sup) => (
                  <tr key={sup._id} className="border-b border-slate-200 hover:bg-slate-50">
                    <td className="px-6 py-4 text-sm text-slate-900">{sup.SupervisorName}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{sup.Email}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{sup.Phone}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{sup.supervisorTitle}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {sup.CandidateId?.CandidateName || 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <Link
                          to={`/supervisors/${sup._id}`}
                          className="text-slate-600 hover:text-slate-900"
                          title="View"
                        >
                          <Eye size={18} />

                        </Link>
                        <Link
                          to={`/supervisors/${sup._id}/edit`}
                          className="text-slate-600 hover:text-slate-900"
                          title="Edit"
                        >
                          <PencilLine size={18} />

                        </Link>
                        <button
                          onClick={() => handleDeleteClick(sup._id)}
                          className="text-red-600 hover:text-red-900"
                          title="Delete"
                        >
                          <Trash2 size={18} />

                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default SupervisorList;
