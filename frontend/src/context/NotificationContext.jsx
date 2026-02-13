import { createContext, useState } from "react";

export const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const [toasts, setToasts] = useState([]);

  // masuk ke list panel
  const addNotification = (notif) => {
    setNotifications((prev) => [notif, ...prev]);
  };

  // masuk ke toast realtime
  const addToast = (notif) => {
    const id = notif._id || Date.now();

    const toastItem = {
      ...notif,
      toastId: id,
    };

    setToasts((prev) => [toastItem, ...prev]);

    // auto remove after 4 sec
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (toastId) => {
    setToasts((prev) => prev.filter((t) => t.toastId !== toastId));
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        setNotifications,
        addNotification,
        toasts,
        addToast,
        removeToast,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}
