import ApprovalIcon from "@mui/icons-material/Approval";
import Badge from "@components/Approval/Badge";
import Modal from "@components/ui/Modal";
import useToggle from "@hooks/useToggle";
import ApprovalContent from "./ApprovalContent";

const Approval = ({ count_appr }) => {
  const [open, setOpen] = useToggle(false);
  const appr_badge = count_appr > 0 ? <Badge no={count_appr} /> : "";

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-block p-3 hover:bg-gray-200 dark:hover:bg-dark-light hover:rounded-full duration-150 mt-1 relative w-full text-left"
        data-tut="Approvals"
      >
        <div className="flex items-center">
          <ApprovalIcon className="text-2xl cursor-pointer -mb-[2px]" />
          <p className="hidden xl:block mx-4 text-xl">Approvals</p>
        </div>
        {appr_badge}
      </button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <ApprovalContent onClose={() => setOpen(false)} />
      </Modal>
    </>
  );
};

export default Approval;
