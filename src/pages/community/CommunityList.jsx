import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Search, Plus } from 'lucide-react';
import CommunityCard     from '../../components/community/CommunityCard';
import SkeletonCommunity from '../../components/ui/SkeletonCommunity';
import EmptyState        from '../../components/ui/EmptyState';
import { departments }   from '../../utils/mockData';
import useAuth           from '../../hooks/useAuth';
import useDebounce       from '../../hooks/useDebounce';

const CommunityList = () => {
  const { user } = useAuth();
  const communities = useSelector((s) => s.communities.items);
  const isLoading   = useSelector((s) => s.communities.loading ?? false);

  const [search, setSearch] = useState('');
  const [dept, setDept]     = useState('');
  const debouncedSearch     = useDebounce(search, 250);

  const filtered = useMemo(() => {
    return communities.filter((c) => {
      const matchSearch =
        !debouncedSearch ||
        c.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        c.description.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchDept = !dept || c.department === dept;
      return matchSearch && matchDept;
    });
  }, [communities, debouncedSearch, dept]);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Research Communities</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {communities.length} communities across the University of Dhaka
          </p>
        </div>
        {(user?.role === 'faculty' || user?.role === 'admin') && (
          <Link to="/communities/create" className="btn-primary flex items-center gap-2">
            <Plus size={16} aria-hidden="true" />Create Community
          </Link>
        )}
      </div>

      {/* Filters */}
      <div className="card p-4 mb-6 flex flex-col sm:flex-row gap-3" role="search" aria-label="Search communities">
        <div className="relative flex-1">
          <Search size={15} aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="input pl-9 w-full"
            placeholder="Search communities…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search communities"
          />
        </div>
        <select
          className="input sm:w-56"
          value={dept}
          onChange={(e) => setDept(e.target.value)}
          aria-label="Filter by department"
        >
          <option value="">All Departments</option>
          {departments.map((d) => <option key={d}>{d}</option>)}
        </select>
      </div>

      {/* Skeleton while loading */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5" aria-label="Loading communities">
          {Array.from({ length: 6 }, (_, i) => <SkeletonCommunity key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No communities found"
          subtitle="Try a different search or department filter."
          icon="🏛️"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((c) => <CommunityCard key={c.id} community={c} />)}
        </div>
      )}
    </div>
  );
};

export default CommunityList;
