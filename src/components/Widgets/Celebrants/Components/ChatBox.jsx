import React from "react";


const ChatBox = ({ open, onClose, name }) => {
  return (
    <div className="relative">
    <div className="fixed bottom-0 right-0">{name}</div>
    <div>
      <div>
        <img src="..." />
        <strong>Andrew Alfred</strong>
      </div>
      <div>
        <img src="..." />
        <strong>Debra Houston</strong>
      </div>
     
    </div>
  </div>
  );
};

export default ChatBox;
