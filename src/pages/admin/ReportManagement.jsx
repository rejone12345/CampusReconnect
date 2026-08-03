import React, { useState } from 'react';
import { Flag, CheckCircle, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_REPORTS = [
  { id: 'r1', type: 'Post',    content: 'Inappropriate content in research post',   reporter: 'Nadia Rahman',   status: 'open',     time: '2h ago' },
  { id: 'r2', type: 'Comment', content: 'Spam detected in community discussion',     reporter: 'Dr. Arif',       status: 'open',     time: '5h ago' },
  { id: 'r3', type: 'User',    content: 'Fake faculty profile with false credentials', reporter: 'Admin Bot',   status: 'resolved', time: '1d ago' },
  { id: 'r4', type: 'Post',    content: 'Plagiarized research abstract',             reporter: 'Prof. Kamal',    status: 'open',     time: '2d ago' },
];

const ReportManagement = () => {
  const [reports, setReports] = useState(MOCK_REPORTS);
  const [filter, setFilter]   = useState('all');

  const resolve = (id) => { setReports((r) => r.map((x) => x.id === id ? { ...x, status: 'resolved' } : x)); toast.success('Report resolved.'); };
  const remove  = (id) => { setReports((r) => r.filter((x) => x.id !== id)); toast.success('Report dismissed.'); };

  const filtered = filter === 'all' ? reports : reports.filter((r) => r.status === filter);

  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Report Management</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">{reports.filter((r) => r.status === 'open').length} open reports</p>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-5">
        {['all', 'open', 'resolved'].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${filter === f ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>{f}</button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((r) => (
          <div key={r.id} className="card p-4 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${r.status === 'resolved' ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'}`}>
              <Flag size={16} className={r.status === 'resolved' ? 'text-green-600' : 'text-red-600'} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="badge-gray text-xs">{r.type}</span>
                <span className={`badge text-xs ${r.status === 'resolved' ? 'badge-green' : 'badge-red'}`}>{r.status}</span>
              </div>
              <p className="text-sm font-medium text-gray-900 dark:text-white mt-1">{r.content}</p>
              <p className="text-xs text-gray-500 mt-0.5">Reported by {r.reporter} · {r.time}</p>
            </div>
            {r.status === 'open' && (
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => resolve(r.id)} className="btn bg-green-50 dark:bg-green-900/20 text-green-600 text-xs flex items-center gap-1"><CheckCircle size={13} />Resolve</button>
                <button onClick={() => remove(r.id)} className="btn bg-red-50 dark:bg-red-900/20 text-red-600 text-xs flex items-center gap-1"><Trash2 size={13} />Dismiss</button>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && <div className="card p-16 text-center text-gray-500">No reports found.</div>}
      </div>
    </div>
  );
};

export default ReportManagement;
