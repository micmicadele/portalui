import { RiNotification2Line } from "react-icons/ri";
import Badge from "@components/Approval/Badge";
import Modal from "@components/ui/Modal";
import useToggle from "@hooks/useToggle";
import ObArrival from "../ObArrival";
import NotificationContent from "./NotificationContent";
import ApprovalContent from "../Approval/ApprovalContent";
import { useState } from "react";

const Notification = ({ count }) => {
  const [open, setOpen] = useToggle(false);
  const [approvalType, setApprovalType] = useState("lv");
  const [arrivalModalOpen, setArrivalModalOpen] = useToggle(false);
  const [approvalModalOpen, setApprovalModalOpen] = useToggle(false);
  const notif_badge = count > 0 ? <Badge no={count} /> : "";

  const handleOpenApprovalModal = (type) => {
    const appType = type.split("/")[1];
    setApprovalType(appType);
    setApprovalModalOpen(true);
  };

  const handleOpenModal = (type) => {
    if (type.includes("Lvobotwfh")) return handleOpenApprovalModal(type);
    if (type == "obarrival") return setArrivalModalOpen(true);
  };

  let content = null;

  if (approvalModalOpen)
    content = (
      <ApprovalContent
        onClose={() => setApprovalModalOpen(false)}
        initialType={approvalType}
      />
    );
  else if (arrivalModalOpen)
    content = <ObArrival onClose={() => setArrivalModalOpen(false)} />;
  else
    content = (
      <NotificationContent
        openModal={handleOpenModal}
        onClose={() => setOpen(false)}
      />
    );

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-block p-3 hover:bg-gray-200 dark:hover:bg-dark-light hover:rounded-full duration-150 mt-1 relative w-full text-left"
        data-tut="Notifications"
      >
        <div className="flex items-center">
          <RiNotification2Line className="text-2xl cursor-pointer -mb-[2px]" />
          <p className="hidden xl:block mx-4 text-xl">Notifications</p>
        </div>
        {notif_badge}
      </button>

      <Modal open={open} onClose={() => setOpen(false)}>
        {content}
      </Modal>
    </>
  );
};

export default Notification;
