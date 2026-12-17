import React from "react";
import { useSelector } from "react-redux";
import { useGetTodaysLogsQuery } from "./services/logsSlice";
import Logs from "./Components/Logs";
import SkeletonLogs from "./Components/SkeletonLoader";

const TimeLogs = ({ time }) => {
  const { user } = useSelector((state) => state.user);
  const {
    data: logs,
    isLoading: fetchingLogs,
    isError: errorFetching,
    error: errorLogs,
  } = useGetTodaysLogsQuery(user?.EmpID, { skip: !user?.EmpID });

  if (!fetchingLogs) {
    return <Logs logs={logs} time={time} />;
  } else {
    return <SkeletonLogs />;
  }
};

export default TimeLogs;
