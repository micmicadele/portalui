import { useRef, useState } from "react";
import { useSelector } from "react-redux";
import {
  useGetPayrollDetailsQuery,
  useGetAdjustmentsTypeQuery,
  useGetOverTimeTypeQuery,
  useGetApproverQuery,
} from "../services/payrolladjustmentsSlice";

const usePayrollAdjustments = () => {
  const { user } = useSelector((state) => state.user);
  const [disOT, setDisOT] = useState(true);
  const [disMin, setDisMin] = useState(true);
  const [disDay, setDisDay] = useState(true);
  const { data: payrolldetails } = useGetPayrollDetailsQuery(user?.EmpID);
  const { data: adjustmentsType } = useGetAdjustmentsTypeQuery();
  const { data: overtimeType } = useGetOverTimeTypeQuery();
  const { data: approver } = useGetApproverQuery(user?.EmpID);
  let typeOfOtRef = useRef(null);
  let ovrateRef = useRef(null);
  let minsRef = useRef(null);
  let daysRef = useRef(null);
  let amountRef = useRef(null);
  let excess = useRef(null);
  let excessRef = useRef(null);
  let dateToAdjust = useRef(null);
  let typeRef = useRef(null);
  let reasonRef = useRef(null);

  const mapAdjType = (obj) => {
    return {
      label: obj.Description.trim(),
      value: obj.AdjID,
      ...obj,
    };
  };

  const mapOtType = (obj) => {
    return {
      label: obj.OvDesc.trim(),
      value:
        obj.OvID +
        " | " +
        obj.OvRate +
        " | " +
        obj.PlusXS +
        " | " +
        obj.OvDesc.trim(),
    };
  };

  const mapData = (data, mappingFunction) => {
    if (!Array.isArray(data)) {
      return [];
    }
    return data.map(mappingFunction);
  };

  const typeAdj = [
    { label: "", value: "" },
    ...mapData(adjustmentsType, mapAdjType),
  ];
  const typeOt = mapData(overtimeType, mapOtType);
  const approverName = approver?.name;
  const approverId = approver?.approver_id;
  const PayFreq = payrolldetails?.PayFreq;
  const basic = payrolldetails?.BSAmt;
  const dailyrate = PayFreq == "Monthly" ? (basic * 12) / 365 : basic;
  const lnminutes = dailyrate / 480;

  const selectType = () => {
    const selected = typeRef?.current?.value;
    const Department = user?.Department.trim();
    if (selected == 1) {
      setDisOT(false);
      setDisMin(false);
      setDisDay(true);
    } else {
      setDisOT(true);
      typeOfOtRef.current.value = "";
      amountRef.current.value = "";
      excessRef.current.value = "";
      daysRef.current.value = "";
    }
    if (selected == 2 || selected == 3 || selected == 13 || selected == 14) {
      setDisMin(false);
      setDisDay(true);
      minsRef.current.value = "";
      daysRef.current.value = "";
    } else if (selected == 4) {
      setDisMin(true);
      setDisDay(false);
      minsRef.current.value = "";
      daysRef.current.value = "";
    } else if (selected == 5 || selected == 6 || selected == 15) {
      setDisMin(true);
      setDisDay(false);
      minsRef.current.value = "";
      daysRef.current.value = "0";
    } else if (selected == 7 || selected == 10) {
      setDisMin(true);
      setDisDay(true);
      amountRef.current.value = "";
      minsRef.current.value = "";
      daysRef.current.value = "0";
    } else if (selected == 8 || selected == 9) {
      if (Department == "HRMD") {
        setDisDay(false);
        minsRef.current.value = "";
        daysRef.current.value = "";
      } else {
        alert("Please Contact H.R Personnel!.");
      }
    } else if (selected == 11 || selected == 12) {
      setDisMin(true);
      setDisDay(false);
      amountRef.current.value = "";
      minsRef.current.value = "";
      daysRef.current.value = "";
    } else if (selected == 16) {
      setDisMin(false);
      setDisDay(true);
      minsRef.current.value = "";
      daysRef.current.value = "";
    } else if (selected == 19) {
      setDisOT(true);
      setDisMin(false);
      setDisDay(true);
    } else if (selected == 20) {
      setDisOT(false);
      setDisMin(false);
      setDisDay(true);
    }
  };

  const selectedOT = () => {
    const otref = typeOfOtRef.current.value;
    const newOT = otref.split(" | ");
    const ovrate = newOT[1];
    const plusxs = newOT[2];
    const level = user?.levelID;

    if (level != 3) {
      ovrateRef = Number.parseFloat(ovrate / 100).toFixed(2);
      excess = Number.parseFloat(plusxs / 100).toFixed(2);
    } else {
      ovrateRef = 1;
      excess = 1;
    }
  };

  const roundTotal = (computation) => {
    return Number.parseFloat(computation).toFixed(2);
  };

  const selectedMinutes = () => {
    const level = user?.levelID;
    const mins = minsRef?.current.value;
    const ot = typeOfOtRef?.current.value;
    const selected = typeRef?.current?.value;
    const newOT = ot.split(" | ");
    const type = parseInt(newOT[0]);

    const deduct = selected == 20 ? -1 : 1;
    // Regular
    if (type == 1) {
      amountRef.current.value = roundTotal(
        mins * lnminutes * ovrateRef * deduct,
      );
      excessRef.current.value = "";
    }
    // Other Type
    else if (type <= 8 && type != 1) {
      if (mins > 480) {
        if (level == 3) {
          amountRef.current.value = roundTotal(
            mins * lnminutes * ovrateRef * excess * deduct,
          );
        } else {
          const less = mins - 480;
          amountRef.current.value = roundTotal(
            480 * lnminutes * ovrateRef * deduct,
          );
          excessRef.current.value = roundTotal(
            less * lnminutes * ovrateRef * excess * deduct,
          );
        }
      } else {
        amountRef.current.value = roundTotal(
          mins * lnminutes * ovrateRef * deduct,
        );
        excessRef.current.value = "";
      }
    }

    if (selected == 2 || selected == 3) {
      amountRef.current.value = roundTotal(mins * lnminutes);
      excessRef.current.value = "";
    } else if (selected == 13 || selected == 14) {
      amountRef.current.value = roundTotal(mins * lnminutes * -1);
      excessRef.current.value = "";
    } else if (selected == 16 || selected == 19) {
      if (mins > 480 || mins < 60) {
        alert("Please check Number of Minutes!");
        amountRef.current.value = "";
        minsRef.current.value = "";
      } else {
        const rate = selected == 19 ? -1 : 1;
        amountRef.current.value = roundTotal(mins * lnminutes * 0.1 * rate);
        excessRef.current.value = "";
      }
    }
  };

  const selectedDays = () => {
    const selected = typeRef.current.value;
    const days = daysRef.current.value;

    if (
      selected == 4 ||
      selected == 5 ||
      selected == 6 ||
      selected == 8 ||
      selected == 9
    ) {
      amountRef.current.value = roundTotal(days * dailyrate);
      excessRef.current.value = "";
    } else if (selected == 11 || selected == 12 || selected == 15) {
      const rate = roundTotal(days * dailyrate);
      amountRef.current.value = -rate;
      excessRef.current.value = "";
    }
  };

  const clearInputs = () => {
    dateToAdjust.current.value = "";
    typeRef.current.value = "";
    typeOfOtRef.current.value = "";
    daysRef.current.value = "";
    amountRef.current.value = "";
    minsRef.current.value = "";
    excessRef.current.value = "";
  };

  return {
    user,
    PayFreq,
    dateToAdjust,
    typeRef,
    typeOfOtRef,
    typeAdj,
    typeOt,
    minsRef,
    daysRef,
    reasonRef,
    disOT,
    disMin,
    disDay,
    approverName,
    approverId,
    amountRef,
    excessRef,
    selectedMinutes,
    selectType,
    selectedOT,
    selectedDays,
    clearInputs,
  };
};

export default usePayrollAdjustments;
