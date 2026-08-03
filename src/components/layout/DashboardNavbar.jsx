import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate }                 from 'react-router-dom';
import { Menu, Search, Bell, Sun, Moon, Settings, User, LogOut, ChevronDown } from 'lucide-react';
import { useSelector }                       from 'react-redux';
import useAuth                               from '../../hooks/useAuth';
import useTheme                              from '../../hooks/useTheme';
import { selectUnread }                      from '../../store/slices/notificationSlice';
import { selectNotifications }               from '../../store/slices/notificationSlice';
import NotificationDropdown                  from '../ui/NotificationDropdown';
import { initials, timeAgo }                 from '../../utils/helpers';

const DashboardNavbar = ({ onMenuClick }) => {
  const { user, logoutUser }    = useAuth();
  const { toggle, isDark }      = useTheme();
  const unread                  = useSelector(selectUnread);
  const notifications           = useSelector(selectNotifications);
  const navigate                = useNavigate();

  const [profileOpen, setProfileOpen]   = useState(false);
  const [notifOpen,   setNotifOpen]     = useState(false);
  const [searchQuery, setSearchQuery]   = useState('');

  const profileRef = useRef(null);
  const notifRef   = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
      if (notifRef.current   && !notifRef.current.contains(e.target))   setNotifOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/feed?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <header
      className="sticky top-0 z-20 h-16 glass border-b border-gray-200 dark:border-gray-800 flex items-center px-4 gap-3"
      role="banner"
    >
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 btn-primary text-xs"
      >
        Skip to content
      </a>

      {/* Mobile hamburger */}
      <button onClick={onMenuClick} className="btn-icon lg:hidden" aria-label="Toggle sidebar" aria-controls="sidebar">
        <Menu size={20} aria-hidden="true" />
      </button>

      {/* Search bar */}
      <form onSubmit={handleSearch} className="flex-1 max-w-lg" role="search" aria-label="Search">
        <div className="relative">
          <Search size={16} aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            placeholder="Search research, people, communities…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input pl-9 h-9 text-sm"
            aria-label="Search"
          />
        </div>
      </form>

      <div className="flex items-center gap-1 ml-auto">
        {/* Dark mode toggle */}
        <button onClick={toggle} className="btn-icon hidden sm:flex" aria-label="Toggle theme">
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => { setNotifOpen((p) => !p); setProfileOpen(false); }}
            className="btn-icon relative"
            aria-label={unread > 0 ? `${unread} unread notifications` : 'Notifications'}
            aria-haspopup="true"
            aria-expanded={notifOpen}
          >
            <Bell size={18} aria-hidden="true" />
            {unread > 0 && (
              <span
                className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center"
                aria-hidden="true"
              >
                {unread > 9 ? '9+' : unread}
              </span>
            )}
          </button>
          {notifOpen && (
            <NotificationDropdown
              notifications={notifications.slice(0, 6)}
              onClose={() => setNotifOpen(false)}
            />
          )}
        </div>

        {/* Profile dropdown */}
        <div ref={profileRef} className="relative">
          <button
            onClick={() => { setProfileOpen((p) => !p); setNotifOpen(false); }}
            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="User menu"
            aria-haspopup="true"
            aria-expanded={profileOpen}
          >
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="avatar-sm" />
            ) : (
              <div className="avatar-sm bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-primary-700 dark:text-primary-300 font-semibold text-xs">
                {initials(user?.name ?? 'U')}
              </div>
            )}
            <div className="hidden sm:flex flex-col items-start">
              <span className="text-sm font-medium text-gray-900 dark:text-white leading-none">{user?.name?.split(' ')[0]}</span>
              <span className="text-[11px] text-gray-500 dark:text-gray-400 capitalize">{user?.role}</span>
            </div>
            <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-52 card shadow-lg py-1 animate-slide-down z-50">
              <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user?.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user?.email}</p>
              </div>
              {[
                { icon: User,     label: 'My Profile',    to: '/profile/me' },
                { icon: Settings, label: 'Edit Profile',  to: '/profile/edit' },
                { icon: Bell,     label: 'Notifications', to: '/notifications' },
              ].map(({ icon: Icon, label, to }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <Icon size={16} className="text-gray-400" /> {label}
                </Link>
              ))}
              <hr className="my-1 border-gray-100 dark:border-gray-800" />
              <button
                onClick={() => { setProfileOpen(false); logoutUser(); }}
                className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbar;
