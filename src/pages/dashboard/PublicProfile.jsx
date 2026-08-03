import React, { useState, useCallback } from 'react';
import { useParams }        from 'react-router-dom';
import { MapPin, UserPlus, MessageCircle, Shield, BookOpen, Star } from 'lucide-react';
import { mockUsers }        from '../../utils/mockData';
import { useSelector }      from 'react-redux';
import { selectPosts }      from '../../store/slices/postSlice';
import PostCard             from '../../components/post/PostCard';
import EmptyState           from '../../components/ui/EmptyState';
import { formatNumber }     from '../../utils/helpers';
import toast                from 'react-hot-toast';

const PublicProfile = () => {
  const { id }     = useParams();
  const allPosts   = useSelector(selectPosts);
  const profile    = mockUsers.find((u) => u.id === id) ?? mockUsers[0];
  const [following, setFollowing] = useState(false);

  const handleFollow = useCallback(() => {
    setFollowing((p) => !p);
    toast.success(following ? 'Unfollowed' : `Following ${profile.name.split(' ')[0]}!`);
  }, [following, profile.name]);

  const userPosts = allPosts.filter((p) => p.author.id === profile.id);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Cover + Avatar header */}
      <div className="card overflow-hidden mb-5">
        <div className="h-40 bg-gradient-to-r from-du-navy to-primary-700 relative" role="img" aria-label="Cover photo">
          {profile.coverPhoto && (
            <img src={profile.coverPhoto} alt="" aria-hidden="true" className="w-full h-full object-cover opacity-60" loading="lazy" />
          )}
        </div>
        <div className="px-5 pb-5">
          <div className="flex items-end justify-between -mt-12 mb-4 flex-wrap gap-2">
            <img
              src={profile.avatar}
              alt={`${profile.name}'s avatar`}
              className="w-24 h-24 rounded-2xl ring-4 ring-white dark:ring-gray-900 object-cover"
              loading="lazy"
            />
            <div className="flex gap-2 mb-2">
              <button
                onClick={handleFollow}
                aria-pressed={following}
                aria-label={following ? `Unfollow ${profile.name}` : `Follow ${profile.name}`}
                className={following ? 'btn-secondary flex items-center gap-1.5' : 'btn-primary flex items-center gap-1.5'}
              >
                <UserPlus size={14} aria-hidden="true" /> {following ? 'Following' : 'Follow'}
              </button>
              <button className="btn-secondary flex items-center gap-1.5" aria-label={`Message ${profile.name}`}>
                <MessageCircle size={14} aria-hidden="true" /> Message
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl font-extrabold text-gray-900 dark:text-white">{profile.name}</h1>
            {profile.isVerified && (
              <span className="badge-blue flex items-center gap-1"><Shield size={10} /> Verified Faculty</span>
            )}
          </div>
          <p className="text-sm text-primary-600 dark:text-primary-400 font-medium capitalize mt-0.5">{profile.role} · {profile.department}</p>
          {profile.bio && <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 max-w-2xl leading-relaxed">{profile.bio}</p>}
          <span className="flex items-center gap-1 text-xs text-gray-400 mt-2"><MapPin size={12} /> University of Dhaka</span>

          {/* Stats */}
          <div className="flex gap-6 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
            {[['Publications', profile.publications], ['Citations', formatNumber(profile.citations)], ['h-index', profile.hIndex], ['Followers', formatNumber(profile.followers)]].map(([l, v]) => (
              <div key={l} className="text-center">
                <p className="text-lg font-extrabold text-gray-900 dark:text-white">{v}</p>
                <p className="text-xs text-gray-400">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Left: About */}
        <div className="space-y-4">
          {profile.researchInterests?.length > 0 && (
            <div className="card p-5">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2"><BookOpen size={14} className="text-primary-600" /> Research Interests</h3>
              <div className="flex flex-wrap gap-1.5">{profile.researchInterests.map((r) => <span key={r} className="badge-blue text-xs">{r}</span>)}</div>
            </div>
          )}
          {profile.skills?.length > 0 && (
            <div className="card p-5">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2"><Star size={14} className="text-amber-500" /> Skills</h3>
              <div className="flex flex-wrap gap-1.5">{profile.skills.map((s) => <span key={s} className="badge-gray text-xs">{s}</span>)}</div>
            </div>
          )}
        </div>

        {/* Right: Posts */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-base font-bold text-gray-900 dark:text-white">
            Research Posts ({userPosts.length})
          </h2>
          {userPosts.length === 0
            ? <EmptyState title="No posts yet" subtitle="This researcher hasn't posted anything yet." icon="📝" />
            : userPosts.map((p) => <PostCard key={p.id} post={p} />)}
        </div>
      </div>
    </div>
  );
};

export default PublicProfile;
