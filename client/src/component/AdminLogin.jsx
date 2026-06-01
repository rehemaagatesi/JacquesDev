import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AutContext';

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    AdminName: '',
    Password: '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const res = await axios.post('/api/admin/login', formData);
      if (res?.data?.token) {
        login(formData.AdminName, res.data.token);
        navigate('/');
      }
    } catch (error) {
      setError('Login failed. Check AdminName and Password.');
      console.error(error)
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Admin Login</h1>
        <p className="mt-2 text-sm text-slate-600">Sign in to manage candidates.</p>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <label className="text-sm text-slate-700">
            Admin Name
            <input
              name="AdminName"
              value={formData.AdminName}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-slate-400 focus:outline-none"
            />
          </label>
          <label className="text-sm text-slate-700">
            Password
            <input
              type="password"
              name="Password"
              value={formData.Password}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-slate-400 focus:outline-none"
            />
          </label>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          Need an account?{' '}
          <Link className="font-semibold text-slate-900" to="/admin-register">
            Create admin
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
