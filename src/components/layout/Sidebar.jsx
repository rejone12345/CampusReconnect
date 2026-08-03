import React                   from 'react';
import { NavLink, Link }       from 'react-router-dom';
import {
  Home, Users, MessageSquare, Bell, UserCircle, Bot,
  ShieldCheck, ChevronLeft, ChevronRight, GraduationCap,
  BookOpen, Settings, LogOut,
} from 'lucide-react';
import useAuth     from '../../hooks/useAuth';
import { initials } from '../../utils/helpers';
import { useSelector } from 'react-redux';
import { selectUnread } from '../../store/slices/notificationSlice';

const navItems = [
  { to: '/feed',          icon: Home,          label: 'Home Feed' },
  { to: '/communities',   icon: BookOpen,       label: 'Communities' },
  { to: '/messages',      icon: MessageSquare,  label: 'Messages' },
  { to: '/notifications', icon: Bell,           label: 'Notifications', badge: true },
  { to: '/profile/me',    icon: UserCircle,     label: 'My Profile' },
  { to: '/ai-assistant',  icon: Bot,            label: 'AI Assistant' },
];

const adminItems = [
  { to: '/admin', icon: ShieldCheck, label: 'Admin Panel' },
];

const Sidebar = ({ open, onToggle }) => {
  const { user, logoutUser } = useAuth();
  const unread = useSelector(selectUnread);

  return (
    <>
      {/* Sidebar panel */}
      <aside
        id="sidebar"
        role="navigation"
        aria-label="Main navigation"
        aria-expanded={open}
        className={`fixed top-0 left-0 h-full z-30 flex flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300
          ${open ? 'w-64' : 'w-16'}
          ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 h-16 border-b border-gray-200 dark:border-gray-800 flex-shrink-0">
          {open && (
            <Link to="/feed" className="flex items-center gap-2 font-bold text-du-navy dark:text-white overflow-hidden">
              <div className="w-7 h-7 bg-du-navy dark:bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <GraduationCap size={15} className="text-white" />
              </div>
              <span className="text-sm whitespace-nowrap">CampusReConnect</span>
            </Link>
          )}
          {!open && (
            <div className="w-7 h-7 bg-du-navy dark:bg-primary-600 rounded-lg flex items-center justify-center mx-auto">
              <GraduationCap size={15} className="text-white" />
            </div>
          )}
          <button
            onClick={onToggle}
            aria-label={open ? 'Collapse sidebar' : 'Expand sidebar'}
            aria-controls="sidebar"
            aria-expanded={open}
            className="hidden lg:flex btn-icon ml-auto flex-shrink-0"
          >
            {open ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 no-scrollbar">
          <div className="space-y-0.5">
            {navItems.map(({ to, icon: Icon, label, badge }) => (
              <NavLink
                key={to}
                to={to}
                aria-label={label}
                className={({ isActive }) => isActive ? 'sidebar-link-active' : 'sidebar-link'}
              >
                <div className="relative flex-shrink-0">
                  <Icon size={18} aria-hidden="true" />
                  {badge && unread > 0 && (
                    <span
                      className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center"
                      aria-label={`${unread} unread notifications`}
                    >
                      {unread > 9 ? '9+' : unread}
                    </span>
                  )}
                </div>
                {open && <span className="truncate">{label}</span>}
              </NavLink>
            ))}
          </div>

          {user?.role === 'admin' && (
            <>
              <hr className="my-3 border-gray-200 dark:border-gray-800" />
              <div className="space-y-0.5">
                {adminItems.map(({ to, icon: Icon, label }) => (
                  <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'sidebar-link-active' : 'sidebar-link'}>
                    <Icon size={18} className="flex-shrink-0" />
                    {open && <span className="truncate">{label}</span>}
                  </NavLink>
                ))}
              </div>
            </>
          )}
        </nav>

        {/* User profile at bottom */}
        <div className="border-t border-gray-200 dark:border-gray-800 p-3">
          {open ? (
            <div className="flex items-center gap-3">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="avatar-sm flex-shrink-0" />
              ) : (
                <div className="avatar-sm flex-shrink-0 bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-primary-700 dark:text-primary-300 font-semibold text-xs">
                  {initials(user?.name ?? 'U')}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{user?.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate capitalize">{user?.role}</p>
              </div>
              <button onClick={logoutUser} className="btn-icon text-gray-400 flex-shrink-0" aria-label="Sign out">
                <LogOut size={16} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button onClick={logoutUser} className="btn-icon w-full flex justify-center" aria-label="Sign out">
              <LogOut size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
