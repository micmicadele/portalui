import React, { useEffect } from "react";
import NotificationSkeleton from "./components/Skeletons/NotificationSkeleton";
import Content from "./components/Content";
import Header from "./components/Header";
import { useGetNotificationQuery } from "./services/notificationSlice";
import { usePusher } from "@hooks/usePusher";

const Notification = () => {
  const userid = localStorage.getItem("empId");
  const { data, isLoading } = useGetNotificationQuery(userid);

  const content = isLoading ? (
    <NotificationSkeleton />
  ) : (
    data?.map((notification, key) => <Content data={notification} key={key} />)
  );

  return (
    <>
      <Header />

      <div className="border-b">{content}</div>
    </>
  );
};

export default Notification;
