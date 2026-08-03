import React from 'react';
import { TrendingUp, Users, FileText, Activity } from 'lucide-react';
import { adminStats } from '../../utils/mockData';
import { formatNumber } from '../../utils/helpers';

const BAR_DATA = [
  { month: 'Sep', users: 38, posts: 55 },
  { month: 'Oct', users: 65, posts: 80 },
  { month: 'Nov', users: 52, posts: 70 },
  { month: 'Dec', users: 44, posts: 60 },
  { month: 'Jan', users: 75, posts: 95 },
  { month: 'Feb', users: 90, posts: 110 },
];

const MAX = 120;

const Bar = ({ value, color }) => (
  <div className="flex-1 flex flex-col items-center gap-1">
    <span className="text-xs text-gray-500">{value}</span>
    <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-t-md" style={{ height: 80 }}>
      <div className={`w-full ${color} rounded-t-md transition-all`} style={{ height: `${(value / MAX) * 80}px`, marginTop: `${80 - (value / MAX) * 80}px` }} />
    </div>
  </div>
);

const metrics = [
  { label: 'Total Users',         value: adminStats.totalUsers ?? 0,        icon: Users,     color: 'text-blue-500' },
  { label: 'Total Posts',          value: adminStats.totalPosts ?? 0,         icon: FileText,  color: 'text-green-500' },
  { label: 'Active Communities',   value: adminStats.totalCommunities ?? 0,   icon: Activity,  color: 'text-violet-500' },
  { label: 'Monthly Growth',       value: '↑ 18%',                            icon: TrendingUp,color: 'text-amber-500' },
];

const PlatformAnalytics = () => (
  <div>
    <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Platform Analytics</h1>

    {/* KPI row */}
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
      {metrics.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="card p-5">
          <Icon size={20} className={`mb-2 ${color}`} />
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{typeof value === 'number' ? formatNumber(value) : value}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
        </div>
      ))}
    </div>

    {/* Chart */}
    <div className="card p-6 mb-6">
      <h2 className="font-semibold text-gray-900 dark:text-white mb-5">Monthly Activity (Users vs Posts)</h2>
      <div className="flex items-end gap-3">
        {BAR_DATA.map(({ month, users, posts }) => (
          <div key={month} className="flex-1 text-center">
            <div className="flex gap-1 items-end">
              <Bar value={users} color="bg-blue-400" />
              <Bar value={posts} color="bg-green-400" />
            </div>
            <p className="text-[11px] text-gray-500 mt-1">{month}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-4 mt-4 text-xs text-gray-500">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-blue-400 inline-block" />New Users</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-green-400 inline-block" />New Posts</span>
      </div>
    </div>

    {/* Dept breakdown */}
    <div className="card p-6">
      <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Top Active Departments</h2>
      <div className="space-y-3">
        {[
          { dept: 'Computer Science & Eng', pct: 82 },
          { dept: 'Physics',                pct: 65 },
          { dept: 'Economics',              pct: 54 },
          { dept: 'Chemistry',              pct: 47 },
          { dept: 'Biomedical Research',    pct: 40 },
        ].map(({ dept, pct }) => (
          <div key={dept}>
            <div className="flex justify-between text-sm text-gray-700 dark:text-gray-300 mb-1">
              <span>{dept}</span><span className="font-medium">{pct}%</span>
            </div>
            <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-primary-500 rounded-full" style={{ width: `${pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default PlatformAnalytics;
