import React from "react";
import PropTypes from "prop-types";

const InputMessage = ({ message, changeMessage }) => {
  return (
    <textarea
      className="bg-transparent border-none text-xs p-2 border-gray-300 rounded-lg max-h-9 w-[550px] whitespace-pre-wrap outline-none break-words z-50"
      style={{
        resize: "none",
        overflow: "hidden",
        whiteSpace: "pre-line",
      }}
      placeholder="Reply......."
      onChange={changeMessage}
    >
      {message}
    </textarea>
  );
};

InputMessage.propTypes = {
  messageRef: PropTypes.object,
};

export default InputMessage;
