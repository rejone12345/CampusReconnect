import { createSlice }       from '@reduxjs/toolkit';
import { mockCommunities }  from '../../utils/mockData';

const communitySlice = createSlice({
  name: 'communities',
  initialState: { items: mockCommunities, loading: false, error: null },
  reducers: {
    toggleJoin: (state, { payload: id }) => {
      const c = state.items.find((x) => x.id === id);
      if (!c) return;
      c.isJoined = !c.isJoined;
      c.members += c.isJoined ? 1 : -1;
    },
    addCommunity: (state, { payload }) => { state.items.unshift(payload); },
    updateCommunity: (state, { payload }) => {
      const idx = state.items.findIndex((c) => c.id === payload.id);
      if (idx !== -1) state.items[idx] = { ...state.items[idx], ...payload };
    },
  },
});

export const { toggleJoin, addCommunity, updateCommunity } = communitySlice.actions;
export const selectCommunities = (s) => s.communities.items;
export const selectCommunityById = (id) => (s) => s.communities.items.find((c) => c.id === id);
export default communitySlice.reducer;
