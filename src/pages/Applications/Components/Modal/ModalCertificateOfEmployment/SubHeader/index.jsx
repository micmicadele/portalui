import { useRef, useState } from "react";
import AddIcon from "@mui/icons-material/Add";

const SubHeader = ({ mode, setData, data }) => {
  const searchText = useRef("");
  const searchSelect = useRef("");

  const filterName = (search, type) => {
    const results = data.filter((obj) => {
      if (type === 1) {
        return obj.name == search;
      } else if (type === 2) {
        return obj.status == search;
      }
    });

    return results;
  };

  const handleSearch = () => {
    const info = filterName(searchText.current?.value, 1);
    console.log(info);

    setData(info);
  };
  const handleFilter = () => {
    const find = filterName(searchSelect.current?.value, 2);
    console.log(find);

    setData(find);
  };

  const handleMode = () => {
    mode();
  };

  return (
    <div className="flex justify-between items-center w-full dark:bg-dark dark:text-dark">
      <button
        className="px-2 py-1 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 rounded-md shadow-md text-white"
        onClick={handleMode}
      >
        <AddIcon /> NEW
      </button>
      <div className="flex gap-2 dark:bg-dark dark:text-dark">
        <input
          type="text"
          onBlur={handleSearch}
          ref={searchText}
          placeholder="Search"
          className="border border-gray-300 px-2 py-1 rounded-md shadow-md dark:bg-dark dark:text-dark"
        />
        <select
          onChange={handleFilter}
          className="border border-gray-300 px-2 py-1 rounded-md shadow-md dark:bg-dark dark:text-dark"
          ref={searchSelect}
        >
          <option value="3">All</option>
          <option value="0">Pending</option>
          <option value="1">Approved</option>
          <option value="2">Disapproved</option>
        </select>
      </div>
    </div>
  );
};

export default SubHeader;
