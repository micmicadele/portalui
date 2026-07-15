import { logOutUser } from "@services/AuthServices";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const { user, token, username } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = (e) => {
    e.preventDefault();
    if (confirm("Are you sure you want to logout?")) {
      logOutUser(token, dispatch, navigate);
    }
  };

  return (
    <div
      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 hover:rounded-lg dark:hover:text-white cursor-pointer"
      onClick={handleLogout}
    >
      Logout
    </div>
  );
};

export default Logout;
