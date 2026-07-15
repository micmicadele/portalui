import React from "react";
import { Player } from "video-react";

const VideoContainer = ({ video, onRemoveClick }) => {
  return (
    <>
      <div className="relative">
        <video controls type="video/mp4">
          <source src={video} />
        </video>
        <div className="absolute top-0 -right-2">
          <button
            className="bg-black/50 w-[35px] h-[35px] rounded-full text-white align-middle"
            type="button"
            onClick={() => onRemoveClick()}
          >
            x
          </button>
        </div>
      </div>
    </>
  );
};

export default VideoContainer;
