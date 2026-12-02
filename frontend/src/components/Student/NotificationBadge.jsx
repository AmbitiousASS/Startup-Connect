import { Bell } from "lucide-react";
import { Link } from "react-router-dom";
import useNotifications from "../../hooks/useNotifications";

function NotificationBadge() {
  const { unreadCount } =
    useNotifications();

  return (
    <Link
      to="/alerts"
      className="relative inline-flex items-center justify-center p-3 rounded-xl hover:bg-slate-100 transition"
    >

      <Bell size={22} />

      {unreadCount > 0 && (
        <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
          {unreadCount > 99
            ? "99+"
            : unreadCount}
        </span>
      )}

    </Link>
  );
}

export default NotificationBadge;