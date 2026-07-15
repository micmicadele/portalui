import { useRef, useState, useEffect } from "react";
import useToggle from "@hooks/useToggle";
import { instance } from "@lib/axios";
import { useSelector } from "react-redux";

const useOBL = () => {
  const [errorDateFrom, setErrorDateFrom] = useToggle(false);
  const [approverId, setApproverId] = useState("");
  const [approverName, setAppoverName] = useState("");
  const { user } = useSelector((state) => state.user);
  const dateFromRef = useRef();
  const purposeRef = useRef();
  const approverRef = useRef();

  useEffect(() => {
    const getApprover = async () => {
      const response = await instance.get(`/api/approver/${user?.EmpID}`);

      if (response.status === 200) {
        setApproverId(response.data?.approver_id);
        setAppoverName(response.data?.name);
      }
    };

    getApprover();
  }, []);

  const handleChangeDateFrom = async (e) => {
    const data = {
      EmpId: user?.EmpID,
      OBDate: e.target.value,
    };
    const response = await instance.post("/api/oblFiled", { ...data });
    if (response?.data?.isFiled != 0) {
      setErrorDateFrom(true);
    } else {
      setErrorDateFrom(false);
    }
  };

  return {
    user,
    dateFromRef,
    purposeRef,
    approverRef,
    approverId,
    approverName,
    errorDateFrom,
    handleChangeDateFrom,
  };
};

export default useOBL;
