import React from "react";

const NotificationBanner = ({ message }) => {
  return (
    <div className="mx-4 mt-4 p-4 bg-blue-100 dark:bg-blue-900 border-l-4 border-blue-500 rounded">
      <p className="font-semibold text-blue-800 dark:text-blue-200">
        {message}
      </p>
    </div>
  );
};

export default NotificationBanner;
