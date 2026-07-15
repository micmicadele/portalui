import React from "react";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

const ButtonSchedule = () => {
  return (
    <button
      type="button"
      className="text-green-500 px-2 py-2 rounded-full active:bg-accent-light duration-100"
    >
      <CalendarMonthIcon sx={{ color: "inherit" }} />
    </button>
  );
};

export default ButtonSchedule;
