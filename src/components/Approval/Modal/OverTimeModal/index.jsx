import Modal from "@components/ui/Modal";
import CloseModal from "@components/ui/Modal/CloseModal";
import FormOT from "./FormOT";
import Button from "@components/Approval/Button";
import useApproval from "@pages/Approval/hooks/useApproval";

const OverTimeModal = ({ open, setOpen, data }) => {
  const handleModal = () => {
    setOpen(false);
  };

  const { approveOT, disapproveOT } = useApproval();

  const formdata = {
    records: [data],
    empid: data.EmpId,
    userid: localStorage.getItem("empId"),
  };

  const handleApprove = async () => {
    await approveOT(formdata);
    handleModal();
  };

  const handleDisapprove = async () => {
    await disapproveOT(formdata);
    handleModal();
  };

  return (
    <Modal open={open} onClose={handleModal}>
      <div className="bg-white max-w-[650px] w-full m-10 p-2 rounded-xl dark:bg-dark dark:text-dark">
        <CloseModal close={handleModal} title="Approval Form" />
        <FormOT data={data} />
        <Button approve={handleApprove} disapprove={handleDisapprove} />
      </div>
    </Modal>
  );
};
export default OverTimeModal;
