import React from "react";

const Caption = ({ captionData }) => {
  const captionContent = captionData;

  return (
    <p className="text-xl mt-2" style={{ whiteSpace: "pre-line" }}>
      {captionContent}
    </p>
  );
};

export default Caption;
