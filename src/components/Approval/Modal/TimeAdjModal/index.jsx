import Modal from "@components/ui/Modal";
import CloseModal from "@components/ui/Modal/CloseModal";
import FormTimeAdj from "./FormTimeAdj";
import Button from "@components/Approval/Button";
import { useSelector } from "react-redux";
import useApproval from "@pages/Approval/hooks/useApproval";

const TimeAdjModal = ({ open, setOpen, data }) => {
  const handleModal = () => {
    setOpen(false);
  };
  const { approveLv, disapproveLv } = useApproval();
  const userid = localStorage.getItem("empId");

  const handleApprove = async () => {
    const formdata = {
      records: [data],
      empid: data.EmpId,
      userid: userid,
    };

    await approveLv(formdata);
    handleModal();
  };
  const handleDisapprove = async () => {
    const formdata = {
      records: [data],
      empid: data.EmpId,
      userid: userid,
    };
    await disapproveLv(formdata);
    handleModal();
  };

  return (
    <Modal open={open} onClose={handleModal}>
      <div className="bg-white max-w-[650px] w-full m-10 p-2 rounded-xl dark:bg-dark dark:text-dark">
        <CloseModal close={handleModal} title="Approval Form" />
        <FormTimeAdj data={data} />
        <Button approve={handleApprove} disapprove={handleDisapprove} />
      </div>
    </Modal>
  );
};
export default TimeAdjModal;
