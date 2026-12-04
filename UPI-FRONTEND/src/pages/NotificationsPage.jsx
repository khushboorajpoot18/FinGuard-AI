import { useNavigate } from "react-router-dom";
import { FiBell, FiCheck } from "react-icons/fi";
import useNotifications from "../hooks/useNotifications";
import Card from "../components/common/Card";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import { SkeletonRow } from "../components/common/Skeleton";
import { formatDateTime } from "../utils/formatters";

const NotificationsPage = () => {
  const { notifications, loading, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {unreadCount > 0 ? `${unreadCount} unread alert${unreadCount > 1 ? "s" : ""}` : "You're all caught up"}
        </p>
        {unreadCount > 0 && (
          <Button variant="secondary" onClick={markAllAsRead}>
            <FiCheck size={14} /> Mark all as read
          </Button>
        )}
      </div>

      <Card className="overflow-hidden">
        {loading ? (
          <div>
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonRow key={i} />
            ))}
          </div>
        ) : notifications.length === 0 ? (
          <EmptyState
            icon={FiBell}
            title="No alerts right now"
            description="You'll be notified here when a High or Critical risk transaction needs review."
          />
        ) : (
          <div className="divide-y divide-border-light dark:divide-border-dark">
            {notifications.map((notification) => (
              <button
                key={notification.id}
                onClick={() => {
                  markAsRead(notification.id);
                  navigate(`/fraud-cases`);
                }}
                className={`w-full text-left p-4 flex items-start gap-3 hover:bg-surface-lighter dark:hover:bg-white/5 ${
                  !notification.isRead ? "bg-signal-500/5" : ""
                }`}
              >
                <div className="w-2 h-2 rounded-full bg-signal-500 mt-2 shrink-0" style={{ opacity: notification.isRead ? 0 : 1 }} />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {notification.title}
                    </p>
                    <Badge label={notification.riskLevel} kind="risk" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{notification.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{formatDateTime(notification.createdAt)}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default NotificationsPage;
