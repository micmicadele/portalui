import useToggle from "@hooks/useToggle";
import React, { useRef } from "react";
import { useEffect } from "react";
import MoreHorizOutlinedIcon from "@mui/icons-material/MoreHorizOutlined";
import Switch from "../Switch";
import Logout from "../Logout";
import ChangePassword from "../ChangePassword";
import WelcomeBanner from "../Banner";
import LocalDirectory from "../LocalDirectory";
import EmailDirectory from "../EmailDirectory";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Profile from "@pages/Profile/Components/Info/Profile";

const UserMenu = ({ noSettings = false, post_id }) => {
  const [openSettings, setOpenSettings] = useToggle(false);
  const { user, username } = useSelector((state) => state.user);

  const dropDownSetting = useRef();
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropDownSetting.current &&
        !dropDownSetting.current.contains(e.target)
      ) {
        setOpenSettings(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropDownSetting]);

  return (
    <>
      <button
        className={`cta-button ml-auto ${
          noSettings ? "hidden" : ""
        } hover:bg-gray-300 duration-200 btn`}
        onClick={() => setOpenSettings(true)}
      >
        <MoreHorizOutlinedIcon className="text-gray-400 cta-button " />
      </button>

      <div
        id="dropdownDivider"
        className={`z-10 absolute bg-white divide-y divide-gray-100 rounded shadow w-44 dark:bg-gray-700 dark:divide-gray-600 ${
          openSettings ? "block" : "hidden"
        } -ml-3 -mt-16 rounded-xl dropdownSettings`}
        ref={dropDownSetting}
      >
        <div className="px-4 py-2 flex items-center justify-center">
          <Switch />
        </div>

        <div className="h-[1px] w-full bg-gray-300 "></div>
        <ul
          className="py-1 text-sm text-gray-700 dark:text-gray-200 mb-32"
          aria-labelledby="dropdownDividerButton"
        >
          <li>
            <Link to={`/${username}`}>
              <div className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white cursor-pointer">
                Profile
              </div>
            </Link>
          </li>
          <li>
            <WelcomeBanner />
          </li>
          <li>
            <LocalDirectory />
          </li>
          <li>
            <EmailDirectory />
          </li>
          <li>
            <ChangePassword />
          </li>
          <li>
            <Logout />
          </li>
        </ul>
      </div>
    </>
  );
};

export default UserMenu;
