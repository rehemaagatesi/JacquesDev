import React, { useEffect, useState } from 'react';
import axios from 'axios';
import rdlLogo from '../assets/rdl-logo.svg';
import { RefreshCw, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

const PASS_THRESHOLD = 12;

const FinalReport = () => {
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    setLoading(true);
    setError('');
    try {
      const gradesRes = await axios.get('/api/grades');
      setReport(Array.isArray(gradesRes.data) ? gradesRes.data : []);
    } catch (error) {
      setError('Unable to load report. Confirm backend is running on port 7000.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getPassFailStatus = (marks) => {
    const obtainedMarks = Number(marks);
    return !Number.isNaN(obtainedMarks) && obtainedMarks >= PASS_THRESHOLD;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-slate-900/70 to-slate-800/70 p-6 backdrop-blur-sm">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl">
              <img src={rdlLogo} alt="RDL Logo" className="h-10 w-10 rounded object-cover" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Final Report</h1>
              <p className="text-sm text-slate-400 mt-1">Candidates & Grades Overview</p>
            </div>
          </div>
        </header>

        {/* Table Container */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-sm overflow-hidden shadow-2xl">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="inline-block animate-spin mb-4">
                  <RefreshCw className="w-10 h-10 text-cyan-400" />
                </div>
                <p className="text-slate-400 font-medium">Loading report...</p>
              </div>
            </div>
          ) : null}

          {error ? (
            <div className="p-8">
              <div className="rounded-xl bg-red-500/20 border border-red-500/50 p-6 flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-red-300 font-semibold mb-3">{error}</p>
                  <button
                    type="button"
                    onClick={fetchReport}
                    className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/50 px-4 py-2 text-sm text-cyan-300 hover:bg-cyan-500/10 transition-all"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Retry
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          {!loading && !error ? (
            <>
              {report.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <p className="text-slate-400 font-medium">No report data found.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-800/70 text-slate-200 border-b border-white/10">
                      <tr>
                        <th className="px-6 py-4 text-left font-bold">National ID</th>
                        <th className="px-6 py-4 text-left font-bold">Full Name</th>
                        <th className="px-6 py-4 text-left font-bold">Exam Category</th>
                        <th className="px-6 py-4 text-left font-bold">Marks</th>
                        <th className="px-6 py-4 text-left font-bold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {report.map((item) => {
                        const isPass = getPassFailStatus(item.ObtainedMarks);
                        
                        return (
                          <tr key={item._id} className="hover:bg-slate-800/40 transition-colors">
                            <td className="px-6 py-4 text-slate-300 font-medium">
                              {item.CandidateId?.CandidateNationalId || '—'}
                            </td>
                            <td className="px-6 py-4 text-slate-300 font-medium">
                              {item.CandidateId?.FirstName && item.CandidateId?.LastName
                                ? `${item.CandidateId.FirstName} ${item.CandidateId.LastName}`
                                : '—'}
                            </td>
                            <td className="px-6 py-4 text-slate-400">
                              {item.LicenseExamCategory || '—'}
                            </td>
                            <td className="px-6 py-4 text-slate-300 font-bold">
                              {item.ObtainedMarks || '—'}
                            </td>
                            <td className="px-6 py-4">
                              <div className="inline-flex items-center gap-2">
                                {isPass ? (
                                  <>
                                    <CheckCircle className="w-4 h-4 text-green-400" />
                                    <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-300 text-xs font-bold">
                                      Pass
                                    </span>
                                  </>
                                ) : (
                                  <>
                                    <XCircle className="w-4 h-4 text-red-400" />
                                    <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-xs font-bold">
                                      Fail
                                    </span>
                                  </>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default FinalReport;
