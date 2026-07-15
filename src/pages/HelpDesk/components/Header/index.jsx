import React from "react";
import { useGetHelpdeskAdminQuery } from "@pages/HelpDesk/services/helpdeskSlice";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
const Header = ({ setOpen }) => {
  const { user } = useSelector((state) => state.user);
  const { data, isSuccess } = useGetHelpdeskAdminQuery(user?.EmpID);
  const handleOpen = () => {
    setOpen(true);
  };
  let content = "";

  // if (user?.Department?.trim() == "MIS") {
  //   content = (
  //     <button
  //       onClick={handleOpen}
  //       className="rounded-md bg-green-600 hover:bg-green-700 text-white px-4 py-2 mt-1 font-semibold"
  //     >
  //       Create Concern
  //     </button>
  //   );
  // } else {
  //   if (isSuccess) {
  //     if (data?.isAdmin == 1) {
  //       content = (
  //         <Link to="/helpdesk/profiling" className="text-green-600">
  //           <button className="rounded-md bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 mt-1 font-semibold">
  //             Add User
  //           </button>
  //         </Link>
  //       );
  //     }
  //   }
  // }

  return (
    <>
      <header className="min-h-[53px] border-b  dark:border-dark mb-[53px] flex px-4 justify-between items-center fixed w-full max-w-[598px] z-[1000] bg-white dark:bg-dark">
        <div className="flex gap-5 justify-between">
          <h3 className="font-bold text-xl">Help Desk</h3>
        </div>
        <div>
          <button
            onClick={handleOpen}
            className="rounded-md bg-green-600 hover:bg-green-700 text-white px-4 py-2 mt-1 font-semibold"
          >
            Create Concern
          </button>
        </div>
      </header>
      <div className="mb-[53px]"></div>
    </>
  );
};

export default Header;
