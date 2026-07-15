import React from "react";
import UserIcon from "@components/User/UserIcon";
import useToggle from "@hooks/useToggle";
import EditProfileModal from "./EditProfileModal";

const Profile = ({ sameUser, emp_id, username, coverPhoto, bio }) => {
  const [open, setOpen] = useToggle(false);

  return (
    <>
      <div className="flex justify-between">
        <div className="h-[60px] group">
          <UserIcon employeeId={emp_id} size="Profile" />
          {/* <div className="absolute rounded-full w-[135px] h-[135px] -translate-y-20 bg-red-300"></div> */}
        </div>
        <div>
          {sameUser && (
            <button
              className="rounded-full border py-2 px-4 text-sm font-bold hover:bg-gray-100 duration-100"
              onClick={() => setOpen(true)}
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
      <EditProfileModal
        open={open}
        setOpen={setOpen}
        coverPhoto={coverPhoto}
        bio={bio}
        emp_id={emp_id}
        username={username}
      />
    </>
  );
};

export default Profile;
