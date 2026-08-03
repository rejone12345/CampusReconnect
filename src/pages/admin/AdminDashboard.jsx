import React from 'react';
import { Link } from 'react-router-dom';
import { Users, FileText, Flag, TrendingUp } from 'lucide-react';
import { adminStats } from '../../utils/mockData';
import { formatNumber } from '../../utils/helpers';

const cards = [
  { label: 'Total Users',       key: 'totalUsers',       icon: Users,     color: 'bg-blue-500',   link: '/admin/users' },
  { label: 'Total Posts',       key: 'totalPosts',        icon: FileText,  color: 'bg-green-500',  link: '/admin/reports' },
  { label: 'Open Reports',      key: 'openReports',       icon: Flag,      color: 'bg-red-500',    link: '/admin/reports' },
  { label: 'Communities',       key: 'totalCommunities',  icon: TrendingUp,color: 'bg-violet-500', link: '/admin/analytics' },
];

const AdminDashboard = () => (
  <div>
    <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Admin Dashboard</h1>

    {/* Stat Cards */}
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
      {cards.map(({ label, key, icon: Icon, color, link }) => (
        <Link key={key} to={link} className="card p-5 hover:shadow-lg transition-shadow">
          <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center mb-3`}>
            <Icon size={20} className="text-white" />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatNumber(adminStats[key] ?? 0)}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
        </Link>
      ))}
    </div>

    {/* Recent Activity */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="card p-5">
        <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Registrations</h2>
        <div className="space-y-3">
          {(adminStats.recentUsers ?? []).map((u) => (
            <div key={u.id} className="flex items-center gap-3">
              <img src={u.avatar} alt="" className="avatar-sm" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{u.name}</p>
                <p className="text-xs text-gray-500">{u.department}</p>
              </div>
              <span className={`badge ${u.role === 'faculty' ? 'badge-blue' : 'badge-green'}`}>{u.role}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-5">
        <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
        <div className="space-y-2">
          {[
            { to: '/admin/users',     label: 'Manage Users',      color: 'text-blue-600' },
            { to: '/admin/reports',   label: 'Review Reports',     color: 'text-red-600' },
            { to: '/admin/analytics', label: 'View Analytics',     color: 'text-violet-600' },
          ].map(({ to, label, color }) => (
            <Link key={to} to={to} className={`block p-3 rounded-xl bg-gray-50 dark:bg-gray-800 text-sm font-medium ${color} hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors`}>
              {label} →
            </Link>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default AdminDashboard;
