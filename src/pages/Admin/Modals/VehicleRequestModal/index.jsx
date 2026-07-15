import { useEffect, useState } from "react";
import Modal from "@components/ui/Modal";
import ModalContent from "./ModalContent";
import AddRequest from "./ModalContent/add";
import useAddRequest from "./hooks/useAddRequest";
import Header from "./Header";
import { usePostVRequestMutation } from "@pages/Admin/services/trdetailsSlice";
import { toast } from "react-toastify";

const ModalApplications = ({ open, onClose }) => {
  const { mode, setMode } = useAddRequest();
  const [brcode, setBrcode] = useState("Code");
  const [TrNumber, setTrNumber] = useState("");
  const [postRequest, { data }] = usePostVRequestMutation();

  const handlePost = async (vehicle) => {
    await postRequest(vehicle);
  };

  let content = "";

  if (mode === "") {
    content = (
      <>
        <Header
          closeModal={onClose}
          setMode={setMode}
          brcode={brcode}
          setBrcode={setBrcode}
          TrNumber={TrNumber}
          setTrNumber={setTrNumber}
        />
        <ModalContent />
      </>
    );
  } else if (mode === "New" || mode === "Edit") {
    content = (
      <AddRequest
        handlePost={handlePost}
        brcode={brcode}
        mode={mode}
        TrNumber={TrNumber}
      />
    );
  }

  useEffect(() => {
    if (data?.status == 201) {
      toast.success("Successfully save!");
      onClose();
    }
  }, [data]);

  return (
    <>
      <Modal open={open} onClose={onClose}>
        <div
          className={`bg-white rounded-xl dark:bg-dark dark:text-dark ${"w-[1000px]"} my-auto`}
        >
          {content}
        </div>
      </Modal>
      ;
    </>
  );
};

export default ModalApplications;
