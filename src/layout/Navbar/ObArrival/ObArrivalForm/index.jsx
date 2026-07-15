import CloseModal from "@components/ui/Modal/CloseModal";
import Input from "@components/ui/Input";
import SaveIcon from "@mui/icons-material/Save";
import { toast } from "react-toastify";
import moment from "moment/moment";

const ObArrivalForm = ({ onClose, formdata, postArrival }) => {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());

    if (moment(data.DepDate).isAfter(data.ArvDate))
      return toast.error("Arrival Date can`t be earlier than departure date!");
    if (isNaN(data?.ActNoDays) || data?.ActNoDays <= 0)
      return toast.error("Actual number of days?");
    await postArrival(data);
  };
  return (
    <div className="bg-white max-w-[700px] w-full m-10 p-2 rounded-xl dark:bg-dark dark:text-dark">
      <CloseModal close={onClose} title="Official Business Trip Edit Form" />
      <div className="p-2">
        <form action="POST" onSubmit={handleSubmit}>
          <div className="mb-4 grid grid-cols-2 gap-2">
            <Input
              label="Departure Date"
              name="DepDate"
              readOnly
              value={formdata?.DepDate}
              type="datetime-local"
            />
            <Input
              label="Origin"
              name="Origin"
              readOnly
              value={formdata?.Origin}
              type="text"
            />
            <div className="col-span-2">
              <Input
                label="Destination"
                name="Destination"
                readOnly
                value={formdata?.Destination}
                type="text"
              />
            </div>
            <Input
              label="Arrival Date"
              name="ArvDate"
              type="datetime-local"
              required
            />
            <Input
              label="Actual No. of Day(s)"
              name="ActNoDays"
              type="number"
              min="0.5"
              step="0.5"
              required
              defaultValue={formdata?.EstNoDays}
            />
            <div className="col-span-2">
              <Input
                label="Employee Accomplishment"
                name="accomplishment"
                required
                textarea="true"
              />
            </div>
          </div>
          <div className="text-right">
            <button
              className="bg-green-500 hover:bg-green-600 active:bg-green-700 text-white py-2 px-4 rounded-md font-bold"
              type="submit"
            >
              <SaveIcon /> SAVE
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ObArrivalForm;
