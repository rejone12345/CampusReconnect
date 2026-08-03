import React, { useState } from 'react';
import { Link, useNavigate }   from 'react-router-dom';
import { Mail, Lock, User, Building2, Eye, EyeOff, AlertCircle } from 'lucide-react';
import useAuth   from '../../hooks/useAuth';
import { isValidDuEmail, passwordStrength } from '../../utils/helpers';
import { departments } from '../../utils/mockData';

const Register = () => {
  const { register, loading, error, clearError } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'student', department: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const strength = passwordStrength(form.password);

  const validate = () => {
    const errs = {};
    if (!form.name.trim())             errs.name     = 'Full name is required.';
    if (!isValidDuEmail(form.email))   errs.email    = 'Must be a valid @ruet.ac.bd email.';
    if (form.password.length < 8)      errs.password = 'Password must be at least 8 characters.';
    if (form.password !== form.confirmPassword) errs.confirm = 'Passwords do not match.';
    if (!form.department)              errs.dept     = 'Please select your department.';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    await register(form);
    navigate('/feed');
  };

  const field = (key) => ({
    value: form[key],
    onChange: (e) => { setForm((f) => ({ ...f, [key]: e.target.value })); clearError(); setFieldErrors((fe) => ({ ...fe, [key]: undefined })); },
  });

  return (
    <div>
      <div className="text-center mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Create Account</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Join the Rajshahi University of Engineering and Technology research community</p>
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl px-4 py-3 mb-4 text-sm text-red-700 dark:text-red-400">
          <AlertCircle size={16} />
          <span>{error}</span>
          <button onClick={clearError} className="ml-auto">×</button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="label">Full Name</label>
          <div className="relative">
            <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input className={`input pl-9 ${fieldErrors.name ? 'border-red-400' : ''}`} placeholder="Dr. / Mr. / Ms. Full Name" {...field('name')} required />
          </div>
          {fieldErrors.name && <p className="text-xs text-red-500 mt-1">{fieldErrors.name}</p>}
        </div>

        {/* Institutional Email */}
        <div>
          <label className="label">Institutional Email</label>
          <div className="relative">
            <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="email" className={`input pl-9 ${fieldErrors.email ? 'border-red-400' : form.email && isValidDuEmail(form.email) ? 'border-green-400' : ''}`} placeholder="yourname@ruet.ac.bd" {...field('email')} required />
          </div>
          {fieldErrors.email ? <p className="text-xs text-red-500 mt-1">{fieldErrors.email}</p>
            : form.email && isValidDuEmail(form.email) ? <p className="text-xs text-green-600 mt-1">✓ Valid @ruet.ac.bd email</p> : null}
        </div>

        {/* Role Selection */}
        <div>
          <label className="label">I am a…</label>
          <div className="grid grid-cols-2 gap-3">
            {['student', 'faculty'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setForm((f) => ({ ...f, role: r }))}
                className={`py-3 rounded-xl border-2 text-sm font-semibold capitalize transition-all ${form.role === r ? 'border-primary-600 bg-primary-50 text-primary-800 dark:bg-primary-900/20 dark:text-primary-300 dark:border-primary-500' : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600'}`}
              >
                {r === 'student' ? '🎓 Student' : '👨‍🏫 Faculty'}
              </button>
            ))}
          </div>
        </div>

        {/* Department */}
        <div>
          <label className="label">Department</label>
          <div className="relative">
            <Building2 size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <select className={`input pl-9 ${fieldErrors.dept ? 'border-red-400' : ''}`} {...field('department')} required>
              <option value="">Select Department…</option>
              {departments.slice(1).map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          {fieldErrors.dept && <p className="text-xs text-red-500 mt-1">{fieldErrors.dept}</p>}
        </div>

        {/* Password */}
        <div>
          <label className="label">Password</label>
          <div className="relative">
            <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type={showPwd ? 'text' : 'password'} className={`input pl-9 pr-10 ${fieldErrors.password ? 'border-red-400' : ''}`} placeholder="Min. 8 characters" {...field('password')} />
            <button type="button" onClick={() => setShowPwd((p) => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          {/* Strength indicator */}
          {form.password && (
            <div className="mt-2 space-y-1">
              <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-300 ${strength.color} ${strength.width}`} />
              </div>
              <p className={`text-xs font-medium ${strength.color.replace('bg-', 'text-').replace('-500', '-600').replace('-400', '-500')}`}>
                Password strength: {strength.label}
              </p>
            </div>
          )}
          {fieldErrors.password && <p className="text-xs text-red-500 mt-1">{fieldErrors.password}</p>}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="label">Confirm Password</label>
          <div className="relative">
            <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="password" className={`input pl-9 ${fieldErrors.confirm ? 'border-red-400' : ''}`} placeholder="Re-enter password" {...field('confirmPassword')} />
          </div>
          {fieldErrors.confirm && <p className="text-xs text-red-500 mt-1">{fieldErrors.confirm}</p>}
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-2.5">
          {loading ? 'Creating Account…' : 'Create Account'}
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-5">
        Already have an account?{' '}
        <Link to="/login" className="text-primary-700 dark:text-primary-400 font-semibold hover:underline">Sign In</Link>
      </p>
    </div>
  );
};

export default Register;
