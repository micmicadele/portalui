import { useEffect, useRef, useState } from "react";
import { usePostCelebMessageMutation } from "./Services/messageSlice";
import MessageList from "./List/MessageList";
import Header from "./Components/Header";

// import

const Message = () => {
  const [postCelebMessage] = usePostCelebMessageMutation();
  const [data, setData] = useState([]);
  const userid = localStorage.getItem("empId");

  useEffect(() => {
    const getData = async () => {
      try {
        let response = await postCelebMessage(userid);
        setData(response?.data);
      } catch (e) {
        console.error("Error fetching data", error);
      }
    };
    getData();
  }, []);

  return (
    <>
      <Header />
      <div className="p-4">
        <ul className="border p-2 shadow-md border-stone-200 my-4 rounded-md">
          <MessageList data={data} type="Service-Anniversary" />
        </ul>
        <ul className="border p-2 shadow-md border-stone-200 my-4 rounded-md">
          <MessageList data={data} type="Birthday" />
        </ul>
      </div>
    </>
  );
};

export default Message;
