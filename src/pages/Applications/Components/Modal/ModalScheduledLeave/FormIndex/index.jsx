import Input from "@components/ui/Input";
import { useRef } from "react";
import { useSelector } from "react-redux";
import { usePostInsertLeaveMutation } from "../Services/leaveSlice";
import { toast } from "react-toastify";

const FormIndex = () => {
  const { user } = useSelector((state) => state.user);
  const datefrom = useRef();
  const dateto = useRef();
  const days = useRef();

  const [postInsertLeave, { isLoading, data, isError, error }] =
    usePostInsertLeaveMutation();

  const changeDates = () => {
    const from = datefrom.current?.value;
    const to = dateto.current?.value;
  };

  const objectToFormData = (obj) => {
    const formData = new FormData();

    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        formData.append(key, obj[key]);
      }
    }

    return formData;
  };

  const handleSubmitSchedLeave = async (e) => {
    e.preventDefault();
    const data = {
      empid: user?.EmpID,
      leaveFrom: datefrom.current?.value,
      leaveTo: dateto.current?.value,
      totalLeave: 1,
      modifiedAt: datefrom.current?.value,
      reschedReference: 0,
      leaveType: 1,
    };

    const formData = objectToFormData(data);

    const request = await postInsertLeave(formData);

    if (request.data.message == "inserted") {
      toast.success(`Successfully created!`);
    } else {
      toast.warning(`Error`);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmitSchedLeave}>
        <div className="flex gap-4">
          <Input
            label="From "
            id="date-from"
            ref={datefrom}
            type="date"
            onBlur={changeDates}
          />
          <Input
            label="To "
            id="date-to"
            ref={dateto}
            type="date"
            onBlur={changeDates}
          />
        </div>
        <div className="flex gap-10 items-center justify-center mt-5">
          <button
            type="submit"
            className="px-4 py-2 bg-green-600 rounded-md text-white"
          >
            Insert
          </button>
        </div>
      </form>
    </>
  );
};

export default FormIndex;
