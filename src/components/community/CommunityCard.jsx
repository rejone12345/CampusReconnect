import React, { useCallback, memo } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Users, BookOpen, ShieldCheck } from 'lucide-react';
import { toggleJoin }   from '../../store/slices/communitySlice';
import { formatNumber } from '../../utils/helpers';
import toast from 'react-hot-toast';

const CommunityCard = memo(({ community: c }) => {
  const dispatch = useDispatch();

  const handleJoin = useCallback((e) => {
    e.preventDefault();
    dispatch(toggleJoin(c.id));
    toast.success(c.isJoined ? `Left ${c.name}` : `Joined ${c.name}!`);
  }, [dispatch, c.id, c.isJoined, c.name]);

  return (
    <Link
      to={`/communities/${c.id}`}
      className="card block hover:shadow-md transition-shadow duration-200 overflow-hidden group"
      aria-label={`${c.name} community — ${c.members} members`}
    >
      {/* Cover */}
      <div className="relative h-24 bg-gradient-to-r from-primary-800 to-primary-600 overflow-hidden">
        {c.coverPhoto && (
          <img src={c.coverPhoto} alt="" aria-hidden="true" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-300" loading="lazy" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" aria-hidden="true" />
        <span className="absolute bottom-2 left-3 text-2xl" aria-hidden="true">{c.icon}</span>
        {c.isFacultyLed && (
          <span className="absolute top-2 right-2 badge-blue flex items-center gap-1 text-[11px]" aria-label="Faculty led community">
            <ShieldCheck size={10} aria-hidden="true" /> Faculty Led
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1 line-clamp-1 group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">
          {c.name}
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2 leading-relaxed">
          {c.description}
        </p>

        <div className="flex items-center gap-3 mb-3 text-xs text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1"><Users size={12} /> {formatNumber(c.members)} members</span>
          <span className="flex items-center gap-1"><BookOpen size={12} /> {c.posts} posts</span>
        </div>

        <button
          onClick={handleJoin}
          aria-pressed={c.isJoined}
          aria-label={c.isJoined ? `Leave ${c.name}` : `Join ${c.name}`}
          className={`w-full text-sm font-medium py-2 rounded-lg transition-colors min-h-[36px] ${
            c.isJoined
              ? 'bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-red-900/20 dark:hover:text-red-400'
              : 'btn-primary py-2'}`}
        >
          {c.isJoined ? 'Joined ✓' : 'Join Community'}
        </button>
      </div>
    </Link>
  );
});

CommunityCard.displayName = 'CommunityCard';

export default CommunityCard;
