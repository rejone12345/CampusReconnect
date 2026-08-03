import React, { useState, useCallback, useMemo } from 'react';
import { useSelector, useDispatch }     from 'react-redux';
import { PenSquare, SlidersHorizontal, ChevronDown, Sparkles } from 'lucide-react';
import { selectPosts, selectFilters, setFilters } from '../../store/slices/postSlice';
import PostCard          from '../../components/post/PostCard';
import SkeletonCard      from '../../components/ui/SkeletonCard';
import PostCreateModal   from '../../components/post/PostCreateModal';
import AIResearchSidebar from '../../components/ui/AIResearchSidebar';
import EmptyState        from '../../components/ui/EmptyState';
import useAuth           from '../../hooks/useAuth';
import useDebounce       from '../../hooks/useDebounce';
import useIntersection   from '../../hooks/useIntersection';
import { departments, researchTags } from '../../utils/mockData';

const HomeFeed = () => {
  const dispatch  = useDispatch();
  const posts     = useSelector(selectPosts);
  const filters   = useSelector(selectFilters);
  const { user }  = useAuth();

  const [showCreate,  setShowCreate]  = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  // Local tag search query debounced for search-as-you-type
  const [tagSearch, setTagSearch] = useState(filters.tag ?? '');
  const debouncedTag = useDebounce(tagSearch, 300);

  // Sentinel ref for infinite-scroll trigger
  const [sentinelRef, isSentinelVisible] = useIntersection({ threshold: 0.1 });

  // Filtered posts — memoized so it only recomputes when inputs change
  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const tagMatch  = !debouncedTag || p.tags.some((t) => t.toLowerCase().includes(debouncedTag.toLowerCase()));
      const deptMatch = !filters.department || filters.department === 'All Departments' || p.department === filters.department;
      return tagMatch && deptMatch;
    });
  }, [posts, debouncedTag, filters.department]);

  const handleLoadMore = useCallback(async () => {
    if (loadingMore) return;
    setLoadingMore(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoadingMore(false);
  }, [loadingMore]);

  // Trigger load-more when sentinel enters viewport
  React.useEffect(() => {
    if (isSentinelVisible && filtered.length > 0 && !loadingMore) {
      handleLoadMore();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSentinelVisible]);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
        {/* ─── Main Feed ─────────────────────────────────────── */}
        <div className="min-w-0">
          {/* Create Post prompt */}
          <div className="card p-4 mb-5 flex items-center gap-3">
            <img
              src={user?.avatar}
              alt={`${user?.name}'s avatar`}
              className="avatar-md flex-shrink-0"
              loading="lazy"
            />
            <button
              onClick={() => setShowCreate(true)}
              className="flex-1 text-left px-4 py-2.5 text-sm text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Create a new post"
            >
              What are you researching, {user?.name?.split(' ')[0]}?
            </button>
            <button onClick={() => setShowCreate(true)} className="btn-primary flex-shrink-0" aria-label="Create post">
              <PenSquare size={15} aria-hidden="true" /> Post
            </button>
          </div>

          {/* Filter bar */}
          <div className="card p-3 mb-5" role="search" aria-label="Filter posts">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setShowFilters((p) => !p)}
                aria-expanded={showFilters}
                aria-controls="filter-panel"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  showFilters ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400' : 'btn-ghost'
                }`}
              >
                <SlidersHorizontal size={14} aria-hidden="true" /> Filters
                <ChevronDown size={13} aria-hidden="true" className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>

              {/* Quick tag pills */}
              {['All', ...researchTags.slice(0, 5)].map((tag) => (
                <button
                  key={tag}
                  onClick={() => {
                    const newTag = tag === 'All' ? '' : tag;
                    setTagSearch(newTag);
                    dispatch(setFilters({ tag: newTag }));
                  }}
                  aria-pressed={(tag === 'All' && !debouncedTag) || debouncedTag === tag}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    (tag === 'All' && !debouncedTag) || debouncedTag === tag
                      ? 'bg-primary-700 text-white'
                      : 'badge-gray hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Expanded filters */}
            {showFilters && (
              <div
                id="filter-panel"
                className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800 grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                <div>
                  <label htmlFor="dept-filter" className="label text-xs">Department</label>
                  <select
                    id="dept-filter"
                    className="input text-sm"
                    value={filters.department}
                    onChange={(e) => dispatch(setFilters({ department: e.target.value }))}
                  >
                    {departments.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="sort-filter" className="label text-xs">Sort By</label>
                  <select
                    id="sort-filter"
                    className="input text-sm"
                    value={filters.sort}
                    onChange={(e) => dispatch(setFilters({ sort: e.target.value }))}
                  >
                    <option value="latest">Latest</option>
                    <option value="trending">Trending</option>
                    <option value="most_liked">Most Liked</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Posts */}
          <div className="space-y-4" aria-live="polite" aria-label="Posts feed">
            {filtered.length === 0 ? (
              <EmptyState
                title="No posts found"
                subtitle="Try adjusting your filters or be the first to post!"
                icon="🔍"
              />
            ) : (
              filtered.map((post) => <PostCard key={post.id} post={post} />)
            )}

            {/* Skeleton loaders while loading more */}
            {loadingMore && (
              <>
                <SkeletonCard />
                <SkeletonCard />
              </>
            )}

            {/* Infinite scroll sentinel */}
            {filtered.length > 0 && (
              <div ref={sentinelRef} className="h-4" aria-hidden="true" />
            )}
          </div>
        </div>

        {/* ─── Right Sidebar ─────────────────────────────────── */}
        <div className="hidden xl:block">
          <AIResearchSidebar />
        </div>
      </div>

      {showCreate && <PostCreateModal onClose={() => setShowCreate(false)} />}
    </div>
  );
};

export default HomeFeed;
