import UserIcon from "@components/User/UserIcon";
import FileContainer from "./FileContainer";
import moment from "moment/moment";

const Message = ({ empid, data }) => {
  const sender =
    data?.previous == data?.sender || data?.sender == empid
      ? ""
      : data?.sender_name;
  const message =
    empid == data?.sender
      ? "text-black text-sm font-sans font-bold bg-gray-300 rounded-lg p-2 mt-1 text-justify"
      : "text-sm font-sans font-bold bg-sky-600 text-white rounded-lg p-2 mt-1 text-justify";

  const icon =
    data?.previous == data?.sender || data?.sender == empid ? (
      <div className="rounded-full w-[50px]">&nbsp;</div>
    ) : (
      <div className="rounded-full w-[50px]">
        <UserIcon employeeId={data?.sender} />
      </div>
    );
  const position =
    empid == data?.sender
      ? "flex flex-row-reverse gap-2 mx-2"
      : "flex gap-2 mx-2";

  return (
    <div className="py-1">
      <div className={position}>
        {icon}
        <div className="flex flex-col max-w-[500px]">
          <div className="text-lg font-semibold flex gap-1 items-center">
            {sender}
            <span className="text-stone-400 text-[10px]">
              ({moment(data?.msgsent).format("YYYY-MM-DD h:mmA")})
            </span>
          </div>
          <FileContainer style={message} file={data} />
        </div>
      </div>
    </div>
  );
};

export default Message;
