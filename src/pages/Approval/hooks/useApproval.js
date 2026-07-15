import { useEffect } from "react";
import {
  usePostApproveCrdMutation,
  usePostApproveLTMutation,
  usePostApproveLvMutation,
  usePostApproveOBTMutation,
  usePostApproveOBLMutation,
  usePostApproveOtMutation,
  usePostApproveUtMutation,
  usePostApproveWfhMutation,
  usePostDisapproveCrdMutation,
  usePostDisapproveLTMutation,
  usePostDisapproveLvMutation,
  usePostDisapproveOBTMutation,
  usePostDisapproveOBLMutation,
  usePostDisapproveOtMutation,
  usePostDisapproveUtMutation,
  usePostDisapproveWfhMutation,
} from "../services/approvalSlice.js";
import { toast } from "react-toastify";

const useApproval = () => {
  const [approveCrd, { data: apprvcrd }] = usePostApproveCrdMutation();
  const [approveLT, { data: apprvlt }] = usePostApproveLTMutation();
  const [approveLv, { data: apprvlv }] = usePostApproveLvMutation();
  const [approveOBT, { data: apprvobt }] = usePostApproveOBTMutation();
  const [approveOBL, { data: apprvobl }] = usePostApproveOBLMutation();
  const [approveOT, { data: apprvot }] = usePostApproveOtMutation();
  const [approveUT, { data: apprvut }] = usePostApproveUtMutation();
  const [approveWFH, { data: apprvwfh }] = usePostApproveWfhMutation();

  const [disapproveCrd, { data: discrd }] = usePostDisapproveCrdMutation();
  const [disapproveLT, { data: dislt }] = usePostDisapproveLTMutation();
  const [disapproveLv, { data: dislv }] = usePostDisapproveLvMutation();
  const [disapproveOBT, { data: disobt }] = usePostDisapproveOBTMutation();
  const [disapproveOBL, { data: disobl }] = usePostDisapproveOBLMutation();
  const [disapproveOT, { data: disot }] = usePostDisapproveOtMutation();
  const [disapproveUT, { data: disut }] = usePostDisapproveUtMutation();
  const [disapproveWFH, { data: diswfh }] = usePostDisapproveWfhMutation();

  const handleRequestStatus = (status, type) => {
    if (status == "" || status == null) return;
    const types = ["approved", "disapproved"];
    if (status == 401) return toast.error("Failed to " + types[type] + "!");
    if (status == 201)
      return toast.success("Successfully " + types[type] + "!");
  };

  useEffect(() => {
    handleRequestStatus(apprvcrd?.status, 0);
    handleRequestStatus(apprvlt?.status, 0);
    handleRequestStatus(apprvlv?.status, 0);
    handleRequestStatus(apprvobt?.status, 0);
    handleRequestStatus(apprvobl?.status, 0);
    handleRequestStatus(apprvot?.status, 0);
    handleRequestStatus(apprvut?.status, 0);
    handleRequestStatus(apprvwfh?.status, 0);
    handleRequestStatus(discrd?.status, 1);
    handleRequestStatus(dislt?.status, 1);
    handleRequestStatus(dislv?.status, 1);
    handleRequestStatus(disobt?.status, 1);
    handleRequestStatus(disobl?.status, 1);
    handleRequestStatus(disot?.status, 1);
    handleRequestStatus(disut?.status, 1);
    handleRequestStatus(diswfh?.status, 1);
  }, [
    apprvcrd,
    apprvlt,
    apprvlv,
    apprvobt,
    apprvobl,
    apprvot,
    apprvut,
    apprvwfh,
    discrd,
    dislt,
    dislv,
    disobt,
    disobl,
    disot,
    disut,
    diswfh,
  ]);

  const getMessage = (approve, type) => {
    const approve_message = approve == 1 ? "approve" : "disapprove";
    const filed_type = {
      crd: "Change Rest Day",
      late: "Late Arrival Consideration",
      lv: "Leave",
      obl: "Official Business Trip",
      obl: "Official Business Lunch",
      ot: "Overtime",
      ut: "Undertime",
      wfh: "Work From Home",
    };

    return (
      "Are you sure you want to " +
      approve_message +
      " " +
      filed_type[type] +
      "?"
    );
  };

  return {
    getMessage,
    approveCrd,
    approveLT,
    approveLv,
    approveOBT,
    approveOBL,
    approveOT,
    approveUT,
    approveWFH,
    disapproveCrd,
    disapproveLT,
    disapproveLv,
    disapproveOBT,
    disapproveOBL,
    disapproveOT,
    disapproveUT,
    disapproveWFH,
  };
};

export default useApproval;
