import { useContext } from "react";
import NotificationContext from "../context/NotificationContext";

function useNotifications() {
  return useContext(NotificationContext);
}

export default useNotifications;