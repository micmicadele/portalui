import { useEffect, useState } from "react";
import {
  useGetHealthDeclarationQuery,
  usePostHealthDeclarationMutation,
} from "./services/healthdeclarationSlice";
import useToggle from "@hooks/useToggle";
import Modal from "@components/ui/Modal";
import moment from "moment/moment";
import Input from "@components/ui/Input";
import ConfirmModal from "@components/ui/ConfirmModal";
import { choices, intial_data } from "./constants/columns";
import { toast } from "react-toastify";

const HealthDeclaration = () => {
  const [open, setOpen] = useToggle(false);
  const [openConfirm, setOpenConfirm] = useToggle(false);
  const [selected, setSelected] = useState([]);
  const userid = localStorage.getItem("empId");
  const { data } = useGetHealthDeclarationQuery(userid);
  const [postHD, { data: hd, isLoading }] = usePostHealthDeclarationMutation();
  const now = moment().format("YYYY-MM-DD");

  const handleChange = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setSelected([...selected, value]);
    } else {
      setSelected(selected.filter((item) => item !== value));
    }
  };

  const saveHealthDeclaration = async () => {
    const formdata = intial_data;

    if (selected.length > 0) {
      for (let index = 0; index < selected.length; index++) {
        const value = selected[index];

        formdata[value] = 1;
      }
    }
    formdata.Empid = userid;
    await postHD(formdata);
    setOpenConfirm(false);
  };

  const handleOpenConfirm = () => {
    setOpen(false);
    setOpenConfirm(true);
  };

  const handleCloseConfirm = () => {
    setOpen(true);
    setOpenConfirm(false);
  };

  useEffect(() => {
    if (data) {
      setOpen(Object.keys(data).length === 0);
    }
  }, [data]);

  useEffect(() => {
    const print = async (uid) => {
      await window.open(
        `${import.meta.env.VITE_API_URL_DEVELOPMENT}api/health-declaration/print/${uid}`,
        "Health Declaration Form",
        "width=1200,height=800,status=1,toolbar=1,menubar=1",
      );
    };

    if (hd?.status == 201) {
      toast.success(`${hd?.message}`);
      setOpen(false);
      print(hd?.hdid);
    }

    if (hd?.status == 401) {
      toast.error(`${hd?.message}`);
    }
  }, [hd]);

  return (
    <>
      <Modal open={open} onClose={() => {}}>
        <ConfirmModal
          open={openConfirm}
          onConfirm={saveHealthDeclaration}
          onCancel={handleCloseConfirm}
        />
        <div className="bg-white text-black dark:bg-dark dark:text-white rounded-lg w-[70vw] max-w-[1400px] max-h-[90vh] overflow-hidden flex flex-col mx-4">
          <div className="flex items-center justify-between p-4 border-b dark:border-dark">
            <h3 className="font-bold text-xl">Health Declaration Form</h3>
          </div>

          {/* Form */}
          <div className="flex flex-col p-4 gap-4">
            <div className="w-[25%]">
              <Input value={now} label="Declaration Date" readOnly={true} />
            </div>

            <div className="font-bold">Do you have any of the following?</div>
            <div className="flex gap-4">
              {choices.map((choice) => {
                return (
                  <label className="flex gap-2">
                    <input
                      type="checkbox"
                      value={choice.value}
                      onChange={handleChange}
                    />
                    {choice.label}
                  </label>
                );
              })}{" "}
            </div>
          </div>
          <div className="flex self-end pb-4 px-4">
            <button
              className="btn-primary rounded-lg px-4 py-2"
              onClick={handleOpenConfirm}
              disabled={isLoading}
            >
              Save
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default HealthDeclaration;
