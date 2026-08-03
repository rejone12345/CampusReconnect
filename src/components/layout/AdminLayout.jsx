import React, { useState } from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard, Users, Flag, BarChart3,
  GraduationCap, LogOut, Sun, Moon, Shield,
} from 'lucide-react';
import useAuth  from '../../hooks/useAuth';
import useTheme from '../../hooks/useTheme';

const adminNav = [
  { to: '/admin',           icon: LayoutDashboard, label: 'Dashboard',  end: true },
  { to: '/admin/users',     icon: Users,           label: 'Users' },
  { to: '/admin/reports',   icon: Flag,            label: 'Reports' },
  { to: '/admin/analytics', icon: BarChart3,       label: 'Analytics' },
];

const AdminLayout = () => {
  const { user, logoutUser }   = useAuth();
  const { toggle, isDark }     = useTheme();

  return (
    <div className="min-h-screen flex bg-gray-100 dark:bg-gray-950">
      {/* Admin Sidebar */}
      <aside className="w-60 fixed top-0 left-0 h-full z-30 bg-du-navy text-white flex flex-col">
        <div className="flex items-center gap-3 px-5 h-16 border-b border-white/10">
          <Shield size={20} className="text-du-gold" />
          <span className="font-bold">Admin Panel</span>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-0.5">
          {adminNav.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors
                 ${isActive ? 'bg-white/15 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`
              }
            >
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-medium text-white">{user?.name}</p>
              <p className="text-xs text-white/50">Administrator</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link to="/feed" className="flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white/80 transition-colors">
              <GraduationCap size={14} /> Campus
            </Link>
            <button onClick={logoutUser} className="flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/40 text-xs text-red-300 transition-colors">
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 ml-60">
        {/* Admin top bar */}
        <header className="h-16 glass border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 sticky top-0 z-20">
          <h1 className="text-lg font-semibold text-gray-900 dark:text-white">CampusReConnect Admin</h1>
          <div className="flex items-center gap-2">
            <button onClick={toggle} className="btn-icon">
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
