import { useContext, useEffect, useMemo, useState } from "react";
import { usePusher } from "@hooks/usePusher";
import { NotificationContextStore } from "@pages/Notification/context/NotificationContext";

const DEFAULT_CHANNEL = "notification-channel";
const DEFAULT_EVENT = "new-notification";

const normalizeType = (value) =>
  String(value || "")
    .trim()
    .toLowerCase();

const normalizeId = (value) => String(value || "").trim();

const defaultMessageByType = {
  "lvobotwfh/lv": "Leave Application Approval",
  "lvobotwfh/obl": "OBL Application Approval",
  "lvobotwfh/ob": "OB Application Approval",
  "lvobotwfh/crd": "Change Rest Day Application Approval",
  "lvobotwfh/ot": "Overtime Application Approval",
  "lvobotwfh/ut": "Undertime Application Approval",
  "lvobotwfh/wfh": "Work from Home Application Approval",
};

export const useNotification = ({
  type = "",
  channelName = DEFAULT_CHANNEL,
  eventName = DEFAULT_EVENT,
  syncToContext = false,
  onReceive,
} = {}) => {
  const { dispatch } = useContext(NotificationContextStore);

  const notificationChannel = usePusher();
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    notificationChannel.subscribe(channelName, eventName);

    return () => {
      notificationChannel.unsubscribe(channelName);
    };
  }, [notificationChannel, channelName, eventName]);

  const requiredType = useMemo(() => normalizeType(type), [type]);

  useEffect(() => {
    if (!notificationChannel.data) return;

    const incoming = notificationChannel.data;
    const incomingNotification = incoming?.notification || incoming;

    console.log("Incoming notification payload:", incoming);

    const currentUserId = normalizeId(localStorage.getItem("empId"));
    const targetUserId = normalizeId(
      incomingNotification?.forwardto || incoming?.forwardto,
    );

    if (targetUserId && currentUserId && targetUserId !== currentUserId) return;

    const resolvedType = incomingNotification?.type || incoming?.type || type;
    const incomingType = normalizeType(resolvedType);

    if (requiredType && incomingType !== requiredType) return;

    const notificationPayload = {
      ...incomingNotification,
      type: resolvedType,
      message:
        incomingNotification?.message ||
        incoming?.message ||
        defaultMessageByType[incomingType] ||
        "",
      count: 1,
    };

    if (syncToContext) {
      dispatch({
        type: "ADD_NOTIFICATION",
        payload: { notif: notificationPayload },
      });
    }

    setNotification(notificationPayload);
    onReceive?.(notificationPayload);
  }, [
    dispatch,
    notificationChannel.data,
    onReceive,
    requiredType,
    syncToContext,
    type,
  ]);

  return {
    notification,
    clearNotification: () => setNotification(null),
  };
};

export default useNotification;
