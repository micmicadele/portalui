import React from "react";
import { useSelector } from "react-redux";
import UserIcon from "@components/User/UserIcon";
import ButtonMenu from "@components/Posts/components/Header/ButtonMenu";
import { useParams } from "react-router-dom";

const Info = ({ posted_by, emp_id, noSettings = false, post_id }) => {
  const { user } = useSelector((state) => state.user);
  const { username } = useParams();
  const isOwned = +user?.EmpID === +emp_id;

  return (
    <div className="flex gap-2 items-center">
      <div className="basis-[50px]">
        <UserIcon employeeId={emp_id} />
      </div>
      <div className="flex w-full justify-between">
        <div className={`flex flex-col text-sm`}>
          <p className="font-bold text-primary-green">{posted_by}</p>
          <p className="text-gray-400">@{username}</p>
        </div>
        <div>
          {isOwned && <ButtonMenu noSettings={noSettings} post_id={post_id} />}
        </div>
      </div>
    </div>
  );
};

export default Info;
