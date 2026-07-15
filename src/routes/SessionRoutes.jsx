import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const SessionRoutes = ({ children }) => {
  const user = useSelector((state) => state.user);
  return !user.token ? children : <Navigate to="/" />;
};

export default SessionRoutes;
