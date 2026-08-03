import React   from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { markAllRead, markRead } from '../../store/slices/notificationSlice';
import { notifIcon, notifText, timeAgo } from '../../utils/helpers';
import { Bell, CheckCheck } from 'lucide-react';

const NotificationDropdown = ({ notifications, onClose }) => {
  const dispatch = useDispatch();

  return (
    <div className="absolute right-0 top-full mt-2 w-80 card shadow-xl z-50 overflow-hidden animate-slide-down">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <Bell size={16} className="text-gray-500" />
          <span className="text-sm font-semibold text-gray-900 dark:text-white">Notifications</span>
        </div>
        <button
          onClick={() => dispatch(markAllRead())}
          className="flex items-center gap-1.5 text-xs text-primary-600 dark:text-primary-400 hover:underline"
        >
          <CheckCheck size={13} /> Mark all read
        </button>
      </div>

      {/* List */}
      <div className="max-h-80 overflow-y-auto no-scrollbar divide-y divide-gray-50 dark:divide-gray-800/60">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-10 text-gray-400">
            <Bell size={28} />
            <p className="text-sm">No notifications yet</p>
          </div>
        ) : (
          notifications.map((n) => (
            <button
              key={n.id}
              onClick={() => { dispatch(markRead(n.id)); onClose(); }}
              className={`w-full flex items-start gap-3 px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors
                ${!n.isRead ? 'bg-primary-50/60 dark:bg-primary-900/10' : ''}`}
            >
              <span className="text-xl flex-shrink-0 mt-0.5">{notifIcon(n.type)}</span>
              <div className="flex-1 min-w-0">
                <p className={`text-sm leading-snug ${!n.isRead ? 'text-gray-900 dark:text-white font-medium' : 'text-gray-600 dark:text-gray-400'}`}>
                  {notifText(n)}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{timeAgo(n.createdAt)}</p>
              </div>
              {!n.isRead && <span className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0 mt-1.5" />}
            </button>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-gray-100 dark:border-gray-800 p-2">
        <Link to="/notifications" onClick={onClose} className="block text-center text-xs text-primary-600 dark:text-primary-400 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
          View all notifications
        </Link>
      </div>
    </div>
  );
};

export default NotificationDropdown;
