import React            from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CheckCheck }    from 'lucide-react';
import { markRead, markAllRead, selectNotifications, selectUnread } from '../../store/slices/notificationSlice';
import { notifIcon, notifText, timeAgo } from '../../utils/helpers';
import SkeletonNotification from '../../components/ui/SkeletonNotification';
import EmptyState           from '../../components/ui/EmptyState';

const NotificationsPage = () => {
  const dispatch     = useDispatch();
  const notifications = useSelector(selectNotifications);
  const unread       = useSelector(selectUnread);
  const isLoading    = useSelector((s) => s.notifications?.loading ?? false);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h1 className="section-title">Notifications</h1>
          <p className="section-subtitle" aria-live="polite">
            {unread} unread notification{unread !== 1 ? 's' : ''}
          </p>
        </div>
        {unread > 0 && (
          <button
            onClick={() => dispatch(markAllRead())}
            className="btn-secondary flex items-center gap-2"
            aria-label="Mark all notifications as read"
          >
            <CheckCheck size={15} aria-hidden="true" /> Mark all read
          </button>
        )}
      </div>

      <div
        className="card overflow-hidden divide-y divide-gray-50 dark:divide-gray-800/60"
        role="list"
        aria-label="Notifications"
        aria-live="polite"
      >
        {isLoading ? (
          <SkeletonNotification count={5} />
        ) : notifications.length === 0 ? (
          <EmptyState title="No notifications yet" subtitle="You're all caught up!" icon="🔔" />
        ) : (
          notifications.map((n) => (
            <button
              key={n.id}
              role="listitem"
              onClick={() => dispatch(markRead(n.id))}
              aria-label={`${n.isRead ? '' : 'Unread: '}${notifText(n)}`}
              className={`flex items-start gap-4 px-5 py-4 w-full text-left cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${
                !n.isRead ? 'bg-primary-50/50 dark:bg-primary-900/5' : ''
              }`}
            >
              <div className="flex-shrink-0">
                <div className="relative">
                  <img src={n.actor?.avatar} alt={`${n.actor?.name}'s avatar`} className="avatar-md" loading="lazy" />
                  <span className="absolute -bottom-1 -right-1 text-base" aria-hidden="true">{notifIcon(n.type)}</span>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm leading-relaxed ${
                  !n.isRead ? 'text-gray-900 dark:text-white font-medium' : 'text-gray-600 dark:text-gray-400'
                }`}>
                  {notifText(n)}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  <time dateTime={n.createdAt}>{timeAgo(n.createdAt)}</time>
                </p>
              </div>
              {!n.isRead && (
                <span
                  className="w-2.5 h-2.5 bg-primary-500 rounded-full flex-shrink-0 mt-1.5"
                  aria-label="Unread"
                />
              )}
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
