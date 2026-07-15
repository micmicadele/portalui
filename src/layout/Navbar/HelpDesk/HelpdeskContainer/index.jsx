import NotificationBanner from "@components/Notification/components/NotificationBanner";
import HelpDeskTabs from "../HelpdeskTabs";
import HelpdeskSkeleton from "../components/HelpdeskSkeleton";
import HelpdeskTable from "../HelpdeskTable";
import CreateConcern from "@components/Concerns/Modal/CreateConcern";
import RateModal from "@components/MyConcerns/components/RateModal";
import Forward from "@components/Concerns/Modal/Forward";
import Recommendation from "@components/Concerns/Modal/Recommendation";
import ConfirmModal from "@components/ui/ConfirmModal";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import {
  useGetAllConcernsQuery,
  usePostAcceptConcernMutation,
  usePostViewConcernMutation,
  useUpdateCheckingConcernMutation,
  useUpdateRateConcernMutation,
  usePostConcernMutation,
} from "@pages/HelpDesk/services/helpdeskSlice";
import { useState, useMemo, useEffect } from "react";
import useToggle from "@hooks/useToggle";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const HelpdeskContainer = () => {
  const userid = localStorage.getItem("empId");
  const [filterText, setFilterText] = useState("");
  const [status, setStatus] = useState("all");
  const [uid, setUid] = useState("");
  const [row, setRow] = useState({});
  const [type, setType] = useState("");
  const [loading, setLoading] = useToggle(false);
  const [openConfirm, setOpenConfirm] = useToggle(false);
  const [openForm, setOpenForm] = useToggle(false);
  const [openForward, setOpenForward] = useToggle(false);
  const [openRecommend, setOpenRecommend] = useToggle(false);
  const [openRate, setOpenRate] = useToggle(false);
  const { data, isLoading, refetch } = useGetAllConcernsQuery(userid);
  const [postConvo, { data: convo }] = usePostConcernMutation();
  const [acceptConvo, { data: accept }] = usePostAcceptConcernMutation();
  const [updateChecking, { data: checking }] =
    useUpdateCheckingConcernMutation();
  const [viewConvo, { data: view }] = usePostViewConcernMutation();
  const [rateConcern, { data: rate }] = useUpdateRateConcernMutation();
  const { user } = useSelector((state) => state.user);

  const handleAction = (data, type) => {
    setRow(data);
    setUid(data?.uid);
    setType(type);

    if (type == "accept" || type == "view" || type == "checking")
      return setOpenConfirm(true);
    if (type == "forward") return setOpenForward(true);
    if (type == "done") return setOpenRate(true);
  };

  const handleSubmit = async () => {
    const formdata = {
      uid: uid,
      empid: userid,
    };
    if (type == "accept") return await acceptConvo(formdata);
    if (type == "view") return await viewConvo(formdata);
    if (type == "checking") return await updateChecking(formdata);
  };

  const handleRate = async (rating) => {
    await rateConcern({ uid: uid, rate: rating });
  };

  const handleOpenForm = () => {
    setOpenForm(true);
  };

  const handleForm = async (formdata) => {
    setLoading(true);
    await postConvo(formdata);
    setLoading(false);
  };

  const content = isLoading ? (
    <HelpdeskSkeleton />
  ) : (
    <HelpdeskTable
      status={status}
      row={data}
      filterText={filterText}
      handleAction={handleAction}
    />
  );

  const totalPending = useMemo(() => {
    return data ? data.filter((obj) => obj.posted == 0).length : 0;
  }, [data]);

  useEffect(() => {
    if (data) {
      refetch();
      setOpenConfirm(false);
      setOpenRate(false);
      setOpenForm(false);
      toast.success("Success");
    }
  }, [accept, view, checking, rate, convo]);

  return (
    <>
      <div className="bg-white dark:bg-dark rounded-lg w-[95vw] max-w-[1400px] max-h-[90vh] overflow-hidden flex flex-col mx-4">
        <div className="flex items-center justify-between p-4 border-b dark:border-dark">
          <h3 className="font-bold text-xl dark:text-white">Helpdesk</h3>
          <div>
            <button
              onClick={handleOpenForm}
              className="rounded-md bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 mx-4 font-semibold"
            >
              Create Concern
            </button>
          </div>
        </div>

        {totalPending > 0 && user?.Department?.trim() == "MIS" && (
          <NotificationBanner
            message={`You have ${totalPending} pending concern${totalPending > 1 ? "s" : ""} that require support's attention.`}
          />
        )}

        <ConfirmModal
          open={openConfirm}
          onConfirm={handleSubmit}
          onCancel={() => setOpenConfirm((val) => !val)}
        />

        <HelpDeskTabs
          row={data}
          activeTab={status}
          onChangeTab={setStatus}
          filterText={filterText}
          setFilterText={setFilterText}
        />

        {content}

        <CreateConcern
          open={openForm}
          onClose={() => setOpenForm(false)}
          postConcern={handleForm}
          loading={loading}
        />
        <Forward
          uid={row?.uid}
          open={openForward}
          setOpen={setOpenForward}
          user={user}
        />
        <Recommendation
          {...row}
          open={openRecommend}
          setOpen={setOpenRecommend}
          empid={user?.EmpID}
        />

        <RateModal
          open={openRate}
          setOpen={setOpenRate}
          rateConcern={handleRate}
        />
      </div>
    </>
  );
};

export default HelpdeskContainer;
