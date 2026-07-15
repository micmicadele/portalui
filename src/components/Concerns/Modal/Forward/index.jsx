import Modal from "@components/ui/Modal";
import {
  useGetForwardedToQuery,
  useUpdateForwardConcernMutation,
} from "@pages/HelpDesk/services/helpdeskSlice";
import Input from "@components/ui/Input";
import CloseModal from "@components/ui/Modal/CloseModal";
import ForwardToInboxIcon from "@mui/icons-material/ForwardToInbox";
import { useEffect, useRef } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Forward = ({ uid, user, open, setOpen }) => {
  const forwardRef = useRef();
  const [updateForward, { data: forward }] = useUpdateForwardConcernMutation();
  const { data, isLoading } = useGetForwardedToQuery();
  const nav = useNavigate();

  useEffect(() => {
    if (forward?.status === 201) {
      toast.success(forward?.message);
      nav("/helpdesk");
    }
  }, [forward]);

  const employees = data?.map((element) => ({
    label: element.EmpName,
    value: element.EmpID,
  }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      uid: uid,
      empid: user?.EmpID,
      forwardedto: forwardRef?.current?.value,
    };

    updateForward(data);
  };

  const handleModal = () => {
    setOpen(false);
  };
  if (!isLoading) {
    return (
      <Modal open={open} onClose={handleModal} zIndex={5100}>
        <div className="bg-white max-w-[350px] w-full m-10 p-2 rounded-xl dark:bg-dark dark:text-dark">
          <CloseModal close={handleModal} />
          <div className="p-2 ">
            <form onSubmit={handleSubmit}>
              <Input
                label="Forward To"
                select="true"
                ref={forwardRef}
                choices={employees}
              />
              <div className="flex flex-row-reverse mx-1 mt-4">
                <button className="bg-green-500 hover:bg-green-600 active:bg-green-700 text-white p-2 rounded-lg ">
                  <ForwardToInboxIcon />
                </button>
              </div>
            </form>
          </div>
        </div>
      </Modal>
    );
  }
};

export default Forward;
