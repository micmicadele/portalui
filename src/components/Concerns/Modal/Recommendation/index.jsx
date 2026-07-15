import Modal from "@components/ui/Modal";
import CloseModal from "@components/ui/Modal/CloseModal";
import ForwardToInboxIcon from "@mui/icons-material/ForwardToInbox";
import Input from "@components/ui/Input";
import { usePostRecommendConcernMutation } from "@pages/HelpDesk/services/helpdeskSlice";
import { useEffect, useRef } from "react";
import { toast } from "react-toastify";

const Recommendation = ({
  uid,
  open,
  setOpen,
  empid,
  particulars,
  encoded_by,
}) => {
  const messageRef = useRef();
  const encodedRef = useRef();
  const captionRef = useRef();

  const [recommedConcern, { data }] = usePostRecommendConcernMutation();

  const handleModal = () => {
    setOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const RequestData = {
      uid,
      empid,
      recmsg: messageRef?.current?.value,
    };

    if (confirm("Are you sure you want to recommend this concern?")) {
      recommedConcern(RequestData);
    }
  };

  useEffect(() => {
    if (data?.status === 201) {
      toast.success(data?.message);
      setOpen(false);
    }
  }, [data]);

  return (
    <>
      <Modal open={open} onClose={handleModal}>
        <div className="bg-white max-w-[400px] w-full m-10 p-2 rounded-xl dark:bg-dark dark:text-dark">
          <CloseModal close={handleModal} title="Recommendation" />
          <div className="p-2">
            <form onSubmit={handleSubmit}>
              <Input
                ref={encodedRef}
                value={encoded_by}
                disabled
                label="Encoder Name"
              />
              <Input
                textarea="true"
                ref={captionRef}
                label="Particulars"
                value={particulars}
                disabled
              />
              <Input textarea="true" ref={messageRef} label="Message" />
              <div className="flex flex-row-reverse mt-4">
                <button className="bg-green-600 flex gap-2 hover:bg-green-700 active:bg-green-800 text-white p-2 rounded-lg">
                  Send
                  <ForwardToInboxIcon />
                </button>
              </div>
            </form>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default Recommendation;
