import React from "react";
import CakeIcon from "@mui/icons-material/Cake";
import BadgeIcon from "@mui/icons-material/Badge";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LocalPhoneOutlinedIcon from "@mui/icons-material/LocalPhoneOutlined";
const Footer = ({ dateHired, dob, emp_id, contactNo }) => {
  return (
    <div className="mt-3 flex text-[13px] text-black/60  text-opacity-80 gap-5 dark:text-gray dark:text-opacity-50">
      <div className="flex items-center gap-1">
        <div>
          <CalendarMonthIcon sx={{ fontSize: "inherit" }} />
        </div>
        <span>Hired {dateHired}</span>
      </div>
      ·
      <div className="flex items-center gap-1">
        <div>
          <CakeIcon sx={{ fontSize: "inherit" }} />
        </div>
        <span>{dob}</span>
      </div>
      ·
      <div className="flex items-center gap-1">
        <div>
          <BadgeIcon sx={{ fontSize: 14 }} />
        </div>
        <span>{emp_id}</span>
      </div>
      ·
      <div className="flex items-center gap-1">
        <div>
          <LocalPhoneOutlinedIcon sx={{ fontSize: 14 }} />
        </div>
        <span>{contactNo}</span>
      </div>
    </div>
  );
};

export default Footer;
