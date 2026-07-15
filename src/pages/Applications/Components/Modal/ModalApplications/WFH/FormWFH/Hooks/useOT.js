import { useRef, useState, useEffect } from "react";
import useToggle from "@hooks/useToggle";
import { instance } from "@lib/axios";
import { useSelector } from "react-redux";
import { useDateManipulation } from "./useDateManipulation";
import { ConvertDateTime } from "@utils/DateFormatter";

const useOT = () => {
  const [errorDateFrom, setErrorDateFrom] = useToggle(false);
  const [errorDateTo, setErrorDateTo] = useToggle(false);
  const [approverId, setApproverId] = useState("");
  const [approverName, setAppoverName] = useState("");
  const { user } = useSelector((state) => state.user);
  const dateFromRef = useRef();
  const dateToRef = useRef();
  const purposeRef = useRef();
  const effectivityDateRef = useRef();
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

  const handleCompareDates = () => {
    const { datefrom, dateto, effectivity } = useDateManipulation(
      dateFromRef.current?.value,
      dateToRef.current?.value,
      effectivityDateRef.current?.value,
    );

    dateFromRef.current.value = datefrom;
    dateToRef.current.value = dateto;
    effectivityDateRef.current.value = effectivity;
  };

  const handleChangeDateFrom = async (e) => {
    isDateValid();
    await isDateExisting(e);
  };

  const handleChangeDateTo = async (e) => {
    isDateValid();
    await isDateExisting(e);
  };

  const isDateExisting = async (e) => {
    const data = {
      EmpId: user?.EmpID,
      OtDate: ConvertDateTime(e.target.value, "date"),
      StartTime: ConvertDateTime(dateFromRef.current?.value),
      EndTime: ConvertDateTime(dateToRef.current?.value),
    };
    const response = await instance.post("/api/otFiled", { ...data });
    if (response?.data?.isFiled != 0) {
      setErrorDateFrom(true);
    } else {
      setErrorDateFrom(false);
    }
  };

  const isDateValid = () => {
    const dateFrom = new Date(dateFromRef.current?.value);
    const dateTo = new Date(dateToRef.current?.value);

    const start = dateFrom.getTime();
    const end = dateTo.getTime();

    if (end < start) {
      setErrorDateTo(true);
    } else {
      handleCompareDates();
      setErrorDateTo(false);
    }
  };
  return {
    user,
    dateFromRef,
    dateToRef,
    purposeRef,
    effectivityDateRef,
    approverRef,
    approverId,
    approverName,
    errorDateFrom,
    errorDateTo,
    handleChangeDateFrom,
    handleChangeDateTo,
  };
};

export default useOT;
