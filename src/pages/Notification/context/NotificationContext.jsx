import { createContext, useReducer } from "react";
import { notficationReducer, initialState } from "./notificationReducer";

export const NotificationContextStore = createContext(null);

export const NotificationContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(notficationReducer, initialState);

  const notificationContextValue = {
    state,
    dispatch,
  };

  return (
    <NotificationContextStore.Provider value={notificationContextValue}>
      {children}
    </NotificationContextStore.Provider>
  );
};
