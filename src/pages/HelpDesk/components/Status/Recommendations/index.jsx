import { DateFormatter } from "@utils/DateFormatter";
import { useSelector } from "react-redux";
import UserIcon from "@components/User/UserIcon";
import Concerns from "@components/Concerns";
import Recommendation from "@components/Concerns/Modal/Recommendation";
import {
  usePostConcernConvoMutation,
  usePostSingleConcernMutation,
} from "@pages/HelpDesk/services/helpdeskSlice";
import useToggle from "@hooks/useToggle";
const Recommendations = ({
  uid,
  encoded_id,
  encoded_by,
  encodedbranch,
  recommendation,
  seen_by,
  recommended_by,
  particulars,
  encoded_date,
}) => {
  const [singleConcern, { data: concern, isLoading: loadingConcern }] =
    usePostSingleConcernMutation();
  const [concernConvo, { data: convo, isLoading: loadingConvo }] =
    usePostConcernConvoMutation();
  const [open, setOpen] = useToggle(false);
  const { user } = useSelector((state) => state.user);
  const [openRecommend, setOpenRecommed] = useToggle(false);

  const SeenByName =
    seen_by == "" ? (
      ""
    ) : (
      <div className="text-gray-500 text-xs">Seen By: {seen_by}</div>
    );

  const handleModal = () => {
    const formData = new FormData();
    formData.append("uid", uid);
    setOpen(true);
    singleConcern(formData);
    concernConvo(formData);
  };

  return (
    <>
      <div className="p-2">
        <div
          className="py-2 rounded-xl hover:bg-gray-200 dark:hover:bg-dark-light cursor-pointer"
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
          <div className="text-gray-500 text-xs">
            Recommeded By: {recommended_by}
          </div>
        </div>
      </div>
      <Recommendation
        uid={uid}
        open={openRecommend}
        setOpen={setOpenRecommed}
        empid={user?.EmpID}
        caption={particulars}
        encoded_by={encoded_by}
      />
      <Concerns
        uid={uid}
        open={open}
        setOpen={setOpen}
        concern={concern}
        loadingConcern={loadingConcern}
        convo={convo}
        loadingConvo={loadingConvo}
      />
    </>
  );
};

export default Recommendations;
