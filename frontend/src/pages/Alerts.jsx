import {
  Bell,
  Check,
  Trash2,
} from "lucide-react";

import useNotifications from "../hooks/useNotifications";

function Alerts() {

  const {
    notifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  } = useNotifications();

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-4xl mx-auto">

        <div className="flex justify-between items-center mb-8">

          <div>

            <h1 className="text-3xl font-bold">
              Notifications
            </h1>

            <p className="text-slate-500 mt-2">
              Stay updated about your applications and internships.
            </p>

          </div>

          {unreadCount > 0 && (

            <button
              onClick={markAllAsRead}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
            >
              <Check size={18} />
              Mark All Read
            </button>

          )}

        </div>

        <div className="space-y-4">

          {notifications.length === 0 ? (

            <div className="bg-white rounded-2xl p-10 text-center">

              <Bell
                size={40}
                className="mx-auto text-slate-300"
              />

              <p className="text-slate-500 mt-4">
                No notifications yet.
              </p>

            </div>

          ) : (

            notifications.map((notification) => (

              <div
                key={notification.id}
                className={`bg-white rounded-2xl p-5 border ${
                  notification.read
                    ? "border-slate-200"
                    : "border-blue-300 bg-blue-50/30"
                }`}
              >

                <div className="flex justify-between gap-4">

                  <div className="flex gap-4">

                    <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">

                      <Bell size={20} />

                    </div>

                    <div>

                      <h2 className="font-bold">
                        {notification.title}
                      </h2>

                      <p className="text-slate-600 mt-1">
                        {notification.message}
                      </p>

                      <p className="text-sm text-slate-400 mt-2">
                        {notification.date}
                      </p>

                    </div>

                  </div>

                  <div className="flex gap-2">

                    {!notification.read && (

                      <button
                        onClick={() =>
                          markAsRead(notification.id)
                        }
                        className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"
                        title="Mark as read"
                      >
                        <Check size={18} />
                      </button>

                    )}

                    <button
                      onClick={() =>
                        deleteNotification(notification.id)
                      }
                      className="text-red-600 hover:bg-red-50 p-2 rounded-lg"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}

export default Alerts;