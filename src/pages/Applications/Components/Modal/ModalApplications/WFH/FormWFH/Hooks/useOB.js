import { useRef, useState, useEffect } from "react";
import useToggle from "@hooks/useToggle";
import { instance } from "@lib/axios";
import { useSelector } from "react-redux";
import { ConvertDateTime } from "@utils/DateFormatter";

const useOB = () => {
  const [errorDateFrom, setErrorDateFrom] = useToggle(false);
  const [approverId, setApproverId] = useState("");
  const [approverName, setAppoverName] = useState("");
  const { user } = useSelector((state) => state.user);
  const [employees, setEmployees] = useState([]);
  const [branches, setBranches] = useState([]);
  const originRef = useRef();
  const destinationRef = useRef();
  const dateTimeRef = useRef();
  const noOfDaysRef = useRef();
  const purposeRef = useRef();
  const transpoRef = useRef();
  const diemRef = useRef();
  const othersRef = useRef();
  const forwardToRef = useRef();
  const notedByRef = useRef();
  const approvedByRef = useRef();
  const contactPersonRef = useRef();

  useEffect(() => {
    const getApprover = async () => {
      const response = await instance.get(`/api/approver/${user?.EmpID}`);

      if (response.status === 200) {
        setApproverId(response.data?.approver_id);
        setAppoverName(response.data?.name);
      }
    };

    const getBranches = async () => {
      const response = await instance.get("/api/branch");
      const branches = response?.data.map((x) => ({
        label: x?.Division.trim(),
        value: x?.Division.trim(),
      }));
      setBranches(branches);
    };

    const getEmployees = async () => {
      const response = await instance.get("/api/employee");
      const employees = response?.data.map((x) => ({
        value: `${x?.Lname}, ${x?.Fname}`,
        label: x?.EmpID,
      }));
      setEmployees(employees);
    };

    getBranches();
    getEmployees();
    getApprover();
  }, []);

  const handleChangeDateFrom = async (e) => {
    const data = {
      EmpId: user?.EmpID,
      DepDate: ConvertDateTime(e.target.value),
    };
    const response = await instance.post("/api/obFiled", { ...data });
    if (response?.data?.isFiled != 0) {
      setErrorDateFrom(true);
    } else {
      setErrorDateFrom(false);
    }
  };

  return {
    user,
    originRef,
    destinationRef,
    dateTimeRef,
    noOfDaysRef,
    purposeRef,
    transpoRef,
    diemRef,
    othersRef,
    forwardToRef,
    notedByRef,
    approvedByRef,
    contactPersonRef,
    employees,
    branches,
    approverId,
    approverName,
    errorDateFrom,
    handleChangeDateFrom,
  };
};

export default useOB;
