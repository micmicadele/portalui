import { useRef, useState, useEffect } from "react";
import useToggle from "@hooks/useToggle";
import { instance } from "@lib/axios";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const useLTConsideration = () => {
  const [errorDate, setErrorDate] = useToggle(false);
  const [approverId, setApproverId] = useState("");
  const [approverName, setAppoverName] = useState("");
  const { user } = useSelector((state) => state.user);
  const dateFromRef = useRef();
  const reasonRef = useRef();
  const approverRef = useRef();

  useEffect(() => {
    const getApprover = async () => {
      const { data, status } = await instance.get(
        `/api/approver/${user?.EmpID}`,
      );

      if (status === 200) {
        setApproverId(data?.approver_id);
        setAppoverName(data?.name);
      }
    };

    getApprover();
  }, []);

  const handleChangeDateFrom = async (e) => {
    const { data } = await instance.post("/api/late-consideration/existing", {
      EmpId: user?.EmpID,
      TrDate: e.target.value,
    });

    if (data?.status == 401) {
      toast.error(data?.message);
      setErrorDate(true);
    } else {
      setErrorDate(false);
    }
  };

  return {
    user,
    dateFromRef,
    reasonRef,
    approverRef,
    approverId,
    approverName,
    errorDate,
    handleChangeDateFrom,
  };
};

export default useLTConsideration;
