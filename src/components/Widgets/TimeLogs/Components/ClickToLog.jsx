import { useClickToLogMutation } from "../services/logsSlice";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { toast } from "react-toastify";

const ClickToLog = ({ time, type }) => {
  const [clicktolog, { data }] = useClickToLogMutation();
  const { user } = useSelector((state) => state.user);
  const request = { datetime: time, empid: user?.EmpID, type: type };

  useEffect(() => {
    if (data?.status == "201") {
      toast.success(data?.message);
    } else if (data?.status == "200") {
      toast.warning(data?.message);
    } else if (data?.status == "401") {
      toast.error(data?.message);
    }
  }, [data]);
  return (
    <button
      className=" bg-green-600 text-xs text-white font-semibold rounded-xl px-2 py-1 hover:bg-green-700 active:bg-green-800"
      onClick={() => clicktolog(request)}
      data-tut="click-to-log"
    >
      Click to log
    </button>
  );
};

export default ClickToLog;
