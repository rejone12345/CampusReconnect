import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme }             from '../store/slices/themeSlice';
import { selectTheme }             from '../store/slices/themeSlice';

const useTheme = () => {
  const dispatch = useDispatch();
  const mode     = useSelector(selectTheme);
  return { mode, toggle: () => dispatch(toggleTheme()), isDark: mode === 'dark' };
};

export default useTheme;
