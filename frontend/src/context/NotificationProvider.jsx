import { useState } from "react";
import NotificationContext from "./NotificationContext";

function NotificationProvider({ children }) {

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Welcome to Startup Connect",
      message:
        "Complete your student profile to improve your internship recommendations.",
      type: "info",
      read: false,
      date: new Date().toLocaleDateString(),
    },
  ]);

  function addNotification(notification) {
    setNotifications((prev) => [
      {
        id: Date.now(),
        read: false,
        date: new Date().toLocaleDateString(),
        ...notification,
      },
      ...prev,
    ]);
  }

  function markAsRead(id) {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  }

  function markAllAsRead() {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  }

  function deleteNotification(id) {
    setNotifications((prev) =>
      prev.filter((notification) => notification.id !== id)
    );
  }

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        markAsRead,
        markAllAsRead,
        deleteNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export default NotificationProvider;