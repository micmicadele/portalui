import UserIcon from "@components/User/UserIcon";
import Concerns from "@components/Concerns";
import { DateFormatter } from "@utils/DateFormatter";
import {
  usePostSingleConcernMutation,
  usePostConcernConvoMutation,
} from "@pages/HelpDesk/services/helpdeskSlice";
import useToggle from "@hooks/useToggle";
import ButtonActions from "./components/ButtonActions";
import ButtonMenu from "./components/ButtonMenu";
import ConcernRate from "./components/ConcernRate";

const MyConcerns = ({
  uid,
  encoded_by,
  encoded_date,
  particulars,
  encoder,
  rate,
  posted,
  files,
}) => {
  let imagesContent = "";
  const [open, setOpen] = useToggle();

  const [singleConcern, { data: concern, isLoading: loadingConcern }] =
    usePostSingleConcernMutation();
  const [concernConvo, { data: convo, isLoading: loadingConvo }] =
    usePostConcernConvoMutation();

  if (files.length != 0) {
    files.map((file) => {
      imagesContent = <img src={file.url} className="w-full" />;
    });
  }

  const handleModal = () => {
    if (posted >= 4) return console.log(posted);
    const formData = new FormData();
    formData.append("uid", uid);
    setOpen(true);
    singleConcern(formData);
    concernConvo(formData);
  };
  return (
    <div className="relative">
      <div className="absolute right-2 top-1">
        <ButtonMenu concern_id={uid} />
      </div>
      <div className="p-2">
        <div
          className={`py-2 rounded-xl ${posted <= 3 ? "hover:bg-gray-200 cursor-pointer dark:hover:bg-dark-light" : ""}`}
          data-tut="concern-data"
          onClick={handleModal}
        >
          <div className="flex gap-2 items-center px-4">
            <div className="basis-[50px]">
              <UserIcon employeeId={encoded_by} />
            </div>
            <div className="flex w-full justify-between">
              <div className={`flex flex-col text-sm`}>
                <p className="font-bold text-primary-green">{encoder}</p>
                <p className="text-xs text-gray-500">
                  {DateFormatter(encoded_date)}
                </p>
              </div>
            </div>
          </div>
          <div className="px-[4.5rem]">
            <p className="mt-2" style={{ whiteSpace: "pre-line" }}>
              {particulars}
            </p>
            <div className="flex justify-center gap-4 my-2">
              {imagesContent}
            </div>
          </div>
        </div>
        <div className="flex justify-around gap-2 w-full">
          {posted >= 4 && <ConcernRate rate={rate} />}
          {posted < 4 && <ButtonActions uid={uid} />}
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
    </div>
  );
};

export default MyConcerns;
