import { instance } from "@lib/axios";
import { useEffect, useState } from "react";
import { useRef } from "react";
import { useSelector } from "react-redux";
import { useReactToPrint } from "react-to-print";
import { toast } from "react-toastify";

const usePayslip = () => {
  const { user } = useSelector((state) => state.user);

  const currentYear = new Date().getFullYear();
  const [passwordError, setPasswordError] = useState(false);
  const [formIsValid, setFormIsValid] = useState(false);
  const [showCutoff, setShowCutoff] = useState(false);
  const [reportType, setReportType] = useState("");
  const typeRef = useRef();
  const monthRef = useRef();
  const cutOffRef = useRef();
  const payYearRef = useRef();
  const passwordRef = useRef();

  // Printing
  const [data, setData] = useState([]);
  const [isPrinting, setIsPrinting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const componentRef = useRef(null);
  const promiseResolveRef = useRef(null);

  useEffect(() => {
    if (isPrinting && promiseResolveRef.current) {
      promiseResolveRef.current();
    }
  }, [isPrinting]);

  const handleTypeChange = () => {
    if (
      typeRef.current?.value === "Payroll" &&
      user?.PayFreq == "Semi-Monthly"
    ) {
      setShowCutoff(true);
    } else {
      setShowCutoff(false);
    }
  };

  const handlePasswordBlur = async (e) => {
    const old_password = e.target.value;

    const validatePassword = async () => {
      try {
        const response = await instance.post("api/validatePassword", {
          emp_id: user?.EmpID,
          old_password,
        });

        if (response?.status === 200) {
          setPasswordError(false);
          setFormIsValid(true);
        } else {
          console.error(response);
        }
      } catch (e) {
        setPasswordError(true);
        setFormIsValid(false);
      }
    };

    validatePassword();
  };

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onBeforeGetContent: () => {
      return new Promise(async (resolve) => {
        setIsLoading(true);

        const dataPost = {
          emp_id: user?.EmpID,
          month: monthRef.current?.value,
          year: payYearRef.current?.value,
          payFreq: user?.PayFreq,
          cutOff: cutOffRef.current?.value,
          type: typeRef.current?.value,
        };

        try {
          await window.open(
            `http://10.128.0.177:9000/hr-rest-api/api/reports/payslip/print-individual/${dataPost.month}/${dataPost.year}/${dataPost.emp_id}/${dataPost.emp_id}/employee`,
            "Payslip - " + dataPost.year,
            "width=1200,height=800,status=1,toolbar=1,menubar=1",
          );
          setIsPrinting(true);
          // const response = await instance.post("/api/payslip", dataPost);
          // if (response.status === 200) {
          //   promiseResolveRef.current = resolve;
          //   setData(response.data);
          // }
        } catch (e) {
          toast.error(e?.response?.data?.message);
          setData([]);
          setIsLoading(false);
        }

        setReportType(typeRef.current?.value);
        setIsLoading(false);
      });
    },
    onAfterPrint: () => {
      promiseResolveRef.current = null;
      setIsPrinting(false);
      setReportType("");
    },
  });

  // const resetInput = () => {
  //   typeRef.current.value = "";
  //   monthRef.current.value = "";
  //   cutOffRef.current.value = "";
  //   payYearRef.current.value = "";
  //   passwordRef.current.value = "";
  // };

  return {
    user,
    currentYear,
    passwordError,
    formIsValid,
    typeRef,
    monthRef,
    cutOffRef,
    payYearRef,
    passwordRef,
    handlePasswordBlur,
    handleTypeChange,
    showCutoff,
    reportType,
    isLoading,
    data,
    componentRef,
    handlePrint,
  };
};

export default usePayslip;
