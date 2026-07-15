import React from "react";
import NotificationMessage from "./message";

const HelpdeskNotif = ({ data }) => {
  let count = data?.length;
  if (count === 0) return;
  let content = null;
  data.forEach((notif) => {
    const { message } = notif;
    content = <NotificationMessage message={message} />;
  });

  return content;
};

export default HelpdeskNotif;
