import Tooltip from "@components/ui/Tooltip";
import RateModal from "../RateModal";
import useToggle from "@hooks/useToggle";
import DoneIcon from "@mui/icons-material/Done";
import { useUpdateDoneConcernMutation } from "@pages/HelpDesk/services/helpdeskSlice";
import { toast } from "react-toastify";
import { useEffect } from "react";

const ButtonActions = ({ uid }) => {
  const [open, setOpen] = useToggle(false);

  const [updateDone, { data }] = useUpdateDoneConcernMutation();

  useEffect(() => {
    if (data?.status == 201) {
      toast.success(`${data?.message}`);
      setOpen(true);
    } else if (data?.status == 401) {
      toast.error(`${data?.message}`);
    }
  }, [data]);

  const handleDoneConcern = async () => {
    await updateDone({ uid: uid });
  };
  return (
    <>
      <Tooltip text="Done">
        <button
          className="w-full hover:bg-gray-200 dark:hover:bg-dark-light p-2 rounded-md flex justify-center gap-4"
          onClick={handleDoneConcern}
        >
          <DoneIcon />
          Done
        </button>
      </Tooltip>
      <RateModal uid={uid} open={open} setOpen={setOpen} />
    </>
  );
};

export default ButtonActions;
