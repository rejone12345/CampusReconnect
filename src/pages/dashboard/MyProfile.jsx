import React, { useState } from 'react';
import { Link }             from 'react-router-dom';
import {
  MapPin, Calendar, Edit2, BookOpen, Star, Quote, Users,
  Award, Bookmark, FileText, ExternalLink,
} from 'lucide-react';
import useAuth          from '../../hooks/useAuth';
import { useSelector }  from 'react-redux';
import { selectPosts }  from '../../store/slices/postSlice';
import PostCard         from '../../components/post/PostCard';
import SkeletonProfile  from '../../components/ui/SkeletonProfile';
import EmptyState       from '../../components/ui/EmptyState';
import { formatDate, formatNumber } from '../../utils/helpers';

const TABS = ['Posts', 'Saved', 'About'];

const MyProfile = () => {
  const { user, loading }  = useAuth();
  const allPosts  = useSelector(selectPosts);
  const [tab, setTab] = useState('Posts');

  const myPosts   = allPosts.filter((p) => p.author.id === user?.id);
  const savedPosts = allPosts.filter((p) => p.isBookmarked);

  // Show skeleton while auth is resolving
  if (loading || !user) return <SkeletonProfile />;

  const stats = [
    { label: 'Posts',       value: formatNumber(user?.publications ?? myPosts.length) },
    { label: 'Followers',   value: formatNumber(user?.followers ?? 0) },
    { label: 'Following',   value: formatNumber(user?.following ?? 0) },
    { label: 'h-index',     value: user?.hIndex    ?? 0 },
    { label: 'Citations',   value: formatNumber(user?.citations  ?? 0) },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Cover + Avatar */}
      <div className="card overflow-hidden mb-5">
        <div className="h-36 sm:h-48 bg-gradient-to-r from-du-navy to-primary-700 relative" role="img" aria-label="Cover photo">
          {user?.coverPhoto && (
            <img src={user.coverPhoto} alt="Cover" className="w-full h-full object-cover opacity-70" loading="lazy" />
          )}
        </div>
        <div className="px-5 pb-5">
          <div className="flex items-end justify-between -mt-12 sm:-mt-16 mb-4">
            <div className="relative">
              <img
                src={user?.avatar ?? `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`}
                alt={`${user?.name}'s avatar`}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl ring-4 ring-white dark:ring-gray-900 object-cover"
                loading="lazy"
              />
              {user?.isVerified && (
                <span className="absolute bottom-1 right-1 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center ring-2 ring-white dark:ring-gray-900">
                  <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414L8.414 15l-4.121-4.121a1 1 0 011.414-1.414L8.414 12.172l6.879-6.879a1 1 0 011.414 0z"/></svg>
                </span>
              )}
            </div>
            <Link to="/profile/edit" className="btn-secondary flex items-center gap-1.5 mb-2">
              <Edit2 size={14} /> Edit Profile
            </Link>
          </div>

          <h1 className="text-xl font-extrabold text-gray-900 dark:text-white">{user?.name}</h1>
          <p className="text-sm text-primary-600 dark:text-primary-400 font-medium capitalize mt-0.5">{user?.role} · {user?.department}</p>
          {user?.bio && <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed max-w-2xl">{user?.bio}</p>}

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-xs text-gray-400">
            <span className="flex items-center gap-1"><MapPin size={12} /> University of Dhaka</span>
            <span className="flex items-center gap-1"><Calendar size={12} /> Joined {user?.joinedAt ? formatDate(user.joinedAt) : 'recently'}</span>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 mt-5 pt-4 border-t border-gray-100 dark:border-gray-800">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-lg font-extrabold text-gray-900 dark:text-white">{s.value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills & Research Interests */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        {user?.researchInterests?.length > 0 && (
          <div className="card p-5">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2"><BookOpen size={15} className="text-primary-600" /> Research Interests</h3>
            <div className="flex flex-wrap gap-2">
              {user.researchInterests.map((r) => <span key={r} className="badge-blue">{r}</span>)}
            </div>
          </div>
        )}
        {user?.skills?.length > 0 && (
          <div className="card p-5">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2"><Star size={15} className="text-amber-500" /> Skills & Tools</h3>
            <div className="flex flex-wrap gap-2">
              {user.skills.map((s) => <span key={s} className="badge-gray">{s}</span>)}
            </div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="card overflow-hidden">
        <div
          className="flex border-b border-gray-100 dark:border-gray-800 px-2"
          role="tablist"
          aria-label="Profile sections"
        >
          {TABS.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              aria-controls={`tabpanel-${t}`}
              id={`tab-${t}`}
              onClick={() => setTab(t)}
              className={tab === t ? 'tab-item-active' : 'tab-item'}
            >
              {t === 'Posts' && <FileText size={14} aria-hidden="true" className="inline mr-1.5" />}
              {t === 'Saved' && <Bookmark size={14} aria-hidden="true" className="inline mr-1.5" />}
              {t === 'About' && <Users    size={14} aria-hidden="true" className="inline mr-1.5" />}
              {t}
            </button>
          ))}
        </div>

        <div className="p-4">
          {tab === 'Posts' && (
            <div
              role="tabpanel"
              id="tabpanel-Posts"
              aria-labelledby="tab-Posts"
              className="space-y-4"
            >
              {myPosts.length === 0
                ? <EmptyState title="No posts yet" subtitle="Share your first research!" icon="✍️" />
                : myPosts.map((p) => <PostCard key={p.id} post={p} />)}
            </div>
          )}
          {tab === 'Saved' && (
            <div
              role="tabpanel"
              id="tabpanel-Saved"
              aria-labelledby="tab-Saved"
              className="space-y-4"
            >
              {savedPosts.length === 0
                ? <EmptyState title="Nothing saved yet" subtitle="Bookmark posts to find them here." icon="🔖" />
                : savedPosts.map((p) => <PostCard key={p.id} post={p} />)}
            </div>
          )}
          {tab === 'About' && (
            <div
              role="tabpanel"
              id="tabpanel-About"
              aria-labelledby="tab-About"
              className="space-y-5 py-2"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { icon: Award,    label: 'h-index',     value: user?.hIndex ?? 'N/A' },
                  { icon: Quote,    label: 'Citations',   value: formatNumber(user?.citations ?? 0) },
                  { icon: FileText, label: 'Publications', value: user?.publications ?? 0 },
                  { icon: Users,    label: 'Followers',   value: formatNumber(user?.followers ?? 0) },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 text-center">
                    <Icon size={18} className="mx-auto mb-2 text-primary-600 dark:text-primary-400" />
                    <p className="text-xl font-extrabold text-gray-900 dark:text-white">{value}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
                  </div>
                ))}
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Department</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{user?.department}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
