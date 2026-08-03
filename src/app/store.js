import { configureStore } from '@reduxjs/toolkit';
import authReducer        from '../store/slices/authSlice';
import themeReducer       from '../store/slices/themeSlice';
import postReducer        from '../store/slices/postSlice';
import notificationReducer from '../store/slices/notificationSlice';
import chatReducer        from '../store/slices/chatSlice';
import communityReducer   from '../store/slices/communitySlice';

const store = configureStore({
  reducer: {
    auth:         authReducer,
    theme:        themeReducer,
    posts:        postReducer,
    notifications: notificationReducer,
    chat:         chatReducer,
    communities:  communityReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export default store;
