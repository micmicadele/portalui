import UserIcon from "@components/User/UserIcon";
import LastPageIcon from "@mui/icons-material/LastPage";
import DoneIcon from "@mui/icons-material/Done";
import Concerns from "@components/Concerns";
import Forward from "@components/Concerns/Modal/Forward";
import ButtonRecommendation from "@components/Concerns/Form/Buttons/ButtonRecommendation";
import Recommendation from "@components/Concerns/Modal/Recommendation";

import {
  usePostConcernConvoMutation,
  usePostSingleConcernMutation,
  usePostAcceptConcernMutation,
} from "@pages/HelpDesk/services/helpdeskSlice";
import { Tooltip } from "@mui/material";
import { DateFormatter } from "@utils/DateFormatter";
import { useSelector } from "react-redux";
import useToggle from "@hooks/useToggle";
import { useEffect } from "react";
const Pending = ({
  uid,
  encoded_id,
  encoded_by,
  forwarded_by,
  forwarded_to,
  seen_by,
  encodedbranch,
  particulars,
  encoded_date,
}) => {
  const [singleConcern, { data: concern, isLoading: loadingConcern }] =
    usePostSingleConcernMutation();
  const [concernConvo, { data: convo, isLoading: loadingConvo }] =
    usePostConcernConvoMutation();
  const [acceptConcern, { data: accept }] = usePostAcceptConcernMutation();

  const [open, setOpen] = useToggle(false);
  const [openForward, setOpenForward] = useToggle(false);
  const [openRecommend, setOpenRecommed] = useToggle(false);
  const { user } = useSelector((state) => state.user);

  const handleModal = () => {
    const formData = new FormData();
    formData.append("uid", uid);
    setOpen(true);
    singleConcern(formData);
    concernConvo(formData);
  };

  const handleForwardModal = () => {
    setOpenForward(true);
  };

  const handlAcceptConcern = async () => {
    const RequestData = {
      uid: uid,
      empid: user?.EmpID,
    };

    if (confirm("Are you sure you would approved this concern?")) {
      await acceptConcern(RequestData);
    }
  };

  const SeenByName =
    seen_by == "" ? (
      ""
    ) : (
      <div className="text-gray-500 text-xs">Seen By: {seen_by}</div>
    );

  const ForwardByName =
    forwarded_by == "" ? (
      ""
    ) : (
      <div className="text-gray-500 text-xs">Forward By: {forwarded_by}</div>
    );

  const ForwardToName =
    forwarded_to == "" ? (
      ""
    ) : (
      <div className="text-gray-500 text-xs">Forward To: {forwarded_to}</div>
    );

  const isForwarded =
    forwarded_by != "" ? (
      <div></div>
    ) : (
      <Tooltip title="Forward To">
        <button
          className="w-full hover:bg-gray-200 dark:hover:bg-dark-light p-2 rounded-md flex justify-center gap-4"
          onClick={handleForwardModal}
        >
          <LastPageIcon />
          Forward To
        </button>
      </Tooltip>
    );

  useEffect(() => {
    if (accept?.status === 201) {
      toast.success(accept?.message);
    }
  }, [accept]);

  return (
    <>
      <div className="p-2">
        <div
          className="py-2 rounded-xl hover:bg-gray-200 cursor-pointer dark:hover:bg-dark-light"
          data-tut="concern-data"
          onClick={handleModal}
        >
          <div className="flex gap-2 items-center px-4">
            <div className="basis-[50px]">
              <UserIcon employeeId={encoded_id} />
            </div>
            <div className="flex w-full justify-between">
              <div className={`flex flex-col text-sm`}>
                <p className="font-bold text-primary-green">{encoded_by}</p>
                <p className="text-sm">{encodedbranch}</p>
                <p className="text-xs text-gray-500">
                  {DateFormatter(encoded_date)}
                </p>
              </div>
            </div>
          </div>
          <div className="px-8">
            <p className="mt-2" style={{ whiteSpace: "pre-line" }}>
              {particulars}
            </p>
          </div>
        </div>
        <div className="px-6">
          {SeenByName}
          {ForwardByName}
          {ForwardToName}
        </div>
        <div
          className="flex justify-around gap-2 p-2"
          data-tut="concern-buttons"
        >
          <ButtonRecommendation setOpen={setOpenRecommed} />
          {isForwarded}
          <Tooltip title="Approve">
            <button
              className="w-full hover:bg-gray-200 p-2 rounded-md flex justify-center gap-4 dark:hover:bg-dark-light"
              onClick={handlAcceptConcern}
            >
              <DoneIcon />
              Accept
            </button>
          </Tooltip>
        </div>
      </div>
      <Concerns
        uid={uid}
        open={open}
        setOpen={setOpen}
        concern={concern}
        loadingConcern={loadingConcern}
        convo={convo}
        loadingConvo={loadingConvo}
      />
      <Forward
        uid={uid}
        open={openForward}
        setOpen={setOpenForward}
        user={user}
      />
      <Recommendation
        uid={uid}
        open={openRecommend}
        setOpen={setOpenRecommed}
        empid={user?.EmpID}
        particulars={particulars}
        encoded_by={encoded_by}
      />
    </>
  );
};

export default Pending;
