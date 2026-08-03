import { createSlice } from '@reduxjs/toolkit';
import { mockPosts }   from '../../utils/mockData';

const postSlice = createSlice({
  name: 'posts',
  initialState: {
    items:    mockPosts,
    loading:  false,
    error:    null,
    hasMore:  true,
    page:     1,
    filters:  { tag: '', department: 'All Departments', sort: 'latest' },
  },
  reducers: {
    fetchStart:   (state) => { state.loading = true; },
    fetchSuccess: (state, { payload }) => {
      state.loading = false;
      state.items   = payload.page === 1 ? payload.posts : [...state.items, ...payload.posts];
      state.hasMore = payload.hasMore;
      state.page    = payload.page;
    },
    fetchFailure: (state, { payload }) => { state.loading = false; state.error = payload; },
    toggleLike: (state, { payload: postId }) => {
      const p = state.items.find((x) => x.id === postId);
      if (!p) return;
      if (p.isLiked) { p.likes--; p.isLiked = false; }
      else           { p.likes++; p.isLiked = true;  p.dislikes = Math.max(0, p.dislikes - (p.isDisliked ? 1 : 0)); p.isDisliked = false; }
    },
    toggleBookmark: (state, { payload: postId }) => {
      const p = state.items.find((x) => x.id === postId);
      if (!p) return;
      p.isBookmarked = !p.isBookmarked;
      p.bookmarks   += p.isBookmarked ? 1 : -1;
    },
    addPost: (state, { payload }) => { state.items.unshift(payload); },
    setFilters: (state, { payload }) => { state.filters = { ...state.filters, ...payload }; },
  },
});

export const { fetchStart, fetchSuccess, fetchFailure, toggleLike, toggleBookmark, addPost, setFilters } =
  postSlice.actions;

export const selectPosts   = (s) => s.posts.items;
export const selectFilters = (s) => s.posts.filters;
export const selectPostLoading = (s) => s.posts.loading;
export const selectHasMore = (s) => s.posts.hasMore;

export default postSlice.reducer;
