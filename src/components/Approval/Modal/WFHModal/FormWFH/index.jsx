import Input from "@components/ui/Input";
import moment from "moment/moment";
const FormWFH = ({ data }) => {
  const dateformat = (date) => {
    return moment(date).format("YYYY-MM-DD");
  };

  const timeformat = (date) => {
    return moment(date).format("hh:mm");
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
          value={dateformat(data?.wfhDate)}
          label="WFH Date"
          readOnly={true}
        />
      </div>
      <Input value={dateformat(data?.StartTime)} label="From" readOnly={true} />
      <Input value={dateformat(data?.EndTime)} label="To" readOnly={true} />
      <div className="col-span-4">
        <Input
          textarea="true"
          value={data?.Reason}
          label="Reason"
          readOnly={true}
        />
      </div>
      <div className="col-span-4">
        <Input value={data?.Projname} label="Project Name" readOnly={true} />
      </div>
    </div>
  );
};
export default FormWFH;
