import React from "react";
import { Link } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
const Header = () => {
  return (
    <>
      <header className="min-h-[53px] border-b  dark:border-dark mb-[53px] flex px-4 items-center fixed w-full max-w-[598px] z-[1000] bg-white dark:bg-dark">
        <div className="flex gap-5">
          <Link to="/">
            <button className="btn hover:bg-gray-300">
              <ArrowBackIcon fontSize="16" />
            </button>
          </Link>

          <h3 className="font-bold text-xl">Post</h3>
        </div>
      </header>
      <div className="mb-[53px]"></div>
    </>
  );
};

export default Header;
