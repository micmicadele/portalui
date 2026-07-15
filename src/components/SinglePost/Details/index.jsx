import React from "react";
import moment from "moment";

const Details = ({ created_at }) => {
  return (
    <div className="flex py-2 gap-3 text-sm text-gray-500 mt-2">
      <span>{moment(created_at).format("h:mm a")}</span>·
      <span>{moment(created_at).format("MMM DD, YYYY")}</span>
    </div>
  );
};

export default Details;
