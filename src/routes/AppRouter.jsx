import React, { lazy, Suspense }          from 'react';
import { Routes, Route, Navigate }        from 'react-router-dom';
import { useSelector }                    from 'react-redux';
import { selectIsAuth, selectUser }       from '../store/slices/authSlice';
import PageLoader                         from '../components/ui/PageLoader';

// ─── Layouts ──────────────────────────────────────────────────────────────────
import PublicLayout    from '../components/layout/PublicLayout';
import AuthLayout      from '../components/layout/AuthLayout';
import DashboardLayout from '../components/layout/DashboardLayout';
import AdminLayout     from '../components/layout/AdminLayout';

// ─── Public Pages ─────────────────────────────────────────────────────────────
const Landing      = lazy(() => import('../pages/public/Landing'));
const About        = lazy(() => import('../pages/public/About'));
const Contact      = lazy(() => import('../pages/public/Contact'));
const PrivacyTerms = lazy(() => import('../pages/public/PrivacyTerms'));

// ─── Auth Pages ───────────────────────────────────────────────────────────────
const Login         = lazy(() => import('../pages/auth/Login'));
const Register      = lazy(() => import('../pages/auth/Register'));
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'));
const ResetPassword  = lazy(() => import('../pages/auth/ResetPassword'));

// ─── Dashboard Pages ─────────────────────────────────────────────────────────
const HomeFeed         = lazy(() => import('../pages/dashboard/HomeFeed'));
const MyProfile        = lazy(() => import('../pages/dashboard/MyProfile'));
const EditProfile      = lazy(() => import('../pages/dashboard/EditProfile'));
const PublicProfile    = lazy(() => import('../pages/dashboard/PublicProfile'));
const ChatInbox        = lazy(() => import('../pages/dashboard/ChatInbox'));
const NotificationsPage = lazy(() => import('../pages/dashboard/NotificationsPage'));
const AIChatAssistant  = lazy(() => import('../pages/dashboard/AIChatAssistant'));

// ─── Community Pages ─────────────────────────────────────────────────────────
const CommunityList    = lazy(() => import('../pages/community/CommunityList'));
const CommunityDetails = lazy(() => import('../pages/community/CommunityDetails'));
const CreateCommunity  = lazy(() => import('../pages/community/CreateCommunity'));
const ManageCommunity  = lazy(() => import('../pages/community/ManageCommunity'));

// ─── Admin Pages ─────────────────────────────────────────────────────────────
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const UserManagement = lazy(() => import('../pages/admin/UserManagement'));
const ReportManagement = lazy(() => import('../pages/admin/ReportManagement'));
const PlatformAnalytics = lazy(() => import('../pages/admin/PlatformAnalytics'));

// ─── Guards ───────────────────────────────────────────────────────────────────
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const isAuth = useSelector(selectIsAuth);
  const user   = useSelector(selectUser);
  if (!isAuth) return <Navigate to="/login" replace />;
  if (requireAdmin && user?.role !== 'admin') return <Navigate to="/feed" replace />;
  return children;
};

const GuestRoute = ({ children }) => {
  const isAuth = useSelector(selectIsAuth);
  return isAuth ? <Navigate to="/feed" replace /> : children;
};

// ─── Router ───────────────────────────────────────────────────────────────────
const AppRouter = () => (
  <Suspense fallback={<PageLoader />}>
    <Routes>
      {/* Public */}
      <Route element={<PublicLayout />}>
        <Route index  element={<Landing />} />
        <Route path="about"   element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<PrivacyTerms />} />
      </Route>

      {/* Auth */}
      <Route element={<AuthLayout />}>
        <Route path="login"          element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="register"       element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />
        <Route path="reset-password" element={<GuestRoute><ResetPassword /></GuestRoute>} />
      </Route>

      {/* Dashboard */}
      <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route path="feed"          element={<HomeFeed />} />
        <Route path="profile/me"    element={<MyProfile />} />
        <Route path="profile/edit"  element={<EditProfile />} />
        <Route path="profile/:id"   element={<PublicProfile />} />
        <Route path="messages"      element={<ChatInbox />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="ai-assistant"  element={<AIChatAssistant />} />

        {/* Communities (within dashboard layout) */}
        <Route path="communities"              element={<CommunityList />} />
        <Route path="communities/:id"          element={<CommunityDetails />} />
        <Route path="communities/create"       element={<CreateCommunity />} />
        <Route path="communities/:id/manage"   element={<ManageCommunity />} />
      </Route>

      {/* Admin */}
      <Route element={<ProtectedRoute requireAdmin><AdminLayout /></ProtectedRoute>}>
        <Route path="admin"           element={<AdminDashboard />} />
        <Route path="admin/users"     element={<UserManagement />} />
        <Route path="admin/reports"   element={<ReportManagement />} />
        <Route path="admin/analytics" element={<PlatformAnalytics />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </Suspense>
);

export default AppRouter;
