import React, { useState, useCallback, memo } from 'react';
import { Link }            from 'react-router-dom';
import { useDispatch }     from 'react-redux';
import {
  ThumbsUp, ThumbsDown, MessageSquare, Bookmark,
  Share2, MoreHorizontal, Sparkles, Users, Tag,
} from 'lucide-react';
import { toggleLike, toggleBookmark }  from '../../store/slices/postSlice';
import { timeAgo, truncate, formatNumber } from '../../utils/helpers';
import AISummaryModal  from '../ui/AISummaryModal';
import toast           from 'react-hot-toast';

/**
 * PostCard — main research post card for the home feed.
 * Wrapped in React.memo to prevent unnecessary re-renders.
 */
const PostCard = memo(({ post }) => {
  const dispatch = useDispatch();
  const [showAI, setShowAI] = useState(false);

  const handleShare = useCallback(() => {
    navigator.clipboard?.writeText(window.location.origin + `/post/${post.id}`);
    toast.success('Link copied to clipboard!');
  }, [post.id]);

  const handleLike     = useCallback(() => dispatch(toggleLike(post.id)),     [dispatch, post.id]);
  const handleBookmark = useCallback(() => {
    dispatch(toggleBookmark(post.id));
    toast.success(post.isBookmarked ? 'Removed from saved' : 'Saved!');
  }, [dispatch, post.id, post.isBookmarked]);

  return (
    <>
      <article
        className="card p-5 animate-fade-in hover:shadow-md transition-shadow duration-200"
        aria-label={`Post by ${post.author.name}: ${post.title}`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <Link to={`/profile/${post.author.id}`} aria-label={`View ${post.author.name}'s profile`}>
              <img
                src={post.author.avatar}
                alt={`${post.author.name}'s avatar`}
                className="avatar-md"
                loading="lazy"
              />
            </Link>
            <div>
              <div className="flex items-center gap-1.5">
                <Link
                  to={`/profile/${post.author.id}`}
                  className="text-sm font-semibold text-gray-900 dark:text-white hover:text-primary-700 dark:hover:text-primary-400 transition-colors"
                >
                  {post.author.name}
                </Link>
                {post.author.isVerified && (
                  <span
                    className="w-4 h-4 bg-primary-600 rounded-full flex items-center justify-center"
                    title="Verified Faculty"
                    aria-label="Verified Faculty"
                  >
                    <svg className="w-2.5 h-2.5 text-white" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414L8.414 15l-4.121-4.121a1 1 0 011.414-1.414L8.414 12.172l6.879-6.879a1 1 0 011.414 0z"/></svg>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                <span>{post.author.department}</span>
                <span>·</span>
                <span>{timeAgo(post.createdAt)}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {post.type === 'collaboration' && (
              <span className="badge-green flex items-center gap-1" aria-label="Open for collaboration">
                <Users size={10} aria-hidden="true" /> Seeking Collaborators
              </span>
            )}
            <button className="btn-icon text-gray-400" aria-label="More options" aria-haspopup="true">
              <MoreHorizontal size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-base font-bold text-gray-900 dark:text-white mb-2 leading-snug hover:text-primary-700 dark:hover:text-primary-400 cursor-pointer transition-colors">
          {post.title}
        </h2>

        {/* Content preview */}
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
          {truncate(post.content, 200)}
        </p>

        {/* AI Summary badge */}
        {post.aiSummary && (
          <button
            onClick={() => setShowAI(true)}
            aria-label="View AI summary"
            className="flex items-start gap-2 w-full text-left bg-gradient-to-r from-violet-50 to-blue-50 dark:from-violet-900/20 dark:to-blue-900/20 border border-violet-200 dark:border-violet-700/40 rounded-lg px-3 py-2.5 mb-3 hover:from-violet-100 hover:to-blue-100 dark:hover:from-violet-900/30 dark:hover:to-blue-900/30 transition-colors group"
          >
            <Sparkles size={15} aria-hidden="true" className="text-violet-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
            <span className="text-xs text-violet-700 dark:text-violet-300 leading-relaxed">
              <span className="font-semibold">AI Summary:</span> {post.aiSummary}
            </span>
          </button>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {post.tags.map((tag) => (
            <span key={tag} className="badge-blue flex items-center gap-1 cursor-pointer hover:bg-primary-200 dark:hover:bg-primary-800/50 transition-colors">
              <Tag size={9} /> {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-1">
            {/* Like */}
            <button
              onClick={handleLike}
              aria-pressed={post.isLiked}
              aria-label={`${post.isLiked ? 'Unlike' : 'Like'} post — ${formatNumber(post.likes)} likes`}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
                ${post.isLiked
                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400'
                  : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'}`}
            >
              <ThumbsUp size={15} aria-hidden="true" className={post.isLiked ? 'fill-current' : ''} />
              <span aria-hidden="true">{formatNumber(post.likes)}</span>
            </button>

            {/* Dislike */}
            <button
              aria-label={`Dislike — ${post.dislikes} dislikes`}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
            >
              <ThumbsDown size={15} aria-hidden="true" />
              <span aria-hidden="true">{post.dislikes}</span>
            </button>

            {/* Comment */}
            <button
              aria-label={`${post.comments} comments`}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
            >
              <MessageSquare size={15} aria-hidden="true" />
              <span aria-hidden="true">{post.comments}</span>
            </button>
          </div>

          <div className="flex items-center gap-1">
            {/* Bookmark */}
            <button
              onClick={handleBookmark}
              aria-pressed={post.isBookmarked}
              aria-label={post.isBookmarked ? 'Remove bookmark' : 'Bookmark post'}
              className={`btn-icon ${post.isBookmarked ? 'text-primary-600 dark:text-primary-400' : ''}`}
            >
              <Bookmark size={16} aria-hidden="true" className={post.isBookmarked ? 'fill-current' : ''} />
            </button>

            {/* Share */}
            <button onClick={handleShare} className="btn-icon" aria-label="Copy post link">
              <Share2 size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>

      {showAI && <AISummaryModal post={post} onClose={() => setShowAI(false)} />}
    </>
  );
});

PostCard.displayName = 'PostCard';

export default PostCard;
