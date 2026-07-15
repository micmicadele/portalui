import moment from "moment/moment";
import { useEffect, useState } from "react";
import React from "react";
import { useSelector } from "react-redux";

const HelpDeskTabs = ({
  row,
  onChangeTab,
  activeTab,
  filterText,
  setFilterText,
}) => {
  const { user } = useSelector((state) => state.user);
  const initialArray = [
    {
      id: "all",
      label: "All",
      count: 0,
    },
    {
      id: "pending",
      label: "Pending",
      count: 0,
    },
    {
      id: "viewed",
      label: "Viewed",
      count: 0,
    },
    {
      id: "progress",
      label: "Progress",
      count: 0,
    },
    {
      id: "checking",
      label: "Checking",
      count: 0,
    },
    {
      id: "done",
      label: "Done",
      count: 0,
    },
    {
      id: "recommendations",
      label: "Recommendations",
      count: 0,
    },
    {
      id: "myconcerns",
      label: "My Concerns",
      count: 0,
    },
  ];
  const [tabs, setTabs] = useState(initialArray);

  useEffect(() => {
    if (row) {
      const newArray = [];
      const filteredArray =
        user.Department?.trim() != "MIS"
          ? initialArray.filter(
              (obj) => obj.id == "all" || obj.id == "myconcerns",
            )
          : initialArray;
      filteredArray.forEach((tab) => {
        if (tab.id == "all") {
          tab.count = row.filter(
            (obj) =>
              obj.encoded_by != user?.EmpID &&
              obj.Division == user.Division?.trim() &&
              obj.posted < 4,
          );
        }
        if (tab.id == "pending" && user?.Department.trim() == "MIS")
          tab.count = row.filter((obj) => obj.posted == 0).length;
        if (tab.id == "viewed" && user?.Department.trim() == "MIS")
          tab.count = row.filter((obj) => obj.posted == 1).length;
        if (tab.id == "progress" && user?.Department.trim() == "MIS")
          tab.count = row.filter((obj) => obj.posted == 2).length;
        if (tab.id == "checking" && user?.Department.trim() == "MIS")
          tab.count = row.filter((obj) => obj.posted == 3).length;
        if (tab.id == "done" && user?.Department.trim() == "MIS")
          tab.count = row.filter(
            (obj) =>
              obj.posted == 4 &&
              moment(obj.evaluated_date).isSame(moment(), "day"),
          ).length;
        if (tab.id == "recommedations" && user?.Department == "MIS")
          tab.count = rows.filter(
            (obj) => obj.posted <= 4 && obj.recommendation == user?.EmpID,
          ).length;
        newArray.push(tab);
      });
      setTabs(newArray);
    }
  }, [row]);

  return (
    <div>
      <div
        className={`border-b border-gray-200 dark:border-dark px-4 mt-4 flex items-center justify-between`}
      >
        <div className="flex overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onChangeTab?.(tab.id)}
              className={`px-4 py-3 font-medium text-sm whitespace-nowrap border-b-2 transition-colors relative ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className="ml-2 inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold leading-none text-white bg-red-500 rounded-full">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Search..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          className="p-2 max-w-[250px] rounded-lg border-2 my-2"
        />
      </div>
    </div>
  );
};

export default HelpDeskTabs;
