import React from "react";
import { useNavigate } from "react-router-dom";

const Lvobotwfh = ({ data, type }) => {
  const navigate = useNavigate();
  let count = data?.length;

  const titles = {
    wfh: "Work from Home Application Approval",
    ot: "Overtime Application Approval",
    ut: "Undertime Application Approval",
    obl: "OBL Application Approval",
    obt: "OBT Application Approval",
    lv: "Leave Application Approval",
  };

  const goTo = () => {
    navigate("/approver", {
      state: {
        apptype: type,
      },
    });
  };

  if (count === 0) return;
  return (
    <>
      <div className="px-4 py-2">
        <div
          className="p-4 border cursor-pointer hover:scale-[1.02] duration-100 text-sm border-gray-300 rounded-lg font-extrabold"
          onClick={goTo}
        >
          <p>
            {count} new {titles[type]}
          </p>
        </div>
      </div>
    </>
  );
};

export default Lvobotwfh;
