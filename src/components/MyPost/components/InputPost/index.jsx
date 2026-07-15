import React from "react";
import PropTypes from "prop-types";

const InputPost = ({ start, captionRef, onKeyUp, type }) => {
  return (
    <div className="pb-3 relative">
      {/* <div className={`text-gray-400 ${start && "hidden"} absolute`}>
        {type != "comment" ? "What's in your mind?" : "Post your reply"}
      </div> */}
      <textarea
        className="bg-transparent w-full whitespace-pre-wrap outline-none break-words max-w-[505px] z-50"
        placeholder={
          type != "comment" ? "What's in your mind?" : "Post your reply"
        }
        style={{
          resize: "none",
          overflow: "hidden",
          whiteSpace: "pre-line",
          fontSize: type === "comment" ? "20px" : "",
        }}
        onKeyUp={onKeyUp}
        ref={captionRef}
      ></textarea>
    </div>
  );
};

InputPost.propTypes = {
  start: PropTypes.bool,
  captionRef: PropTypes.object,
  onKeyUp: PropTypes.func,
};

export default InputPost;
