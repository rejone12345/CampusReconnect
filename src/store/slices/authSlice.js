import { createSlice } from '@reduxjs/toolkit';
import { storage }     from '../../utils/helpers';

const stored = storage.get('campusreconnect_auth');

const initialState = {
  user:           stored?.user   ?? null,
  token:          stored?.token  ?? null,
  isAuthenticated: !!stored?.token,
  loading:        false,
  error:          null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart:   (state)           => { state.loading = true;  state.error = null; },
    loginSuccess: (state, { payload }) => {
      state.loading        = false;
      state.user           = payload.user;
      state.token          = payload.token;
      state.isAuthenticated = true;
      storage.set('campusreconnect_auth', { user: payload.user, token: payload.token });
    },
    loginFailure: (state, { payload }) => { state.loading = false; state.error = payload; },
    logout:       (state) => {
      state.user           = null;
      state.token          = null;
      state.isAuthenticated = false;
      storage.remove('campusreconnect_auth');
    },
    updateUser:   (state, { payload }) => {
      state.user = { ...state.user, ...payload };
      if (state.token) storage.set('campusreconnect_auth', { user: state.user, token: state.token });
    },
    clearError:   (state) => { state.error = null; },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, updateUser, clearError } =
  authSlice.actions;

// ─── Selectors ────────────────────────────────────────────────────────────────
export const selectAuth  = (s) => s.auth;
export const selectUser  = (s) => s.auth.user;
export const selectToken = (s) => s.auth.token;
export const selectIsAuth = (s) => s.auth.isAuthenticated;

export default authSlice.reducer;
