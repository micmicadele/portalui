import CloseIcon from "@mui/icons-material/Close";
const CloseModal = ({ close, title }) => {
  return (
    <div className="rounded-xl">
      <div className="w-full flex justify-between p-3 border-gray-300">
        <div className="font-bold">{title}</div>
        <button
          onClick={close}
          className="float-right rounded-full text-white bg-neutral-700 hover:bg-neutral-800 active:bg-neutral-900"
        >
          <CloseIcon />
        </button>
      </div>
    </div>
  );
};

export default CloseModal;
