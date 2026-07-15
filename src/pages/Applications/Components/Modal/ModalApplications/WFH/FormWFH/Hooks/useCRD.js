import { useRef, useState, useEffect } from "react";
import useToggle from "@hooks/useToggle";
import { instance } from "@lib/axios";
import { useSelector } from "react-redux";

const useCRD = () => {
  const [errorDateFrom, setErrorDateFrom] = useToggle(false);
  const [approverId, setApproverId] = useState("");
  const [approverName, setAppoverName] = useState("");
  const [restDay, setRestDay] = useState("");
  const [selectionRestDay, setSelectionRestDay] = useState([]);
  const { user } = useSelector((state) => state.user);
  const scheduleRef = useRef();
  const reference = useRef(null);
  const newRestDayRef = useRef();
  const newTimeIdRef = useRef();
  const noOfDaysRef = useRef();
  const reasonRef = useRef();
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

  useEffect(() => {
    if (restDay != "") {
      const getTimeScheds = async () => {
        const { data } = await instance.post(`/api/library/timescheds`, {
          NewSched: restDay,
        });

        setSelectionRestDay(data);
      };

      getTimeScheds();
    }
  }, [restDay]);

  const handleChangeDateFrom = async (e) => {
    const data = {
      EmpId: user?.EmpID,
      Date1: e.target.value,
    };
    const response = await instance.post("/api/crdFiled", { ...data });
    if (response?.data?.isFiled != 0) {
      setErrorDateFrom(true);
    } else {
      setErrorDateFrom(false);
    }
  };

  return {
    user,
    reasonRef,
    scheduleRef,
    noOfDaysRef,
    reference,
    newRestDayRef,
    newTimeIdRef,
    approverRef,
    approverId,
    approverName,
    errorDateFrom,
    selectionRestDay,
    setRestDay,
    handleChangeDateFrom,
  };
};

export default useCRD;
