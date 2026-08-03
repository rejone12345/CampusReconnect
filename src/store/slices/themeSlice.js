import { createSlice } from '@reduxjs/toolkit';
import { storage }     from '../../utils/helpers';

const savedTheme  = storage.get('campusreconnect_theme');
const systemDark  = window.matchMedia('(prefers-color-scheme: dark)').matches;
const isDark      = savedTheme !== null ? savedTheme === 'dark' : systemDark;

if (isDark) document.documentElement.classList.add('dark');

const themeSlice = createSlice({
  name: 'theme',
  initialState: { mode: isDark ? 'dark' : 'light' },
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      if (state.mode === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      storage.set('campusreconnect_theme', state.mode);
    },
    setTheme: (state, { payload }) => {
      state.mode = payload;
      if (payload === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      storage.set('campusreconnect_theme', payload);
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export const selectTheme = (s) => s.theme.mode;
export default themeSlice.reducer;
