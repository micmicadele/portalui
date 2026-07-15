import Modal from "../Modal";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";

const ConfirmModal = ({
  message = "Are you sure?",
  open = false,
  loading = false,
  title = "Confirmation",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm = () => {},
  onCancel = () => {},
}) => {
  return (
    <Modal open={open} onClose={() => {}} zIndex={6000}>
      <div
        className={`bg-white w-full rounded-xl dark:bg-dark dark:text-dark max-w-[300px]`}
      >
        {/* Header */}
        <div className="py-5 rounded-xl flex justify-between mx-4">
          <div className="flex justify-between items-center w-full">
            <div className="flex gap-4 items-center">
              <h2 className="font-bold">{title}</h2>
            </div>
          </div>
        </div>
        {/* Body */}
        <div className="bg-white dark:bg-dark max-w-[200px] rounded-md px-6 py-2">
          {message}
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4 px-4 py-2">
          <button
            className="rounded-xl bg-rose-600 hover:bg-rose-700 active:bg-rose-900 text-white p-2"
            disabled={loading}
            onClick={() => onCancel()}
          >
            {cancelLabel}
          </button>
          <button
            className="rounded-xl bg-green-600 text-white p-2"
            disabled={loading}
            onClick={() => onConfirm()}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
