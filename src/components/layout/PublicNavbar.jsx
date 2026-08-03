import React, { useState } from 'react';
import { Link, NavLink }  from 'react-router-dom';
import { Menu, X, Sun, Moon, GraduationCap } from 'lucide-react';
import useTheme  from '../../hooks/useTheme';
import useAuth   from '../../hooks/useAuth';

const PublicNavbar = () => {
  const { toggle, isDark } = useTheme();
  const { isAuth }         = useAuth();
  const [open, setOpen]    = useState(false);

  const links = [
    { to: '/about',   label: 'About' },
    { to: '/contact', label: 'Contact' },
    { to: '/privacy', label: 'Privacy' },
  ];

  return (
    <nav className="sticky top-0 z-50 glass border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-du-navy dark:text-white">
            <div className="w-8 h-8 bg-du-navy dark:bg-primary-600 rounded-lg flex items-center justify-center">
              <GraduationCap size={18} className="text-white" />
            </div>
            <span className="hidden sm:block">CampusReConnect</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button onClick={toggle} className="btn-icon" aria-label="Toggle theme">
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {isAuth ? (
              <Link to="/feed" className="btn-primary">Dashboard</Link>
            ) : (
              <>
                <Link to="/login"    className="btn-secondary hidden sm:inline-flex">Sign in</Link>
                <Link to="/register" className="btn-primary">Get Started</Link>
              </>
            )}

          {/* Mobile menu btn */}
            <button
              onClick={() => setOpen((p) => !p)}
              className="btn-icon md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 px-4 py-3 flex flex-col gap-1"
          role="navigation"
          aria-label="Mobile navigation"
        >
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="sidebar-link">
              {l.label}
            </NavLink>
          ))}
          {!isAuth && (
            <Link to="/login" onClick={() => setOpen(false)} className="btn-secondary mt-2 w-full justify-center">
              Sign In
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default PublicNavbar;
