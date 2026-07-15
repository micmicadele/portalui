import React from "react";
import { useSelector } from "react-redux";
import { useGetLeaveCredsQuery } from "./services/creditSlice";
import SkeletonCreds from "./Components/SkeletonLoader";
import Creds from "./Components/Creds";

const LeaveCredits = () => {
    const { user } = useSelector((state) => state.user);
    const {
      data: creds,
      isLoading: fetchingCreds,
      isError: errorFetching,
      error: errorCreds,
    } = useGetLeaveCredsQuery(user?.EmpID);

    if(!fetchingCreds) {
        return <Creds creds={creds} />
      } else {
        return <SkeletonCreds/>
      }
       
};

export default LeaveCredits;