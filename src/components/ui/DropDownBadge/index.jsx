import { useState, useRef, useEffect } from "react";

const DropDownBadge = ({ data, selectData, title }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleClick = (select) => {
    selectData(select);
    setOpen(false); // optional: close after selecting
  };

  const handleOpen = () => {
    setOpen((prev) => !prev);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={dropdownRef}
      className="relative inline-block text-left z-50 mb-4 mt-2"
    >
      <button
        onClick={handleOpen}
        className="inline-flex dark:bg-neutral-600 dark:text-white justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 w-56"
      >
        {title}
      </button>

      {open && (
        <div className="origin-top-left absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white dark:bg-neutral-600 ring-1 ring-black ring-opacity-5">
          <div className="py-1">
            {data.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center px-4 py-2 text-sm hover:bg-neutral-600 hover:text-white dark:text-white dark:hover:text-black  dark:hover:bg-neutral-200 cursor-pointer"
                onClick={() => handleClick(item.id)}
              >
                {item.title}
                {item.count !== 0 && (
                  <span className="ml-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none  text-white bg-red-500 rounded-full">
                    {item.count}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DropDownBadge;
