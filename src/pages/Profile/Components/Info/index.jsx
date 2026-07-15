import React from "react";
import Footer from "./Footer";
import Bio from "./Bio";
import EmployeeInfo from "./EmployeeInfo";
import Profile from "./Profile";
import bgImage from "@assets/bg_main.jpeg";
import CoverPhoto from "./Profile/CoverPhoto";

const Info = ({ sameUser, userInfo }) => {
  const { coverPhoto } = userInfo;

  return (
    <>
      <div className="w-full h-[202px] bg-gray-300 overflow-hidden">
        <CoverPhoto coverPhoto={coverPhoto} />
      </div>
      <div className="p-4 flex flex-col border-b dark:border-dark">
        <Profile {...userInfo} sameUser={sameUser} />
        <EmployeeInfo {...userInfo} />
        <Bio {...userInfo} />
        <Footer {...userInfo} />
      </div>
    </>
  );
};

export default Info;
