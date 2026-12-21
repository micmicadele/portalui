import React, { useContext, useEffect, useState } from "react";

import logo_light from "@assets/esuite-logo/logo-white-lockup.svg";
import logo_dark from "@assets/esuite-logo/logo-horizontal-gradient.svg";
import { NormalizeText, firstName } from "@utils/NormalizeText";
import { Link } from "react-router-dom";
import { RiHome7Fill, RiNotification2Line } from "react-icons/ri";
import { useSelector } from "react-redux";
// using async notificationApi instead of RTK Query hooks
import UserIcon from "@components/User/UserIcon";
import UserMenu from "./UserMenu";
import AppsIcon from "@mui/icons-material/Apps";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import HolidayCountdown from "./HolidayCountdown";
import Approval from "./Approval";
import Notification from "./Notification";
import HelpDesk from "./HelpDesk";
import { InfoOutlined } from "@mui/icons-material";
import Badge from "@components/Approval/Badge";
import notificationApi from "@pages/Notification/services/notificationApi";
import { useGetEternaNotificationQuery } from "@pages/Notification/services/notificationSlice";
import { NotificationContextStore } from "@pages/Notification/context/NotificationContext";
import { useNotification } from "@hooks/useNotification";

const Navbar = () => {
  const { user, username } = useSelector((state) => state.user);
  const userID = localStorage.getItem("empId");
  const { dispatch, state } = useContext(NotificationContextStore);
  const { getNotification } = notificationApi;
  // const { data: hpdesk, isSuccess } = useGetHelpdeskAdminQuery(user?.EmpID);
  const [eternaCount, setEternaCount] = useState(0);
  const { data: eternaNotif, isLoading: eternaLoading } =
    useGetEternaNotificationQuery(userID, {
      skip: !userID,
    });
  useNotification({ syncToContext: true });

  useEffect(() => {
    let mounted = true;

    async function fetchAll() {
      try {
        const res = await getNotification(userID);
        console.log("Raw notification response:", res);
        const data = res?.data ?? res;
        const payload = data?.data ?? data;
        if (mounted) {
          // console.log("Fetched notifications:", data);
          dispatch({ type: "SET_COUNTS", payload: payload ?? [] });
        }
      } catch (error) {
        console.error("Error fetching notifications:", error);
      } finally {
      }
    }

    if (userID) {
      fetchAll();
    }

    return () => {
      mounted = false;
    };
  }, [dispatch, userID, getNotification]);

  useEffect(() => {
    if (!eternaLoading) {
      setEternaCount(eternaNotif?.count);
    }
  }, [eternaNotif, eternaLoading]);

  const data = [
    {
      link: "/",
      label: "Home",
      icon: <RiHome7Fill className="text-2xl cursor-pointer -mb-[2px]" />,
    },
    // {
    //   link: `/${username}`,
    //   label: "Profile",
    //   icon: (
    //     <AccountCircleOutlinedIcon className="text-2xl cursor-pointer -mb-[2px]" />
    //   ),
    // },
    {
      link: "/applications",
      label: "Applications",
      icon: <AppsIcon className="text-2xl cursor-pointer -mb-[2px]" />,
    },
    // {
    //   link: "/helpdesk",
    //   label: "Help Desk",
    //   icon: <HelpOutlineIcon className="text-2xl cursor-pointer -mb-[2px]" />,
    // },
    {
      link: "/programs",
      label: "Programs",
      icon: (
        <DashboardOutlinedIcon className="text-2xl cursor-pointer -mb-[2px]" />
      ),
    },
    // {
    //  link: "/eterna",
    //  label: "Ask Eterna",
    //  icon: <InfoOutlined className="text-2xl cursor-pointer -mb-[2px]" />,
    // },
  ];

  const Navlists = data.map((x, i) => {
    // Default internal navigation

    return (
      <Link
        to={x.link}
        key={i}
        className="inline-block p-3 hover:bg-gray-200 dark:hover:bg-dark-light hover:rounded-full duration-150 mt-1 relative"
        data-tut={x.label}
      >
        <div className="flex items-center">
          {x.icon}
          <p className="hidden xl:block mx-4 text-xl">{x.label}</p>
        </div>
      </Link>
    );
  });

  return (
    <div className="hidden shrink-0 sm:flex sm:w-[68px] md:w-[120px] lg:w-[150px] lg:flex xl:flex-1 max-w-[300px] justify-end min-h-screen relative">
      <div className="fixed flex flex-col justify-between top-0 md:px-3 w-[68px] xl:w-[275px] h-full ">
        <div>
          <Link to="/" className="hidden xl:block">
            <img src={logo_dark} className="dark:hidden w-[200px] px-2 pt-3" />
            <img
              src={logo_light}
              className="hidden dark:block w-[200px] px-2 pt-3"
            />
          </Link>
          <div data-tut="Navigations">
            <nav className="flex flex-col justify-center items-center lg:items-start mt-4">
              {Navlists}

              <Notification count={state.totalNotifications} />

              {/* <Approval count_appr={count_appr} /> */}
            </nav>
          </div>
          <HelpDesk />
        </div>

        <div className="mb-3">
          <div className="flex justify-center items-center">
            <Link
              to={`/${username}`}
              className="min-w-[52px] max-w-[52px] flex justify-center items-center mr-2 cursor-pointer"
            >
              <UserIcon employeeId={user.EmpID} />
            </Link>
            <div className=" w-full justify-between items-center hidden xl:flex">
              <Link to={`/${username}`}>
                <p>
                  {firstName(user?.Fname)} {NormalizeText(user?.Lname)}
                </p>
                <p className="text-gray-500 -mt-1">@{username}</p>
              </Link>
              <UserMenu />
            </div>
          </div>
          <HolidayCountdown />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
