import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import BASE_URL from '../../utils/api';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${BASE_URL}/auth/login`, form);
      login(data);
      if (data.role === 'admin') navigate('/admin');
      else if (data.role === 'parent') navigate('/parent');
      else if (data.role === 'stakeholder') navigate('/stakeholder');
      else navigate('/student');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg w-96">
        <div className="mb-3 flex items-center gap-3">
          <img src="/logo2.png" alt="GS Kiyanzi TSS logo" className="h-12 w-12 rounded-full border border-blue-200 object-cover" />
          <h2 className="text-2xl font-bold text-blue-800">Gs Kiyanzi TSS</h2>
        </div>
        <p className="text-gray-500 mb-6">Sign in to your account</p>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <input className="w-full border p-3 rounded mb-4" type="email"
          placeholder="Email" value={form.email}
          onChange={e => setForm({...form, email: e.target.value})} />
        <input className="w-full border p-3 rounded mb-6" type="password"
          placeholder="Password" value={form.password}
          onChange={e => setForm({...form, password: e.target.value})} />
        <button className="w-full bg-blue-700 text-white p-3 rounded hover:bg-blue-800">
          Login
        </button>
        <p className="text-sm text-gray-600 mt-4 text-center">
          New student?{' '}
          <Link to="/admissions" className="text-blue-700 font-semibold hover:underline">
            Apply for Account
          </Link>
        </p>
        <p className="text-sm text-gray-600 mt-2 text-center">
          Need admin access?{' '}
          <Link to="/create-admin" className="text-blue-700 font-semibold hover:underline">
            Create Account
          </Link>
        </p>
      </form>
    </div>
  );
}
