import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "@pages/Home";
import Notification from "@pages/Notification";
// import Message from "@pages/Message";
import Profile from "@pages/Profile";
import SinglePost from "./SinglePost";
import Programs from "@pages/Programs";
import Applications from "@pages/Applications";
import Admin from "@pages/Admin";
import HelpDesk from "@pages/HelpDesk";
import HelpDeskUser from "@pages/HelpDeskUser";
import Approval from "@pages/Approval";

const PageComponents = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:username" element={<Profile />} />
        <Route path="/:username/status/:post_id" element={<SinglePost />} />
        <Route path="/notification" element={<Notification />} />
        {/* <Route path="/messages" element={<Message />} /> */}
        <Route path="/admin" element={<Admin />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/applications" element={<Applications />} />
        {/* <Route path="/helpdesk" element={<HelpDesk />} />
        <Route path="/helpdesk/profiling" element={<HelpDeskUser />} /> */}
        <Route path="/approver" element={<Approval />} />
      </Routes>
    </>
  );
};

export default PageComponents;
