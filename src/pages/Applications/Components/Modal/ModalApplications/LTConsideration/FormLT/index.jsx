import Input from "@components/ui/Input";
import useLTConsideration from "../../WFH/FormWFH/Hooks/useLTConsideration";
import FormButton from "@components/ui/FormButton";
import ConfirmModal from "@components/ui/ConfirmModal";
import { DateFormatter } from "@utils/DateFormatter";
import useToggle from "@hooks/useToggle";
import { useAddLTConsiderationApplicationMutation } from "@pages/Applications/Services/applicationSlice";
import moment from "moment";
import { useEffect } from "react";
import { toast } from "react-toastify";

const FormLT = ({ closeModal }) => {
  const {
    user,
    dateFromRef,
    reasonRef,
    approverRef,
    approverId,
    approverName,
    errorDate,
    handleChangeDateFrom,
  } = useLTConsideration();

  const [open, setOpen] = useToggle(false);

  const [postApplication, { data, isLoading, isError }] =
    useAddLTConsiderationApplicationMutation();

  const handleSubmit = async () => {
    setOpen(false);

    await postApplication({
      EmpId: user?.EmpID,
      trdate: DateFormatter(dateFromRef.current?.value, "short"),
      DateFiled: moment().format("YYYY-MM-DD HH:mm:00:00"),
      reason: reasonRef?.current?.value,
      is_deleted: 0,
      forwardto: approverId,
    });
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    setOpen(true);
  };

  useEffect(() => {
    if (data?.status === 201) {
      toast.success(`${data.message}`);
      closeModal();
    }

    if (isError) {
      console.error(error);
    }
  }, [data]);

  return (
    <>
      <ConfirmModal
        open={open}
        loading={isLoading}
        onConfirm={handleSubmit}
        onCancel={() => setOpen((val) => !val)}
      />
      <form onSubmit={handleConfirm}>
        <div className="flex items-center gap-3">
          <Input
            label="Date"
            id="date-and-time"
            ref={dateFromRef}
            type="date"
            error={errorDate}
            onBlur={handleChangeDateFrom}
            required
          />
        </div>

        <div className="mt-2">
          <Input
            label="Purpose"
            id="purpose"
            ref={reasonRef}
            textarea="true"
            required
          />
        </div>

        <div className="mt-2">
          <Input
            label="Forward To"
            id="approver"
            ref={approverRef}
            type="text"
            readOnly
            defaultValue={approverName}
          />
        </div>

        <FormButton isLoading={false} title="Create" />
      </form>
    </>
  );
};

export default FormLT;
