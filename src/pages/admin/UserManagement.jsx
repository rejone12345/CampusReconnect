import React, { useState } from 'react';
import { Search, Ban, CheckCircle } from 'lucide-react';
import { mockUsers } from '../../utils/mockData';
import toast from 'react-hot-toast';

const UserManagement = () => {
  const [search, setSearch]   = useState('');
  const [banned, setBanned]   = useState([]);
  const [roleFilter, setRole] = useState('');

  const users = mockUsers.filter((u) => {
    const matchSearch = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole   = !roleFilter || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const toggleBan = (id) => {
    if (banned.includes(id)) {
      setBanned((b) => b.filter((x) => x !== id));
      toast.success('User unbanned.');
    } else {
      setBanned((b) => [...b, id]);
      toast.success('User banned.');
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-6">User Management</h1>

      {/* Filters */}
      <div className="card p-4 mb-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input className="input pl-9 w-full" placeholder="Search users…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="input sm:w-40" value={roleFilter} onChange={(e) => setRole(e.target.value)}>
          <option value="">All Roles</option>
          <option value="student">Student</option>
          <option value="faculty">Faculty</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <tr>
              {['User', 'Department', 'Role', 'Status', 'Action'].map((h) => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <img src={u.avatar} alt="" className="avatar-sm" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{u.name}</p>
                      <p className="text-xs text-gray-500">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-gray-600 dark:text-gray-300">{u.department}</td>
                <td className="px-5 py-3">
                  <span className={`badge ${u.role === 'faculty' ? 'badge-blue' : u.role === 'admin' ? 'badge-purple' : 'badge-green'}`}>{u.role}</span>
                </td>
                <td className="px-5 py-3">
                  {banned.includes(u.id)
                    ? <span className="badge-red">Banned</span>
                    : <span className="badge-green">Active</span>}
                </td>
                <td className="px-5 py-3">
                  <button onClick={() => toggleBan(u.id)} className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${banned.includes(u.id) ? 'bg-green-50 dark:bg-green-900/20 text-green-600 hover:bg-green-100' : 'bg-red-50 dark:bg-red-900/20 text-red-600 hover:bg-red-100'}`}>
                    {banned.includes(u.id) ? <><CheckCircle size={13} />Unban</> : <><Ban size={13} />Ban</>}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && <p className="text-center text-gray-500 py-12">No users found.</p>}
      </div>
    </div>
  );
};

export default UserManagement;
