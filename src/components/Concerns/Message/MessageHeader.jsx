import UserIcon from "@components/User/UserIcon";
import moment from "moment";
const MessageHeader = ({ empid, data, isLoading }) => {
  const encoder_name =
    empid == data?.encoded_id ? (
      <div></div>
    ) : (
      <div className="text-md font-semibold">{data?.encoder_name}</div>
    );

  const message =
    empid == data?.encoded_id
      ? "text-black text-sm font-sans font-bold bg-gray-300 rounded-lg p-2 mt-1 text-justify"
      : "text-sm font-sans font-bold bg-sky-600 text-white rounded-lg p-2 mt-1 text-justify";

  const position =
    empid == data?.encoded_id
      ? "flex flex-row-reverse gap-2 mx-2"
      : "flex gap-2 mx-2";
  if (!isLoading) {
    return (
      <div className="py-1">
        <div className={position}>
          <div className="rounded-full max-w-[50px]">
            <UserIcon employeeId={data?.encoded_id} />
          </div>
          <div className="flex flex-col max-w-[500px]">
            <div className="text-md font-semibold flex gap-1 items-center">
              {encoder_name}
              <span className="text-stone-400 text-[10px]">
                ({moment(data?.encoded_date).format("YYYY-MM-DD")})
              </span>
            </div>
            <div className={message}>{data?.particulars}</div>
          </div>
        </div>
      </div>
    );
  }
};
export default MessageHeader;
