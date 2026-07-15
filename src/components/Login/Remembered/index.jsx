import UserIcon from "@components/User/UserIcon";
import { useEffect, useState } from "react";

const Remembered = ({
  logo,
  changeComponent,
  data,
  handleSubmit,
  handleEmpIdChange,
  handlePasswordChange,
}) => {
  useEffect(() => {
    if (data) {
      handleEmpIdChange(data.EmpID);
    }
  }, [data]);
  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col justify-center gap-5 w-full h-full max-w-[250px]">
        <div className="flex items-center self-start justify-center w-full">
          <img src={logo} className="max-w-[150px]" />
        </div>
        <div className="flex items-center gap-2">
          <div className="rounded-full border border-gray-300">
            <UserIcon employeeId={data?.EmpID} />
          </div>
          <div className="flex flex-col text-xs">
            <p>
              <b>NAME:</b> {data?.Fname} {data?.Lname}
            </p>
            <p>
              <b>Employee ID:</b> {data?.EmpID}
            </p>
          </div>
        </div>
        <input
          type="password"
          className=" p-3 border-gray-300 border-solid border rounded-md"
          placeholder="Password"
          onChange={handlePasswordChange}
        />
        <button className="p-2 bg-gradient-to-tr text-white from-blue-600 to-green-500 rounded-lg font-bold">
          Log In
        </button>
        <p className="text-gray-400 text-sm mt-8">
          This is not your account?
          <span
            className="text-green-600 cursor-pointer"
            onClick={() => changeComponent(false)}
          >
            Click here!
          </span>
        </p>
      </div>
    </form>
  );
};

export default Remembered;
