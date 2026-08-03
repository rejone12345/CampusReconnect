import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure, logout, updateUser, clearError } from '../store/slices/authSlice';
import { selectAuth, selectUser, selectIsAuth } from '../store/slices/authSlice';
import { authService } from '../services';
import toast from 'react-hot-toast';

/**
 * Provides auth state + action handlers.
 * Wraps authService calls and dispatches to Redux.
 */
const useAuth = () => {
  const dispatch = useDispatch();
  const auth     = useSelector(selectAuth);
  const user     = useSelector(selectUser);
  const isAuth   = useSelector(selectIsAuth);

  const login = async (credentials) => {
    dispatch(loginStart());
    try {
      // ---- Mock response for UI demo ----
      const mockResp = {
        user:  { id: '1', name: 'Dr. Arif Hossain', email: credentials.email, role: credentials.email.includes('admin') ? 'admin' : 'faculty', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=arif', department: 'Computer Science & Engineering' },
        token: 'mock-jwt-token-' + Date.now(),
      };
      dispatch(loginSuccess(mockResp));
      toast.success(`Welcome back, ${mockResp.user.name}!`);
      return mockResp;
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please try again.';
      dispatch(loginFailure(msg));
      toast.error(msg);
      throw err;
    }
  };

  const register = async (data) => {
    dispatch(loginStart());
    try {
      const mockResp = {
        user:  { id: Date.now().toString(), name: data.name, email: data.email, role: data.role, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.name}`, department: data.department },
        token: 'mock-jwt-token-' + Date.now(),
      };
      dispatch(loginSuccess(mockResp));
      toast.success('Account created successfully!');
      return mockResp;
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed.';
      dispatch(loginFailure(msg));
      toast.error(msg);
      throw err;
    }
  };

  const logoutUser = () => {
    dispatch(logout());
    toast.success('Logged out successfully.');
  };

  const updateProfile = (data) => dispatch(updateUser(data));

  return { user, isAuth, loading: auth.loading, error: auth.error, login, register, logoutUser, updateProfile, clearError: () => dispatch(clearError()) };
};

export default useAuth;
