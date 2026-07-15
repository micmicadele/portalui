import Modal from "@components/ui/Modal";
import useModalApplications from "@pages/Applications/Hooks/useModalApplications";
import FormCrd from "./Crd/FormCrd";
import FormIndex from "./FormIndex";
import FormLT from "./LTConsideration/FormLT";
import FormLeave from "./Leave/FormLeave";
import FormObl from "./Obl/FormObl";
import FormObt from "./Obt/FormObt";
import FormOvertime from "./Overtime/FormOvertime";
import FormUndertime from "./Undertime/FormUndertime";
import FormWFH from "./WFH/FormWFH";
import Header from "./Header";
import ExtractWFH from "./WFH/ExtractWFH";
import { useSelector } from "react-redux";
import ExtractLT from "./LTConsideration/ExtractLT";
import ExtractLeave from "./Leave/ExtractLeave";
import ExtractOvertime from "./Overtime/ExtractOvertime";
import ExtractObl from "./Obl/ExtractObl";
import ExtractUndertime from "./Undertime/ExtractUndertime";
import ExtractObt from "./Obt/ExtractObt";
import ExtractCrd from "./Crd/ExtractCrd";

const ModalApplications = ({ open, onClose }) => {
  const { user } = useSelector((state) => state.user);
  const {
    type,
    title,
    mode,
    setMode,
    setTitle,
    setType,
    leaveType,
    setLeaveType,
    applicationType,
    setApplicationType,
    startDateRef,
    endDateRef,
    handleBtnCreate,
    handleBtnExtract,
  } = useModalApplications();

  const handleCloseModal = () => {
    handleBack();
    onClose();
  };

  const handleBack = () => {
    setType("");
    setMode("Create");
    setTitle("Application");
  };

  const headerProps = {
    handleBack,
    handleCloseModal,
    type,
    title,
  };

  const extractProps = {
    closeModal: handleCloseModal,
    startDate: startDateRef.current?.value,
    endDate: endDateRef.current?.value,
    emp_id: user?.EmpID,
  };

  let content = "";

  if (mode === "Create") {
    if (type === "") {
      content = (
        <FormIndex
          onClickBtnCreate={handleBtnCreate}
          onClickBtnExtract={handleBtnExtract}
          applicationType={applicationType}
          setApplicationType={setApplicationType}
          startDateRef={startDateRef}
          endDateRef={endDateRef}
        />
      );
    } else if (type === "wfh") {
      content = <FormWFH closeModal={handleCloseModal} />;
    } else if (type === "leave") {
      content = (
        <FormLeave
          closeModal={handleCloseModal}
          leaveType={leaveType}
          setLeaveType={setLeaveType}
        />
      );
    } else if (type === "undertime") {
      content = <FormUndertime closeModal={handleCloseModal} />;
    } else if (type === "overtime") {
      content = <FormOvertime closeModal={handleCloseModal} />;
    } else if (type === "obl") {
      content = <FormObl closeModal={handleCloseModal} />;
    } else if (type === "obt") {
      content = <FormObt closeModal={handleCloseModal} />;
    } else if (type === "crd") {
      content = <FormCrd closeModal={handleCloseModal} />;
    } else if (type === "late") {
      content = <FormLT closeModal={handleCloseModal} />;
    }
  } else if (mode === "Extract") {
    if (type === "wfh") {
      content = <ExtractWFH {...extractProps} />;
    } else if (type === "leave") {
      content = <ExtractLeave {...extractProps} />;
    } else if (type === "undertime") {
      content = <ExtractUndertime {...extractProps} />;
    } else if (type === "overtime") {
      content = <ExtractOvertime {...extractProps} />;
    } else if (type === "obl") {
      content = <ExtractObl {...extractProps} />;
    } else if (type === "obt") {
      content = <ExtractObt {...extractProps} />;
    } else if (type === "crd") {
      content = <ExtractCrd {...extractProps} />;
    } else if (type === "late") {
      content = <ExtractLT {...extractProps} />;
    }
  }
  return (
    <Modal open={open} onClose={() => {}}>
      <div
        className={`bg-white w-full rounded-xl dark:bg-dark dark:text-dark max-h-[600px] overflow-y-auto ${
          mode === "Create" ? "max-w-[600px]" : "max-w-[1100px]"
        }`}
      >
        <Header {...headerProps} />
        <div className="px-4 pb-7">{content}</div>
      </div>
    </Modal>
  );
};

export default ModalApplications;
