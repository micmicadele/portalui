import TableContent from "./Components/Table/content";
import Header from "./Components/Header";
import { type as approvalTypes } from "./constants/column";
import { useEffect, useState } from "react";
import { useShowNeedApprovalQuery } from "./services/approvalSlice";
import { useLocation } from "react-router-dom";

const Approval = () => {
  const [type, setType] = useState("lv");
  const userID = localStorage.getItem("empId");
  const { data, isLoading } = useShowNeedApprovalQuery(userID);
  const location = useLocation();
  let content = "";
  let totalCount = 0;

  const { apptype } = location.state || {};

  useEffect(() => {
    if (apptype) {
      setType(apptype);
    }
  }, [apptype]);

  const handleChangeType = (selected) => {
    setType(selected);
    setOpen(true);
  };

  if (!isLoading) {
    const { crd, lv, obl, obt, ot, ut, wfh, count } = data;

    totalCount = count.reduce((sum, item) => sum + item.count, 0);

    if (type === "crd") {
      content = (
        <TableContent
          type={type}
          data={crd}
          noDataText={"NO CHANGE REST DAY FOR APPROVAL!"}
        />
      );
    } else if (type === "lv") {
      content = (
        <TableContent
          type={type}
          data={lv}
          noDataText={"NO LEAVE FOR APPROVAL YET!"}
        />
      );
    } else if (type === "obt") {
      content = (
        <TableContent
          type={type}
          data={obt}
          noDataText={"NO OFFICAL BUSINESS TRIP FOR APPROVAL!"}
        />
      );
    } else if (type === "obl") {
      content = (
        <TableContent
          type={type}
          data={obl}
          noDataText={"NO OFFICAL BUSINESS LUNCH FOR APPROVAL!"}
        />
      );
    } else if (type === "ot") {
      content = (
        <TableContent
          type={type}
          data={ot}
          noDataText={"NO OVERTIME FOR APPROVAL!"}
        />
      );
    } else if (type === "ut") {
      content = (
        <TableContent
          type={type}
          data={ut}
          noDataText={"NO UNDERTIME FOR APPROVAL!"}
        />
      );
    } else if (type === "wfh") {
      content = (
        <TableContent
          type={type}
          data={wfh}
          noDataText={"NO WORK FROM HOME FOR APPROVAL!"}
        />
      );
    }
  }

  return (
    <>
      <Header />

      {/* Banner */}
      {!isLoading && totalCount > 0 && (
        <div className="mx-4 mb-4 p-4 bg-blue-100 dark:bg-blue-900 border-l-4 border-blue-500 rounded">
          <p className="font-semibold text-blue-800 dark:text-blue-200">
            You have {totalCount} pending approval{totalCount > 1 ? "s" : ""}{" "}
            that require your attention.
          </p>
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-dark mb-4">
        <div className="flex overflow-x-auto scrollbar-hide">
          {!isLoading &&
            data?.count.map((item) => {
              const typeData = approvalTypes.find((t) => t.value === item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => setType(item.id)}
                  className={`px-4 py-3 font-medium text-sm whitespace-nowrap border-b-2 transition-colors relative ${
                    type === item.id
                      ? "border-blue-500 text-blue-600 dark:text-blue-400"
                      : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  }`}
                >
                  {typeData?.label || item.title}
                  {item.count > 0 && (
                    <span className="ml-2 inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold leading-none text-white bg-red-500 rounded-full">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
        </div>
      </div>

      {/* Content */}
      <div className="px-4">{content}</div>
    </>
  );
};

export default Approval;
