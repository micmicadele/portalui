import Modal from "@components/ui/Modal";
import CloseModal from "@components/ui/Modal/CloseModal";
import ConcernSkeleton from "@layout/Navbar/HelpDesk/components/ConcernSkeleton";
import MessageHeader from "./Message/MessageHeader";
import Form from "./Form";
import Message from "./Message";
import { useSelector } from "react-redux";

const Concerns = ({
  uid,
  open,
  setOpen,
  concern,
  loadingConcern,
  convo,
  loadingConvo,
}) => {
  const { user } = useSelector((state) => state.user);
  const messages =
    convo?.length != 0 ? (
      convo?.map((data, index) => {
        return (
          <Message
            index={index}
            empid={user?.EmpID}
            data={data}
            isLoading={loadingConvo}
          />
        );
      })
    ) : (
      <ConcernSkeleton />
    );
  const title = "Ticket #" + uid;
  const handleModal = () => {
    setOpen(false);
  };
  return (
    <Modal open={open} onClose={() => {}}>
      <div className="bg-white max-w-[650px] w-full m-10 p-2 rounded-xl dark:bg-dark dark:text-dark">
        <CloseModal close={handleModal} title={title} />
        <div className="max-h-[400px] overflow-y-auto py-2">
          <MessageHeader
            empid={user?.EmpID}
            data={concern}
            isLoading={loadingConcern}
          />
          {messages}
        </div>
        <div className="w-full mt-4">
          <Form uid={uid} user={user} />
        </div>
      </div>
    </Modal>
  );
};

export default Concerns;
