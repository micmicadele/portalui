import React, { useState } from "react";
import ChangePasswordModal from "./ChangePasswordModal";

const ChangePassword = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white cursor-pointer"
        onClick={() => setOpen(true)}
      >
        Change Password
      </div>
      {open && <ChangePasswordModal open={open} setOpen={setOpen} />}
    </>
  );
};

export default ChangePassword;
