import React, { useRef, useState } from "react";
import { toast } from "react-toastify";

const useModalApplications = () => {
  const [type, setType] = useState("");
  const [mode, setMode] = useState("Create");
  const [leaveType, setLeaveType] = useState("");
  const [applicationType, setApplicationType] = useState("");

  const [title, setTitle] = useState("Application");
  const startDateRef = useRef();
  const endDateRef = useRef();

  const handleBtnCreate = () => {
    if (applicationType === "") {
      toast.warn("Please select a type first.");
      return;
    }
    setType(applicationType);
    setMode("Create");
  };

  const handleBtnExtract = () => {
    if (applicationType === "") return;
    setType(applicationType);
    setMode("Extract");
  };

  return {
    type,
    mode,
    setMode,
    setType,
    title,
    setTitle,
    leaveType,
    setLeaveType,
    applicationType,
    setApplicationType,
    startDateRef,
    endDateRef,
    handleBtnCreate,
    handleBtnExtract,
  };
};

export default useModalApplications;
