import React from "react";
import useToggle from "@hooks/useToggle";
import CelebrantList from "./List/CelebrantList";

const CelebrantsInfo = ({ data }) => {
  const [showMore, setShowMore] = useToggle(false);

  return (
    <div className="w-full px-3 pb-3 py-1">
      <div className="px-3 w-full bg-gray-50 dark:bg-dark-light  rounded-3xl mt-2">
        <div
          className="flex justify-between items-center"
          data-tut="celebrants"
        >
          <h3 className="text-xl font-bold p-2">Celebrants</h3>
          <div className="flex items-center" onClick={() => setShowMore()}>
            {" "}
            <p className="cursor-pointer"> {showMore ? "Hide" : "Show all"}</p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6 hover:bg-gray-300 duration-200 btn"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM18.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
              />
            </svg>
          </div>
        </div>
        <div className="flow-root">
          <ul
            role="list"
            className="divide-y divide-gray-200 dark:divide-gray-700 hover:w-full hover:rounded-3xl"
          >
              {
              data?.slice(0, 5).map((x, index) => (
          <CelebrantList key={index} x={x} index={index} />
        ))}

            {showMore && data?.slice(5).map((x, index) =>  <CelebrantList key={index} x={x} index={index} />)}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CelebrantsInfo;
