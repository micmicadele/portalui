import Modal from "@components/ui/Modal";
import CloseModal from "@components/ui/Modal/CloseModal";
import FormCrd from "./FormCrd";
import Button from "@components/Approval/Button";
import useApproval from "@pages/Approval/hooks/useApproval";

const CRDModal = ({ open, setOpen, data }) => {
  const handleModal = () => {
    setOpen(false);
  };

  const formdata = {
    records: [data],
    empid: data.EmpId,
    userid: localStorage.getItem("empId"),
  };

  const { approveCrd, disapproveCrd } = useApproval();

  const handleApprove = async () => {
    await approveCrd(formdata);
    handleModal();
  };

  const handleDisapprove = async () => {
    await disapproveCrd(formdata);
    handleModal();
  };

  return (
    <Modal open={open} onClose={handleModal}>
      <div className="bg-white max-w-[650px] w-full m-10 p-2 rounded-xl dark:bg-dark dark:text-dark">
        <CloseModal close={handleModal} title="Approval Form" />
        <FormCrd data={data} />
        <Button approve={handleApprove} disapprove={handleDisapprove} />
      </div>
    </Modal>
  );
};
export default CRDModal;
