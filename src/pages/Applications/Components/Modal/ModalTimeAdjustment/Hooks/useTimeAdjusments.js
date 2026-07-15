import { useRef, useState, useEffect } from "react";
import { usePostCheckDtrMutation } from "../services/timeadjusmentSlice";
import useToggle from "@hooks/useToggle";
import { instance } from "@lib/axios";
import { useSelector } from "react-redux";
import moment from "moment/moment";
import { toast } from "react-toastify";

const useTimeAdjusments = () => {
  const [errorDate, setErrorDate] = useToggle(false);
  const [approverId, setApproverId] = useState("");
  const [approverName, setAppoverName] = useState("");
  const { user } = useSelector((state) => state.user);
  const editin1 = useRef();
  const editin2 = useRef();
  const editout1 = useRef();
  const editout2 = useRef();
  const [in1, setIn1] = useState("");
  const [in2, setIn2] = useState("");
  const [out1, setOut1] = useState("");
  const [out2, setOut2] = useState("");
  const dateToAdjustRef = useRef();
  const purposeRef = useRef();
  const approverRef = useRef();

  const [checkDtr] = usePostCheckDtrMutation();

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

  const handleDateChange = async () => {
    setErrorDate(false);
    const form = {
      EmpId: user?.EmpID,
      Date: moment(dateToAdjustRef?.current?.value).format(),
    };

    try {
      const res = await checkDtr(form);
      if (res.data.status != 201) {
        setIn1(moment(res.data.in1).format("HH:mm"));
        setIn2(moment(res.data.in2).format("HH:mm"));
        setOut1(moment(res.data.out1).format("HH:mm"));
        setOut2(moment(res.data.out2).format("HH:mm"));
        editin1.current.value = moment(res.data.in1).format("HH:mm");
        editin2.current.value = moment(res.data.in2).format("HH:mm");
        editout1.current.value = moment(res.data.out1).format("HH:mm");
        editout2.current.value = moment(res.data.out2).format("HH:mm");
      } else {
        setErrorDate(true);
        setIn1("");
        setIn2("");
        setOut1("");
        setOut2("");
        editin1.current.value = "";
        editin2.current.value = "";
        editout1.current.value = "";
        editout2.current.value = "";
      }
    } catch (e) {
      console.log(e);
    }
  };

  return {
    user,
    dateToAdjustRef,
    purposeRef,
    approverRef,
    approverId,
    approverName,
    errorDate,
    in1,
    in2,
    out1,
    out2,
    editin1,
    editin2,
    editout1,
    editout2,
    handleDateChange,
  };
};

export default useTimeAdjusments;
