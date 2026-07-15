import React from "react";

const VideoContainer = ({ video }) => {
  // return <Player playsInline  src={video} />;

  if (video?.length === 0) return;
  return (
    <>
      <div className="relative">
        <video controls type="video/mp4" className="w-full">
          <source src={video[0]?.video} />
        </video>
      </div>
    </>
  );
};

export default VideoContainer;
