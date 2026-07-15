import React from "react";

const Caption = ({ captionData, singlePost }) => {
  const captionContent = captionData;
  return (
    <p
      className={`${singlePost ? "text-xl mt-2" : ""}`}
      style={{ whiteSpace: "pre-line" }}
    >
      {captionContent}
    </p>
  );
};

export default Caption;
