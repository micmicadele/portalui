import useDarkMode from "@hooks/useDarkMode";
import React from "react";
import { useSelector } from "react-redux";

const Switch = () => {
  const { darkMode } = useSelector((state) => state.ui);
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        value=""
        className="sr-only peer"
        checked={isDarkMode}
        onChange={toggleDarkMode}
      />
      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
      <span className="ml-3 text-sm font-medium text-gray-900 dark:text-gray-300">
        Dark Mode
      </span>
    </label>
  );
};

export default Switch;
