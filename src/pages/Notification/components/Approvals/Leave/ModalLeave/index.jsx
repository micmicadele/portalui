import Modal from "@components/ui/Modal";
import { useAddLeaveApprovalMutation } from "@pages/Notification/services/notificationSlice";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import Row from "./row";

const ModalLeave = ({ open, setOpen, data }) => {
  const { user } = useSelector((state) => state.user);
  const [addLeaveApproval, { isError, isSuccess, error, data: dataApproval }] =
    useAddLeaveApprovalMutation();

  useEffect(() => {
    if (isError) {
      toast.error(`${error}`);
      console.error(error);
    }
    if (dataApproval?.status == 201) {
      toast.success(`${dataApproval?.message}`);
    }
  }, [dataApproval, error, isError]);

  const testHandle = () => {
    const checkboxes = document.querySelectorAll(".test");
    const arrayCheckboxes = Array.from(checkboxes).filter(
      (x) => x.checked && x
    );

    const data = arrayCheckboxes.map((x) => ({
      recordNo: +x.parentNode.parentNode.getAttribute("data-recordno"),
      status: x.value,
    }));

    console.log(data);

    const formData = new FormData();
    data.forEach((x) => {
      formData.append(`data[]`, JSON.stringify(x));
    });
    formData.append("approver_id", user?.EmpID);

    addLeaveApproval(formData);
  };

  return (
    <Modal open={open} onClose={setOpen}>
      <div className=" bg-white max-w-[1100px] rounded-md">
        <div className="flex border-b p-4 justify-between">
          <h2>List Of Leave Application</h2>
          <div>X</div>
        </div>

        <div className="relative overflow-x-auto  sm:rounded-lg p-4">
          <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400 ">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Date Filed
                </th>
                <th scope="col" className="px-4 py-3">
                  Branch
                </th>
                <th scope="col" className="px-4 py-3">
                  Name
                </th>
                <th scope="col" className="px-4 py-3">
                  Type
                </th>
                <th scope="col" className="px-4 py-3">
                  Reason
                </th>
                <th scope="col" className="px-4 py-3">
                  From
                </th>
                <th scope="col" className="px-4 py-3">
                  To
                </th>
                <th scope="col" className="px-4 py-3 ">
                  No. of Days
                </th>
                <th scope="col" className="px-4 py-3">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {data?.map((x, index) => (
                <Row {...x} key={index} />
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-4 flex justify-end mb-3">
          <button className="btn-primary px-4 py-2" onClick={testHandle}>
            Update
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ModalLeave;
