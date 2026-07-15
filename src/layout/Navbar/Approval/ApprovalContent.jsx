import { useState, useEffect } from "react";
import TableContent from "@pages/Approval/Components/Table/content";
import { type as approvalTypes } from "@pages/Approval/constants/column";
import { useShowNeedApprovalQuery } from "@pages/Approval/services/approvalSlice";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import NotificationBanner from "@components/Notification/components/NotificationBanner";
import NotificationTabs from "@components/Notification/components/NotificationTabs";

const ApprovalContent = ({ onClose, initialType = "lv" }) => {
  const [type, setType] = useState(initialType);
  const userID = localStorage.getItem("empId");
  const { data, isLoading } = useShowNeedApprovalQuery(userID);

  console.log("Approval data:", data);
  let content = "";
  let totalCount = 0;

  // Update type when initialType changes
  useEffect(() => {
    setType(initialType);
  }, [initialType]);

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
      // } else if (type === "late") {
      //   content = (
      //     <TableContent
      //       type={type}
      //       data={late}
      //       noDataText={"NO LATE ARRIVAL CONSIDERATION FOR APPROVAL!"}
      //     />
      //   );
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

      // } else if (type === "time") {
      //   content = (
      //     <TableContent
      //       type={type}
      //       data={time}
      //       noDataText={"NO TIME ADJUSTMENTS FOR APPROVAL!"}
      //     />
      //   );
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

  const approvalTabs =
    !isLoading && data?.count
      ? data.count.map((item) => {
          const typeData = approvalTypes.find((t) => t.value === item.id);

          return {
            id: item.id,
            label: typeData?.label || item.title,
            count: item.count,
          };
        })
      : [];

  return (
    <div className="bg-white dark:bg-dark w-screen h-screen overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b dark:border-dark">
        <h3 className="font-bold text-xl">Approvals</h3>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 dark:hover:bg-dark-light rounded-full transition-colors"
        >
          <CloseOutlinedIcon />
        </button>
      </div>

      {/* Banner */}
      {!isLoading && totalCount > 0 && (
        <NotificationBanner
          message={`You have ${totalCount} pending approval${totalCount > 1 ? "s" : ""} that require your attention.`}
        />
      )}

      {/* Tabs */}
      <NotificationTabs
        tabs={approvalTabs}
        activeTab={type}
        onChangeTab={setType}
        className="mt-0"
      />

      {/* Content */}
      {/* className="flex-1 overflow-y-auto p-10 min-h-0" */}
      <div>{content}</div>
    </div>
  );
};

export default ApprovalContent;
