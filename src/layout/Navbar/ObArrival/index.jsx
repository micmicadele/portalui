import DataTable from "react-data-table-component";
import Modal from "@components/ui/Modal";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import {
  useGetObArrivalQuery,
  useEditObArrivalMutation,
} from "@pages/Applications/Services/applicationSlice";
import { useEffect, useState } from "react";
import useToggle from "@hooks/useToggle";
import useDarkMode from "@hooks/useDarkMode";
import ObArrivalForm from "./ObArrivalForm";
import { useColumn } from "./constants/columns";
import { toast } from "react-toastify";

const ObArrival = ({ onClose }) => {
  const { isDarkMode } = useDarkMode();
  const userid = localStorage.getItem("empId");
  const [open, setOpen] = useToggle(false);
  const [selectRow, setSelectedRow] = useState({});
  const [pending, setPending] = useToggle(false);
  const { data } = useGetObArrivalQuery(userid);
  const [postArrival, { data: arrivalData, isSuccess, isError, error }] =
    useEditObArrivalMutation();

  const handlePostArrival = async (list) => {
    const formdata = Object.assign({}, selectRow, list);
    await postArrival(formdata);
  };

  const handleModal = (row) => {
    setSelectedRow(row);
    setOpen(true);
  };

  useEffect(() => {
    // -- after success
    if (isSuccess) {
      toast.success("OB Arrival has been successfully saved!");
      setSelectedRow();
      onClose();
    } else if (isError) toast.error(`${error?.data?.message}`);
  }, [arrivalData]);

  //
  return (
    <div className="bg-white dark:bg-dark rounded-lg w-[95vw] max-w-[1400px] max-h-[90vh] overflow-hidden flex flex-col mx-4">
      <div className="flex items-center justify-between p-4 border-b dark:border-dark">
        <h3 className="font-bold text-xl">Official Business Trip Arrival</h3>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 dark:hover:bg-dark-light rounded-full transition-colors"
        >
          <CloseOutlinedIcon />
        </button>
      </div>

      <div className="max-h-[270px] overflow-y-auto">
        <DataTable
          columns={useColumn(handleModal)}
          data={data}
          progressPending={pending}
          pagination
          highlightOnHover
          striped
          theme={isDarkMode ? "dark" : "default"}
          paginationPerPage={5}
          paginationRowsPerPageOptions={[5, 10, 20]}
        />
      </div>

      <Modal open={open} onClose={() => setOpen(false)}>
        <ObArrivalForm
          onClose={() => setOpen(false)}
          formdata={selectRow}
          postArrival={handlePostArrival}
        />
      </Modal>
    </div>
  );
};

export default ObArrival;
