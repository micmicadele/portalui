import MessageInfo from "./MessageInfo";
import useToggle from "@hooks/useToggle";

const MessageList = ({ data, type }) => {
  const filter = data.filter((item) => item["msg_type"] == type);
  const length = filter.length;
  const [showMore, setShowMore] = useToggle(false);

  return (
    <>
      <span className="font-bold text-lg">{type} Messages</span>
      {filter?.slice(0, 2).map((item) => (
        <MessageInfo data={item} />
      ))}

      {showMore && filter?.slice(2).map((item) => <MessageInfo data={item} />)}
      <div
        className="flex items-center justify-center cursor-pointer"
        onClick={() => setShowMore()}
      >
        {length > 2 ? <span>{showMore ? "Hide" : "Show More"}</span> : ""}
      </div>
    </>
  );
};

export default MessageList;
