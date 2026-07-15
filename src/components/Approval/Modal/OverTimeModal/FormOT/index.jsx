import Input from "@components/ui/Input";
import moment from "moment/moment";
const FormOT = ({ data }) => {
  const dateformat = (date) => {
    return moment(date).format("YYYY-MM-DD");
  };

  const timeformat = (date) => {
    return moment(date).format("HH:mm");
  };
  return (
    <div className="grid grid-cols-4 p-4 gap-4">
      <div className="col-span-4">
        <Input value={data?.division} label="Branch" readOnly={true} />
      </div>
      <div className="col-span-2">
        <Input value={data?.cName} label="Name of Employee" readOnly={true} />
      </div>
      <div className="col-span-2">
        <Input value={data?.positn} label="Designation" readOnly={true} />
      </div>
      <div className="col-span-2">
        <Input
          value={dateformat(data?.OtDate)}
          label="Date of O.T."
          readOnly={true}
        />
      </div>
      <Input
        type="time"
        value={timeformat(data?.StartTime)}
        label="From"
        readOnly={true}
      />
      <Input
        type="time"
        value={timeformat(data?.EndTime)}
        label="To"
        readOnly={true}
      />
      <div className="col-span-4">
        <Input
          textarea="true"
          value={data?.Purpose}
          label="Purpose"
          readOnly={true}
        />
      </div>
    </div>
  );
};
export default FormOT;
