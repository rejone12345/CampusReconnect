import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ChevronLeft, Check, Trash2, Shield, Users } from 'lucide-react';
import { updateCommunity } from '../../store/slices/communitySlice';
import { mockUsers, departments } from '../../utils/mockData';
import toast from 'react-hot-toast';

const ManageCommunity = () => {
  const { id }        = useParams();
  const dispatch      = useDispatch();
  const communities   = useSelector((s) => s.communities.items);
  const community     = communities.find((c) => c.id === id) || communities[0];
  const [tab, setTab] = useState('Info');
  const [pendingRequests] = useState([mockUsers[1]]);
  const [removedPosts, setRemovedPosts] = useState([]);

  const [form, setForm] = useState({ name: community?.name ?? '', description: community?.description ?? '', department: community?.department ?? '' });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const saveInfo = () => {
    dispatch(updateCommunity({ id: community.id, changes: form }));
    toast.success('Community updated!');
  };

  const approveRequest = (userId) => toast.success(`Request from ${mockUsers.find((u) => u.id === userId)?.name} approved!`);
  const removePost = (postId) => { setRemovedPosts((p) => [...p, postId]); toast.success('Post removed from community.'); };

  if (!community) return <div className="card p-16 text-center text-gray-500">Community not found.</div>;

  return (
    <div className="max-w-3xl">
      <Link to={`/communities/${community.id}`} className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 mb-4">
        <ChevronLeft size={15} /> Back to Community
      </Link>
      <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Manage: {community.name}</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">{community.department}</p>

      {/* Tabs */}
      <div className="card mb-5">
        <div className="flex border-b border-gray-200 dark:border-gray-800 px-4">
          {['Info', 'Requests', 'Posts'].map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`tab-item ${tab === t ? 'tab-item-active' : ''}`}>{t}</button>
          ))}
        </div>

        {/* Tab: Info */}
        {tab === 'Info' && (
          <div className="p-6 space-y-4">
            <div>
              <label className="label">Community Name</label>
              <input className="input w-full" value={form.name} onChange={(e) => set('name', e.target.value)} />
            </div>
            <div>
              <label className="label">Description</label>
              <textarea className="input w-full" rows={4} value={form.description} onChange={(e) => set('description', e.target.value)} />
            </div>
            <div>
              <label className="label">Department</label>
              <select className="input w-full" value={form.department} onChange={(e) => set('department', e.target.value)}>
                {departments.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <button onClick={saveInfo} className="btn-primary">Save Changes</button>
          </div>
        )}

        {/* Tab: Requests */}
        {tab === 'Requests' && (
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Users size={16} className="text-gray-400" />
              <span className="font-semibold text-sm text-gray-900 dark:text-white">Pending Join Requests</span>
              <span className="badge-amber">{pendingRequests.length}</span>
            </div>
            {pendingRequests.length === 0 ? (
              <p className="text-sm text-gray-500">No pending requests.</p>
            ) : (
              <div className="space-y-3">
                {pendingRequests.map((u) => (
                  <div key={u.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <img src={u.avatar} alt="" className="avatar-md" />
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-gray-900 dark:text-white">{u.name}</p>
                      <p className="text-xs text-gray-500">{u.department}</p>
                    </div>
                    <button onClick={() => approveRequest(u.id)} className="btn bg-green-50 dark:bg-green-900/20 text-green-600 text-sm flex items-center gap-1"><Check size={14} />Approve</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab: Posts */}
        {tab === 'Posts' && (
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Shield size={16} className="text-gray-400" />
              <span className="font-semibold text-sm text-gray-900 dark:text-white">Moderation — Recent Posts</span>
            </div>
            <div className="space-y-3">
              {['post1', 'post2', 'post3'].filter((p) => !removedPosts.includes(p)).map((pid) => (
                <div key={pid} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Sample Post #{pid}</p>
                    <p className="text-xs text-gray-500">Posted 2 days ago</p>
                  </div>
                  <button onClick={() => removePost(pid)} className="btn bg-red-50 dark:bg-red-900/20 text-red-600 text-sm flex items-center gap-1"><Trash2 size={13} />Remove</button>
                </div>
              ))}
              {removedPosts.length === 3 && <p className="text-sm text-gray-500 text-center py-4">No posts remaining.</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageCommunity;
