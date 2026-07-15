import { useEffect, useState } from "react";
import UserIcon from "@components/User/UserIcon";
import { MonthDayDisplay } from "@utils/DateFormatter";
import { usePostCelebrantsMutation } from "../../services/celebSlice";
import { toast } from "react-toastify";

const postMessage = ({ x, onClose }) => {
  const [message, setMessage] = useState("");
  const empID = x.EmpID;
  const msg_type = x.type;
  const sessionID = localStorage.getItem("empId");

  const handleMessageChange = (e) => {
    setMessage(e.target.value);
  };

  const pronoun = { Female: "her", Male: "his" };

  const [postCelebrants, { isLoading, data, isError, error }] =
    usePostCelebrantsMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { empID, message, sessionID, msg_type };

    const formData = new FormData();
    formData.append("empID", data?.empID);
    formData.append("message", data?.message);
    formData.append("sessionID", data?.sessionID);
    formData.append("msg_type", data?.msg_type);
    await postCelebrants(formData);
  };

  useEffect(() => {
    if (data?.status == 201) {
      toast.success(`${data.message}`);
      onClose();
    }
  }, [data]);
  return (
    <>
      <div className="w-4/5 sm:w-3/5 lg:w-2/5 bg-white rounded-md shadow-md dark:bg-dark ">
        <div className="flex items-center space-x-4 px-2">
          <div className="flex-shrink-0 p-2">
            <UserIcon employeeId={x.EmpID} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm">
              <span className="font-black italic text-gray-900 truncate dark:text-white">
                {x.name.trim()}
              </span>
            </p>
            <div className="flex-1 min-w-0 text-sm text-gray-500 truncate dark:text-gray-400">
              <span>{x.type} on </span>
              <span>{MonthDayDisplay(x?.Date)}</span>
            </div>
          </div>
        </div>
        <div className="px-4 hidden sm:flex mx-4 pt-4 pb-2 max-w-full ">
          <form
            method="post"
            className="w-full max-w-[535px]"
            onSubmit={handleSubmit}
          >
            <textarea
              className="bg-transparent border-b-2 dark:text-white border-gray-300 w-full whitespace-pre-wrap text-sm outline-none break-words  z-50"
              style={{
                resize: "none",
                overflow: "hidden",
                whiteSpace: "pre-line",
              }}
              placeholder={`Give ${x.name.trim()} a message for ${
                pronoun[x.Sex]
              } ${x.type} ...`}
              onChange={handleMessageChange}
            ></textarea>
            <button
              className="btn-primary px-5 py-1 my-1 float-right"
              type="submit"
            >
              Message
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default postMessage;
