import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Users, Tag, Settings, ChevronLeft } from 'lucide-react';
import { toggleJoin } from '../../store/slices/communitySlice';
import PostCard from '../../components/post/PostCard';
import { mockUsers } from '../../utils/mockData';
import useAuth from '../../hooks/useAuth';

const TABS = ['About', 'Posts', 'Members'];

const CommunityDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { user } = useAuth();
  const communities = useSelector((s) => s.communities.items);
  const posts       = useSelector((s) => s.posts.items);
  const community   = communities.find((c) => c.id === id) || communities[0];
  const [tab, setTab] = useState('About');

  if (!community) return <div className="card p-16 text-center text-gray-500">Community not found.</div>;

  const isMember  = community.members?.includes(user?.id);
  const isManager = user?.role === 'admin' || user?.role === 'faculty';
  const commPosts = posts.filter((p) => p.department === community.department);

  return (
    <div className="max-w-4xl">
      <Link to="/communities" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 mb-4">
        <ChevronLeft size={15} /> Back to Communities
      </Link>

      {/* Cover */}
      <div className="card overflow-hidden mb-6">
        <div className="h-36 bg-gradient-to-r from-primary-700 via-du-blue to-violet-600" />
        <div className="p-5 flex flex-col sm:flex-row sm:items-end gap-4 -mt-8">
          <div className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-900 shadow-lg flex items-center justify-center text-3xl border-4 border-white dark:border-gray-900">
            {community.icon}
          </div>
          <div className="flex-1 sm:pb-1">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">{community.name}</h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              <span>{community.department}</span>
              <span className="flex items-center gap-1"><Users size={13} />{community.membersCount} members</span>
            </div>
          </div>
          <div className="flex gap-2 sm:self-end">
            {isManager && (
              <Link to={`/communities/${community.id}/manage`} className="btn bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 flex items-center gap-2">
                <Settings size={14} /> Manage
              </Link>
            )}
            <button onClick={() => dispatch(toggleJoin(community.id))} className={isMember ? 'btn bg-red-50 dark:bg-red-900/20 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30' : 'btn-primary'}>
              {isMember ? 'Leave' : 'Join'}
            </button>
          </div>
        </div>
        {/* Tabs */}
        <div className="flex border-t border-gray-200 dark:border-gray-800 px-5">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`tab-item ${tab === t ? 'tab-item-active' : ''}`}>{t}</button>
          ))}
        </div>
      </div>

      {/* Content */}
      {tab === 'About' && (
        <div className="card p-6 space-y-4">
          <h2 className="font-semibold text-gray-900 dark:text-white">About</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{community.description}</p>
          <div>
            <p className="text-xs text-gray-400 uppercase font-semibold mb-2">Focus Areas</p>
            <div className="flex flex-wrap gap-2">
              {community.tags?.map((tag) => (
                <span key={tag} className="badge-blue flex items-center gap-1"><Tag size={11} />{tag}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'Posts' && (
        <div className="space-y-4">
          {commPosts.length === 0
            ? <div className="card p-12 text-center text-gray-500">No posts yet.</div>
            : commPosts.map((p) => <PostCard key={p.id} post={p} />)}
        </div>
      )}

      {tab === 'Members' && (
        <div className="card p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {mockUsers.map((u) => (
            <Link key={u.id} to={`/profile/${u.id}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <img src={u.avatar} alt="" className="avatar-md" />
              <div>
                <p className="font-semibold text-sm text-gray-900 dark:text-white">{u.name}</p>
                <p className="text-xs text-gray-500">{u.department}</p>
              </div>
              <span className={`ml-auto badge ${u.role === 'faculty' ? 'badge-blue' : 'badge-green'}`}>{u.role}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommunityDetails;
