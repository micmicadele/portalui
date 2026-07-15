import React from "react";

const Bio = ({ bio }) => {
  return (
    <div className="mt-3" style={{ whiteSpace: "pre-line" }}>
      <span className="text-sm">{bio}</span>
    </div>
  );
};

export default Bio;
