import Modal from "@components/ui/Modal";
import useModalApplications from "@pages/Applications/Hooks/useModalApplications";
import Header from "./Header";
import { useSelector } from "react-redux";


const ModalApplications = ({ open, onClose }) => {
  const { user } = useSelector((state) => state.user);
  const {
    type,
    title,
    mode,
    setMode,
    setTitle,
    setType,
    startDateRef,
    endDateRef,
    applicationTypeRef,
    handleBtnCreate,
    handleBtnExtract,
  } = useModalApplications();

  const handleCloseModal = () => {
    setType("");
    setMode("Create");
    onClose();
  };

  const handleBack = () => {
    setType("");
    setMode("Create");
    setTitle("Application");
  };

  const refs = {
    startDateRef,
    endDateRef,
    applicationTypeRef,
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
          {...refs}
        />
      );
    } else if (type === "wfh") {
      content = <FormWFH closeModal={handleCloseModal} />;
    } else if (type === "leave") {
      content = <FormLeave closeModal={handleCloseModal} />;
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
      content = <FormCrd />;
    }
  }
  return (
    <Modal open={open} onClose={handleCloseModal}>
      <div
        className={`bg-white w-full -mt-40 rounded-xl dark:bg-dark dark:text-dark ${
          mode === "Create" ? "max-w-[600px]" : "w-[1100px]"
        }`}
      >
        <Header {...headerProps} />
        <div className="px-4 pb-7">{content}</div>
      </div>
    </Modal>
  );
};

export default ModalApplications;
