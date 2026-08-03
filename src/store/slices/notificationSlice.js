import { createSlice }        from '@reduxjs/toolkit';
import { mockNotifications }  from '../../utils/mockData';

const notificationSlice = createSlice({
  name: 'notifications',
  initialState: {
    items:      mockNotifications,
    unreadCount: mockNotifications.filter((n) => !n.isRead).length,
    loading:    false,
  },
  reducers: {
    markRead: (state, { payload: id }) => {
      const n = state.items.find((x) => x.id === id);
      if (n && !n.isRead) { n.isRead = true; state.unreadCount = Math.max(0, state.unreadCount - 1); }
    },
    markAllRead: (state) => {
      state.items.forEach((n) => (n.isRead = true));
      state.unreadCount = 0;
    },
    addNotification: (state, { payload }) => {
      state.items.unshift(payload);
      if (!payload.isRead) state.unreadCount++;
    },
  },
});

export const { markRead, markAllRead, addNotification } = notificationSlice.actions;
export const selectNotifications = (s) => s.notifications.items;
export const selectUnread        = (s) => s.notifications.unreadCount;
export default notificationSlice.reducer;
