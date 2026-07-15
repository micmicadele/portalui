import React from "react";
import { useNavigate } from "react-router-dom";

const NotificationMessage = ({ message }) => {
  const navigate = useNavigate();

  const goTo = () => {
    navigate("/helpdesk");
  };

  return (
    <>
      <div className="px-4 py-2">
        <div
          className="p-4 border cursor-pointer hover:scale-[1.02] duration-100 text-sm border-gray-300 rounded-lg font-extrabold"
          onClick={goTo}
        >
          <p>{message}</p>
        </div>
      </div>
    </>
  );
};

export default NotificationMessage;
