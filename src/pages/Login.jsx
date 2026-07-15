import React, { useEffect, useState } from "react";
import logo from "@assets/esuite-logo/logo-app-icon.svg";
import { rememberIpAddress } from "../services/AuthServices";
import DefaultContent from "@components/Login/DefaultContent";
import Remembered from "@components/Login/Remembered";
import useLogin from "./hooks/useLogin";
import { ToastContainer } from "react-toastify";

const Login = () => {
  const [empId, setEmpId] = useState("");
  const [password, setPassword] = useState("");
  const [data, setData] = useState();
  const [isRemember, setIsRemember] = useState(false);
  const { signInUser } = useLogin();
  const handleEmpIdChange = (e) => {
    setEmpId(e.target.value);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const handleChandeId = (id) => {
    setEmpId(id);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formdata = new FormData();
    formdata.append("empId", empId);
    formdata.append("password", password);
    await signInUser(formdata);
  };

  useEffect(() => {
    const isRegistered = async () => {
      const response = await rememberIpAddress();
      if (response.status === 201) {
        setIsRemember(true);
        setData(response.user);
        setEmpId(data?.EmpID);
      }
    };

    isRegistered();
  }, []);

  let content = "";

  if (isRemember) {
    content = (
      <Remembered
        logo={logo}
        changeComponent={setIsRemember}
        handleSubmit={handleSubmit}
        handleEmpIdChange={handleChandeId}
        handlePasswordChange={handlePasswordChange}
        data={data}
      />
    );
  } else {
    content = (
      <DefaultContent
        handleEmpIdChange={handleEmpIdChange}
        handlePasswordChange={handlePasswordChange}
        handleSubmit={handleSubmit}
        logo={logo}
      />
    );
  }

  return (
    <div className="h-screen flex flex-col justify-center lg:gap-24 md:gap-12 items-center p-12 lg:flex-row md:flex-row">
      {/* <Quote /> */}
      {content}
      <ToastContainer />
    </div>
  );
};

export default Login;
