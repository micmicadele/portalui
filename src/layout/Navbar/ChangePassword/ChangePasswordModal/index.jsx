import Modal from "@components/ui/Modal";
import React from "react";
import { useRef, useEffect, useState } from "react";
import { instance } from "@lib/axios";
import { useSelector } from "react-redux";
import { useMemo } from "react";
import { useChangePasswordMutation } from "@components/MyPost/services/postSlice";
import { toast } from "react-toastify";

const ChangePasswordModal = ({ open, setOpen }) => {
  const [oldPasswordError, setOldPasswordError] = useState(false);
  const [confirmPasswordError, setConfirmPasswordError] = useState(false);
  const [changePassword, { isLoading, isSuccess, error, data }] =
    useChangePasswordMutation();
  const { user } = useSelector((state) => state.user);
  const emp_id = user?.EmpID;
  const newPasswordRef = useRef();
  const confirmPasswordRef = useRef();

  useEffect(() => {
    if (data?.status === 201) {
      toast.success(`${data?.message}`);
      setOpen(false);
    }
  }, [data]);

  const formIsValid = useMemo(
    () =>
      !oldPasswordError &&
      !confirmPasswordError &&
      newPasswordRef.current?.value?.length > 0,
    [oldPasswordError, confirmPasswordError],
  );

  const handlePasswordBlur = async (e) => {
    const old_password = e.target.value;

    const validatePassword = async () => {
      try {
        const response = await instance.post("api/validatePassword", {
          emp_id,
          old_password,
        });

        if (response?.status === 200) {
          setOldPasswordError(false);
        }
      } catch (e) {
        console.error(e);
        setOldPasswordError(true);
      }
    };

    validatePassword();
  };

  const handleConfirmBlur = (e) => {
    const new_password = newPasswordRef.current.value;
    const confirm_password = confirmPasswordRef.current.value;

    if (confirm_password.length === 0) {
      return;
    }

    if (new_password != confirm_password) {
      setConfirmPasswordError(true);
    } else {
      setConfirmPasswordError(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if(oldPasswordError) return toast.error("Wrong password.");
    if(newPasswordRef.current.value.length <= 0) return toast.error("New password not detected.");
    if(confirmPasswordError) return toast.error("Password does not match.");

    const data = {
      emp_id,
      password: confirmPasswordRef.current?.value,
    };

    changePassword(data);
  };

  return (
    <Modal open={open} onClose={() => setOpen(false)}>
      <div className="bg-white max-w-[520px] w-full -mt-40 rounded-xl dark:bg-dark dark:text-dark ">
        <div className="py-5 rounded-xl flex justify-between mx-4">
          <div className="flex gap-7 items-center">
            <div className=" cursor-pointer" onClick={() => setOpen(false)}>
              x
            </div>
            <h2 className="font-bold">Change Password</h2>
          </div>
          <button
            className="btn  duration-100 px-[32px] btn-primary"
            onClick={handleSubmit}
          >
            Save
          </button>
        </div>
        <div className="px-4 pb-7">
          <div className="flex flex-col">
            <label
              htmlFor=""
              className="text-black/60 dark:text-dark dark:text-opacity-50 mb-1"
            >
              Old Password
            </label>
            <input
              type="password"
              className={`w-full border dark:bg-dark outline-none dark:border-dark p-2 rounded-md ${
                oldPasswordError && "border-red-500"
              } ${formIsValid && "border-green-500"}`}
              onBlur={handlePasswordBlur}
            />

            {oldPasswordError && (
              <span className="text-xs text-red-500 mt-1">Wrong password.</span>
            )}
          </div>
          <div className="flex flex-col mt-2">
            <label
              htmlFor=""
              className="text-black/60 dark:text-dark dark:text-opacity-50 mb-1"
            >
              New Password
            </label>
            <input
              type="password"
              className={`w-full border dark:bg-dark outline-none dark:border-dark p-2 rounded-md ${
                formIsValid && "border-green-500"
              }`}
              onBlur={handleConfirmBlur}
              ref={newPasswordRef}
            />
          </div>
          <div className="flex flex-col mt-2">
            <label
              htmlFor=""
              className="text-black/60 dark:text-dark dark:text-opacity-50 mb-1"
            >
              Confirm Password
            </label>
            <input
              type="password"
              className={`w-full border dark:bg-dark outline-none dark:border-dark p-2 rounded-md ${
                confirmPasswordError && "border-red-500"
              } ${formIsValid && "border-green-500"}`}
              onBlur={handleConfirmBlur}
              ref={confirmPasswordRef}
            />
            {confirmPasswordError && (
              <span className="text-xs text-red-500 mt-1">
                Password does not match.
              </span>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ChangePasswordModal;
