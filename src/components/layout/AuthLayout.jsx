import React     from 'react';
import { Outlet, Link } from 'react-router-dom';
import { GraduationCap, Sun, Moon } from 'lucide-react';
import useTheme  from '../../hooks/useTheme';

/**
 * AuthLayout — clean centered layout for login/register pages
 */
const AuthLayout = () => {
  const { toggle, isDark } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-950 via-du-navy to-primary-900 flex flex-col">
      {/* Header bar */}
      <div className="flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-white font-bold text-lg">
          <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
            <GraduationCap size={18} className="text-white" />
          </div>
          CampusReConnect
        </Link>
        <button onClick={toggle} className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors">
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-4 pb-12">
        <div className="w-full max-w-md">
          {/* University badge */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-1.5 text-white/80 text-sm mb-4">
              <span className="text-xs">🎓</span>
              Rajshahi University of Engineering and Technology — @ruet.ac.bd accounts only
            </div>
          </div>

          <div className="card p-8 shadow-2xl">
            <Outlet />
          </div>

          <p className="text-center text-white/50 text-xs mt-6">
            By continuing, you agree to our{' '}
            <Link to="/privacy" className="text-white/70 underline">Terms of Service</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
