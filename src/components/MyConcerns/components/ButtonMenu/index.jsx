import useToggle from "@hooks/useToggle";
import MoreHorizOutlinedIcon from "@mui/icons-material/MoreHorizOutlined";
import { useEffect, useRef } from "react";
import { useDeleteConcernMutation } from "@pages/HelpDesk/services/helpdeskSlice";
import { toast } from "react-toastify";

const ButtonMenu = ({ concern_id }) => {
  const userid = localStorage.getItem("empId");
  const [openSettings, setOpenSettings] = useToggle(false);
  const dropDownSetting = useRef();
  const [deleteConcern, { data, error }] = useDeleteConcernMutation();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropDownSetting.current &&
        !dropDownSetting.current.contains(e.target)
      ) {
        setOpenSettings(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropDownSetting]);

  useEffect(() => {
    if (data?.status == 201) {
      toast.success(`${data?.message}`);
      setTimeout(() => {
        window.location.replace(window.location.href);
      }, 1000);
    }

    if (data?.status == 401) {
      toast.error(`${data?.message}`);
    }
  }, [data]);

  const handleDeleteConcern = async () => {
    const formdata = { empid: userid, uid: concern_id };
    await deleteConcern(formdata);
  };
  return (
    <>
      <button
        className={`cta-button ml-auto hover:bg-dark-light duration-200 btn`}
        onClick={() => setOpenSettings(true)}
      >
        <MoreHorizOutlinedIcon className="text-gray-400 cta-button " />
      </button>

      <div
        id="dropdownDivider"
        className={`z-10 absolute bg-white divide-y divide-gray-100 rounded shadow w-44 dark:bg-gray-700 dark:divide-gray-600 ${
          openSettings ? "block" : "hidden"
        } -ml-40 rounded-xl dropdownSettings`}
        ref={dropDownSetting}
      >
        <ul
          className="py-1 text-sm text-gray-700 dark:text-gray-200"
          aria-labelledby="dropdownDividerButton"
        >
          <li>
            <button
              className="px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white w-full"
              onClick={handleDeleteConcern}
            >
              Delete Concern
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default ButtonMenu;
