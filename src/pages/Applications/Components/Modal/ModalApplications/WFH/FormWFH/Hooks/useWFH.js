import { useRef, useState, useEffect } from "react";
import useToggle from "@hooks/useToggle";
import { instance } from "@lib/axios";
import { useSelector } from "react-redux";
import { useDateManipulation } from "./useDateManipulation";

const useWFH = () => {
  const [errorDateFrom, setErrorDateFrom] = useToggle(false);
  const [errorDateTo, setErrorDateTo] = useToggle(false);
  const [approverId, setApproverId] = useState("");
  const [approverName, setAppoverName] = useState("");
  const { user } = useSelector((state) => state.user);
  const [projectCodeValue, setProjectCodeValue] = useState("");
  const dateFromRef = useRef(null);
  const dateToRef = useRef(null);
  const reasonRef = useRef();
  const projectNameRef = useRef();
  const projectCodeRef = useRef();
  const approverRef = useRef();

  useEffect(() => {
    const projectCodeGenerator = () => {
      const empid = user?.EmpID;
      const now = new Date();
      const month = String(now.getMonth() + 1);
      const date = now.getDate();
      const year = now.getFullYear();
      const hours = now.getHours();
      const mins = now.getMinutes();
      const secs = now.getSeconds();

      const output = `${empid}_${month.padStart(
        2,
        "0",
      )}${date}${year}${hours}${mins}${secs}`;

      setProjectCodeValue(output);
    };

    const getApprover = async () => {
      const response = await instance.get(`/api/approver/${user?.EmpID}`);

      if (response.status === 200) {
        setApproverId(response.data?.approver_id);
        setAppoverName(response.data?.name);
      }
    };

    getApprover();
    projectCodeGenerator();
  }, []);

  const handleCompareDates = () => {
    const { datefrom, dateto } = useDateManipulation(
      dateFromRef.current?.value,
      dateToRef.current?.value,
    );

    dateFromRef.current.value = datefrom;
    dateToRef.current.value = dateto;
  };
  const handleChangeDateFrom = async (e) => {
    isDateValid();

    const data = {
      EmpId: user?.EmpID,
      StartTime: e.target.value,
    };
    const response = await instance.post("/api/wfhFiled", { ...data });
    if (response?.data?.isFiled != 0) {
      setErrorDateFrom(true);
    } else {
      setErrorDateFrom(false);
    }
  };

  const handleChangeDateTo = (e) => {
    isDateValid();
  };

  const isDateValid = () => {
    handleCompareDates();
    const dateFrom = new Date(dateFromRef.current?.value);
    const dateTo = new Date(dateToRef.current?.value);

    const start = dateFrom.getTime();
    const end = dateTo.getTime();

    if (end < start) {
      setErrorDateTo(true);
    } else {
      setErrorDateTo(false);
    }
  };
  return {
    user,
    dateFromRef,
    dateToRef,
    reasonRef,
    approverId,
    approverName,
    projectNameRef,
    projectCodeRef,
    approverRef,
    errorDateFrom,
    errorDateTo,
    handleChangeDateFrom,
    handleChangeDateTo,
    projectCodeValue,
  };
};

export default useWFH;
