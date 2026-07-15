import UserIcon from "@components/User/UserIcon";

const MessageInfo = ({ data }) => {
  return (
    <li className="p-2 shadow-md m-2">
      <div className="flex gap-2 p-2">
        <div>
          <UserIcon employeeId={data?.empid} />
        </div>
        <div className="flex flex-col">
          <span className="font-bold">{data?.sender_name}</span>
          <span className="font-thin text-sm">Posted on {data?.posted}</span>
        </div>
      </div>
      <div className="h-auto p-2">
        <span>{data?.msg}</span>
      </div>
    </li>
  );
};

export default MessageInfo;
