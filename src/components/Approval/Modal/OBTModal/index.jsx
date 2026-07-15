import Modal from "@components/ui/Modal";
import CloseModal from "@components/ui/Modal/CloseModal";
import FormOBT from "./FormOBT";
import Button from "@components/Approval/Button";
import useApproval from "@pages/Approval/hooks/useApproval";

const OBTModal = ({ open, setOpen, data }) => {
  const handleModal = () => {
    setOpen(false);
  };

  const formdata = {
    records: [data],
    empid: data.EmpId,
    userid: localStorage.getItem("empId"),
  };

  const { approveOBT, disapproveOBT } = useApproval();

  const handleApprove = async () => {
    await approveOBT(formdata);
    handleModal();
  };
  const handleDisapprove = async () => {
    await disapproveOBT(formdata);
    handleModal();
  };

  return (
    <Modal open={open} onClose={handleModal}>
      <div className="bg-white max-w-[650px] w-full m-10 p-2 rounded-xl dark:bg-dark dark:text-dark">
        <CloseModal close={handleModal} title="Approval Form" />
        <FormOBT data={data} />
        <Button approve={handleApprove} disapprove={handleDisapprove} />
      </div>
    </Modal>
  );
};
export default OBTModal;
