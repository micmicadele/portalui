import React from "react";
import Icon from "../Icon";
import UserIcon from "@components/User/UserIcon";
import useToggle from "@hooks/useToggle";
import Modal from "@components/ui/Modal";
import Message from "../Message";

const CelebrantList = ({ x, index }) => {
  const [open, setOpen] = useToggle(false);

  return (
    <>
      <li
        className="py-3 sm:py-4 hover:scale-150 dark:hover:bg-dark-light hover:bg-gray-50 hover:rounded cursor-pointer"
        onClick={() => setOpen(true)}
        key={index}
      >
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
            <UserIcon employeeId={x.EmpID} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-black italic text-gray-900 truncate dark:text-white">
              {x.name.trim()}
            </p>
            <Icon details={{ type: x.type, date: x?.Date }} />
          </div>
          <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
            <a>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
                />
              </svg>
            </a>
          </div>
        </div>
      </li>
      <Modal open={open} onClose={() => setOpen(false)}>
        <Message x={x} onClose={() => setOpen(false)} />
      </Modal>
    </>
  );
};
export default CelebrantList;
