import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams, Link } from 'react-router-dom';

const UpdateTrade = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [trade, setTrade] = useState({
    Trade_Id: '',
    TradeName: '',
    Address: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setTrade({ ...trade, [name]: value });
    if (error) setError('');
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setLoading(true);
    setError('');
    try {
      const res = await axios.put(`http://localhost:8000/api/edit-trade/${id}`, trade);
      setSuccess('Trade updated successfully!');
      setTimeout(() => navigate('/trade-list'), 2000);
    } catch (error) {
      setError(error.response?.data?.message || 'Update failed.');
    } finally {
      setLoading(false);
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const tradeData = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/trade/${id}`);
        setTrade(res.data);
      } catch (error) {
        console.error(error);
      }
    };
    tradeData();
  }, [id]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-900 via-red-900 to-orange-900 flex items-center justify-center p-8 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-80 h-80 bg-gradient-to-br from-orange-400/20 to-red-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-red-400/20 to-rose-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-20 w-full max-w-2xl">
        <div className="bg-white/5 backdrop-blur-3xl border border-white/20 rounded-4xl shadow-4xl p-12 lg:p-16 transform hover:scale-[1.01] transition-all duration-700 overflow-hidden">
          {/* Header */}
          <div className="text-center mb-16 relative z-10">
            <div className="mx-auto w-32 h-32 bg-gradient-to-br from-orange-500 via-red-500 to-orange-600 rounded-3xl flex items-center justify-center shadow-4xl mb-10 group hover:rotate-12 hover:scale-110 transition-all duration-500">
              <span className="text-5xl group-hover:scale-125 transition-all">✏️</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-black bg-gradient-to-r from-white via-orange-50 to-red-100 bg-clip-text text-transparent mb-6 leading-tight">
              Update Trade
            </h1>
            <p className="text-xl lg:text-2xl text-gray-200/90 font-semibold max-w-lg mx-auto">
              Modify trade information
            </p>
          </div>

          {/* Success */}
          {success && (
            <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-100 p-10 rounded-4xl backdrop-blur-xl mb-14 shadow-4xl animate-bounce relative z-20">
              <div className="flex items-center gap-6">
                <div className="p-5 bg-emerald-500/40 rounded-3xl shadow-3xl">
                  <span className="text-5xl">✅</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black mb-4">Updated!</h3>
                  <p className="text-2xl leading-relaxed">{success}</p>
                </div>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="bg-red-500/20 border border-red-500/40 text-red-100 p-10 rounded-4xl backdrop-blur-xl mb-14 shadow-4xl relative z-20">
              <div className="flex items-center gap-6">
                <div className="p-5 bg-red-500/40 rounded-3xl shadow-3xl">
                  <span className="text-5xl">⚠️</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black mb-4">Update Failed</h3>
                  <p className="text-2xl leading-relaxed">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={submitHandler} className="space-y-10 relative z-20">
            {/* Trade ID - Disabled */}
            <div>
              <label className="block text-gray-100 font-bold mb-6 text-2xl tracking-tight">Trade ID</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                  <span className="text-3xl text-orange-400">🆔</span>
                </div>
                <input
                  type="text"
                  name="Trade_Id"
                  value={trade.Trade_Id}
                  disabled
                  className="w-full bg-white/10 backdrop-blur-xl border border-white/30 border-dashed rounded-4xl pl-20 py-12 text-2xl font-bold text-white opacity-75 cursor-not-allowed shadow-xl"
                  placeholder="Trade ID (locked)"
                />
              </div>
            </div>

            {/* Trade Name */}
            <div>
              <label className="block text-gray-100 font-bold mb-6 text-2xl tracking-tight">Trade Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                  <span className="text-3xl text-orange-400">🏪</span>
                </div>
                <input
                  type="text"
                  name="TradeName"
                  value={trade.TradeName}
                  onChange={inputHandler}
                  disabled={loading}
                  className="w-full bg-white/20 backdrop-blur-xl border border-white/30 rounded-4xl pl-20 py-12 text-2xl font-bold placeholder-gray-400 text-white peer focus:outline-none focus:ring-4 focus:ring-orange-500/40 focus:border-white/50 hover:border-white/50 transition-all duration-500 shadow-3xl hover:shadow-4xl disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Updated trade name"
                  required
                />
              </div>
            </div>

            {/* Address - Textarea */}
            <div className="-m-2">
              <label className="block text-gray-100 font-bold mb-6 text-2xl tracking-tight">Business Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-6 pt-4 flex items-start pointer-events-none">
                  <span className="text-3xl text-orange-400 mt-1">📍</span>
                </div>
                <textarea
                  name="Address"
                  value={trade.Address}
                  onChange={inputHandler}
                  disabled={loading}
                  rows="5"
                  className="w-full bg-white/20 backdrop-blur-xl border border-white/30 rounded-4xl pl-20 pt-12 pb-12 pr-6 text-2xl font-bold placeholder-gray-400 text-white peer focus:outline-none focus:ring-4 focus:ring-orange-500/40 focus:border-white/50 hover:border-white/50 transition-all duration-500 shadow-3xl hover:shadow-4xl resize-vertical disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Updated full business address..."
                  required
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || isSubmitting}
              className="w-full bg-gradient-to-r from-orange-500 via-red-500 to-orange-600 hover:from-orange-600 hover:via-red-600 hover:to-orange-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-black text-3xl py-14 px-16 rounded-4xl shadow-5xl hover:shadow-6xl hover:scale-[1.06] hover:-translate-y-3 transform transition-all duration-800 uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-6">
                {loading ? (
                  <>
                    <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin shrink-0" />
                    Updating Trade...
                  </>
                ) : (
                  <>
                    <span className="text-6xl">💫</span>
                    Update Trade Details
                  </>
                )}
              </span>
              {!loading && (
                <div className="absolute inset-0 bg-gradient-to-r from-white/40 to-orange-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-800 blur-sm scale-150" />
              )}
            </button>
          </form>

          {/* Back link */}
          <div className="text-center mt-20 pt-16 border-t-4 border-white/20 relative z-20">
            <Link
              to="/trade-list"
              className="inline-flex items-center gap-5 text-3xl font-black text-gray-300 hover:text-orange-400 hover:translate-x-8 transition-all duration-700 group"
            >
              ← Back to All Trades
              <span className="text-orange-400 transform group-hover:translate-x-4 transition-transform duration-500">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateTrade;
