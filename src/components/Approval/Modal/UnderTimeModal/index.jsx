import Modal from "@components/ui/Modal";
import CloseModal from "@components/ui/Modal/CloseModal";
import FormUnderTime from "./FormUnderTime";
import Button from "@components/Approval/Button";
import useApproval from "@pages/Approval/hooks/useApproval";

const UnderTimeModal = ({ open, setOpen, data }) => {
  const handleModal = () => {
    setOpen(false);
  };

  const formdata = {
    records: [data],
    empid: data.EmpId,
    userid: localStorage.getItem("empId"),
  };
  const { approveUT, disapproveUT } = useApproval();

  const handleApprove = async () => {
    await approveUT(formdata);
    handleModal();
  };

  const handleDisapprove = async () => {
    await disapproveUT(formdata);
    handleModal();
  };

  return (
    <Modal open={open} onClose={handleModal}>
      <div className="bg-white max-w-[650px] w-full m-10 p-2 rounded-xl dark:bg-dark dark:text-dark">
        <CloseModal close={handleModal} title="Approval Form" />
        <FormUnderTime data={data} />
        <Button approve={handleApprove} disapprove={handleDisapprove} />
      </div>
    </Modal>
  );
};
export default UnderTimeModal;
