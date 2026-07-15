import Input from "@components/ui/Input";
import { useRef } from "react";
import { useSelector } from "react-redux";
import useSchedLeave from "../../Hooks/useShedLeave";
import { usePatchReschedLeaveMutation } from "../../Services/leaveSlice";

const FormIndex = ({ leave }) => {
  const { user } = useSelector((state) => state.user);
  const datefrom = useRef(leave.leaveFrom);
  const dateto = useRef(leave.leaveTo);
  const { currentDate, subtractDate } = useSchedLeave();
  const [patchReschedLeave] = usePatchReschedLeaveMutation();
  const handleSubmitSchedLeave = async (e) => {
    e.preventDefault();
    const from = datefrom.current?.value;
    const to = dateto.current?.value;

    const data = {
      id: leave.id,
      empid: user?.EmpID,
      leaveFrom: datefrom.current?.value,
      leaveTo: dateto.current?.value,
      totalLeave: subtractDate(from, to),
      modifiedAt: currentDate,
    };

    await patchReschedLeave(data);
  };

  return (
    <>
      <form onSubmit={handleSubmitSchedLeave}>
        <div className="flex gap-4">
          <Input label="From " id="date-from" ref={datefrom} type="date" />
          <Input label="To " id="date-to" ref={dateto} type="date" />
        </div>
        <div className="flex gap-10 items-center justify-center mt-5">
          <button
            type="submit"
            className="px-4 py-2 bg-green-600 rounded-md text-white"
          >
            Update
          </button>
        </div>
      </form>
    </>
  );
};

export default FormIndex;
