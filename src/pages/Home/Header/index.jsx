import React, { useRef } from "react";
import NavbarDrawer from "@layout/Navbar/NavbarDrawer";
import SearchIcon from "@mui/icons-material/Search";
import useToggle from "@hooks/useToggle";
import { grey } from "@mui/material/colors";
import UserIcon from "@components/User/UserIcon";
import { useSelector } from "react-redux";

const Header = ({ title = "Home", setFilter }) => {
  const [open, setOpen] = useToggle(false);
  const filterRef = useRef();
  const { user } = useSelector((state) => state.user);

  const handleSubmit = (e) => {
    if (e.key === "Enter") {
      setFilter(filterRef?.current?.value);
    }
  };

  return (
    <>
      <header className="min-h-[53px] flex px-4 items-center fixed w-full max-w-[598px] z-[1000] border-b bg-white dark:bg-dark dark:border-dark">
        <div className="min-w-[52px] sm:hidden max-w-[52px] mr-1">
          <UserIcon
            employeeId={user.EmpID}
            size="small"
            onClick={() => setOpen(true)}
          />
        </div>
        <div className="flex justify-between w-full items-center">
          <h3 className="font-bold text-xl">{title}</h3>
          <div className="flex border border-gray-300 py-2 px-2 rounded-xl">
            <input
              ref={filterRef}
              type="text"
              placeholder="Search post...."
              className="outline-none bg-transparent overflow-hidden"
              onKeyUp={handleSubmit}
            />
            <SearchIcon color={grey[500]} />
          </div>
        </div>
      </header>

      <div className="mb-[53px]"></div>
      <NavbarDrawer open={open} onClose={setOpen} />
    </>
  );
};

export default Header;
