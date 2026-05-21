import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import BASE_URL from '../../utils/api';

export default function CreateAdmin() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await axios.post(`${BASE_URL}/auth/register`, {
        ...form,
        role: 'admin',
      });
      setSuccess('Admin account created successfully. You can now log in.');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create admin account');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg w-96">
        <div className="mb-3 flex items-center gap-3">
          <img src="/logo2.png" alt="GS Kiyanzi TSS logo" className="h-12 w-12 rounded-full border border-blue-200 object-cover" />
          <h2 className="text-2xl font-bold text-blue-800">Create Admin</h2>
        </div>
        <p className="text-gray-500 mb-6">Set up an administrator account</p>
        {error && <p className="text-red-500 mb-3 text-sm">{error}</p>}
        {success && <p className="text-green-600 mb-3 text-sm">{success}</p>}

        <input
          className="w-full border p-3 rounded mb-3"
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="w-full border p-3 rounded mb-3"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          className="w-full border p-3 rounded mb-3"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <button className="w-full bg-blue-700 text-white p-3 rounded hover:bg-blue-800 mb-4">
          Create Admin
        </button>

        <p className="text-sm text-gray-600 text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-700 font-semibold hover:underline">
            Go to Login
          </Link>
        </p>
      </form>
    </div>
  );
}
