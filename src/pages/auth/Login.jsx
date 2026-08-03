import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import useAuth from '../../hooks/useAuth';

const Login = () => {
  const { login, loading, error, clearError } = useAuth();
  const navigate = useNavigate();

  const [form, setForm]       = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(form);
    navigate('/feed');
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white/90 p-6 shadow-lg dark:border-gray-700 dark:bg-gray-900/90">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Welcome Back</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Sign in to your CampusReConnect account</p>
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl px-4 py-3 mb-5 text-sm text-red-700 dark:text-red-400">
          <AlertCircle size={16} className="flex-shrink-0" />
          <span>{error}</span>
          <button onClick={clearError} className="ml-auto text-red-500 hover:text-red-700">×</button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <div>
          <label className="label">Institutional Email</label>
          <div className="relative">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              className="input pl-9"
              placeholder="yourname@ruet.ac.bd"
              value={form.email}
              onChange={(e) => { setForm((f) => ({ ...f, email: e.target.value })); clearError(); }}
              required
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="label mb-0">Password</label>
            <Link to="/forgot-password" className="text-xs text-primary-600 dark:text-primary-400 hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type={showPwd ? 'text' : 'password'}
              className="input pl-9 pr-10"
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) => { setForm((f) => ({ ...f, password: e.target.value })); clearError(); }}
              required
            />
            <button type="button" onClick={() => setShowPwd((p) => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* Demo hint */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/40 rounded-xl px-4 py-3 text-xs text-blue-700 dark:text-blue-300">
          <strong>Demo:</strong> Use any @ruet.ac.bd email and any password to sign in. Use <code>admin@ruet.ac.bd</code> for admin access.
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full justify-center rounded-xl py-2.5 shadow-sm">
          {loading ? 'Signing in…' : 'Sign In'}
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
        Don't have an account?{' '}
        <Link to="/register" className="text-primary-700 dark:text-primary-400 font-semibold hover:underline">
          Create Account
        </Link>
      </p>
    </div>
  );
};

export default Login;
