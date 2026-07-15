import React from "react";
import defaultCoverPhoto from "@assets/bg_test.jpeg";

const CoverPhoto = ({ coverPhoto }) => {
  const coversource = coverPhoto ?? defaultCoverPhoto;
  return (
    <img
      src={coversource}
      className="w-full h-full object-cover object-center"
    />
  );
};

export default CoverPhoto;
