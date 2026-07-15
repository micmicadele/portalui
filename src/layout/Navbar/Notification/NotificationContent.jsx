import { useContext, useState } from "react";
import Content from "@pages/Notification/components/Content";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import NotificationBanner from "@components/Notification/components/NotificationBanner";
import { NotificationContextStore } from "@pages/Notification/context/NotificationContext";
import NotificationTabs from "@components/Notification/components/NotificationTabs";

const NotificationContent = ({ onClose, openModal }) => {
  const [activeTab, setActiveTab] = useState("all");
  const { state } = useContext(NotificationContextStore);

  const {
    totalNotifications,
    approvalsCount,
    helpdeskCount,
    applicationsCount,
    othersCount,
  } = state;

  const tabs = [
    { id: "all", label: "All", count: totalNotifications },
    {
      id: "approvals",
      label: "Approvals",
      count: approvalsCount,
    },
    {
      id: "helpdesk",
      label: "Help Desk",
      count: helpdeskCount,
    },
    {
      id: "applications",
      label: "Applications",
      count: applicationsCount,
    },
    {
      id: "others",
      label: "Others",
      count: othersCount,
    },
  ];

  const currentNotifications = state[activeTab] || [];

  const content =
    currentNotifications.length > 0 ? (
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Count
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Message
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-dark divide-y divide-gray-200 dark:divide-gray-700">
            {currentNotifications.map((notification, key) => (
              <Content
                data={notification}
                key={key}
                isTable={true}
                openModal={openModal}
              />
            ))}
          </tbody>
        </table>
      </div>
    ) : (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        No notifications in this category
      </div>
    );

  return (
    <>
      <div className="bg-white dark:bg-dark rounded-lg w-[95vw] max-w-[1400px] max-h-[90vh] overflow-hidden flex flex-col mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b dark:border-dark">
          <h3 className="font-bold text-xl dark:text-white">Notifications</h3>
          <button
            onClick={onClose}
            className="p-2 dark:text-white hover:bg-gray-100 dark:hover:bg-dark-light rounded-full transition-colors"
          >
            <CloseOutlinedIcon />
          </button>
        </div>

        {/* Banner */}
        {totalNotifications > 0 && (
          <NotificationBanner
            message={`You have ${totalNotifications} pending notification${totalNotifications > 1 ? "s" : ""} that require your attention`}
          />
        )}

        <NotificationTabs
          tabs={tabs}
          activeTab={activeTab}
          onChangeTab={setActiveTab}
        />

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">{content}</div>
      </div>
    </>
  );
};

export default NotificationContent;
