import React, { useState } from 'react';
import { Link }             from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { isValidDuEmail }   from '../../utils/helpers';
import toast from 'react-hot-toast';

const ForgotPassword = () => {
  const [email, setEmail]       = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValidDuEmail(email)) { toast.error('Please enter a valid @du.ac.bd email.'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
    toast.success('Reset link sent!');
  };

  return (
    <div>
      <div className="text-center mb-6">
        <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/20 rounded-xl flex items-center justify-center mx-auto mb-4">
          <Mail size={24} className="text-primary-700 dark:text-primary-400" />
        </div>
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Forgot Password?</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">No worries — we'll send you a reset link.</p>
      </div>

      {submitted ? (
        <div className="text-center space-y-4">
          <div className="w-14 h-14 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={28} className="text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Check your email!</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            We sent a password reset link to <strong className="text-gray-900 dark:text-white">{email}</strong>.
            Check your inbox (and spam folder).
          </p>
          <p className="text-xs text-gray-400">Didn't receive the email?{' '}
            <button onClick={() => setSubmitted(false)} className="text-primary-600 dark:text-primary-400 underline">Try again</button>
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Institutional Email</label>
            <div className="relative">
              <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="email" className="input pl-9" placeholder="yourname@du.ac.bd" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-2.5">
            {loading ? 'Sending…' : 'Send Reset Link'}
          </button>
        </form>
      )}

      <div className="mt-6 text-center">
        <Link to="/login" className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
          <ArrowLeft size={15} /> Back to Sign In
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;
