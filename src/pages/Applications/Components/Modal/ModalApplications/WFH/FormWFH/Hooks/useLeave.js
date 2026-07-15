import { useRef, useState, useEffect } from "react";
import useToggle from "@hooks/useToggle";
import { instance } from "@lib/axios";
import { useSelector } from "react-redux";
import { useDateManipulation } from "./useDateManipulation";

const useLeave = () => {
  const [errorDateFrom, setErrorDateFrom] = useToggle(false);
  const [errorDateTo, setErrorDateTo] = useToggle(false);
  const [errorNoOfDays, setErrorNoOfDays] = useToggle(false);
  const [approverId, setApproverId] = useState("");
  const [approverName, setAppoverName] = useState("");
  const [computedDays, setComputedDays] = useState(1);
  const { user } = useSelector((state) => state.user);
  const typeRef = useRef();
  const dateFromRef = useRef(null);
  const dateToRef = useRef(null);
  const noOfDaysRef = useRef(null);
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

  const handleCompareDates = async () => {
    const { datefrom, dateto, computeMaxDays } = useDateManipulation(
      dateFromRef.current?.value,
      dateToRef.current?.value,
    );

    const diff = await computeMaxDays();
    dateFromRef.current.value = datefrom;
    dateToRef.current.value = dateto;
    noOfDaysRef.current.value = diff;
    setComputedDays(diff);
    setErrorNoOfDays(false);
  };

  const handleChangeDateFrom = async (e) => {
    isDateValid();

    const data = {
      EmpId: user?.EmpID,
      StartDate: e.target.value,
    };

    const response = await instance.post("/api/leaveFiled", { ...data });
    if (response?.data?.isFiled != 0) {
      setErrorDateFrom(true);
    } else {
      setErrorDateFrom(false);
    }
  };

  const handleChangeDateTo = (e) => {
    isDateValid();
  };

  const handleChangeNoOfDays = (e) => {
    const noofdays = e.target.value;

    if (computedDays != noofdays && noofdays != computedDays - 0.5)
      setErrorNoOfDays(true);
    else setErrorNoOfDays(false);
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
    typeRef,
    dateFromRef,
    dateToRef,
    reasonRef,
    noOfDaysRef,
    approverId,
    approverName,
    approverRef,
    computedDays,
    errorDateFrom,
    errorDateTo,
    errorNoOfDays,
    handleChangeDateFrom,
    handleChangeDateTo,
    handleChangeNoOfDays,
  };
};

export default useLeave;
