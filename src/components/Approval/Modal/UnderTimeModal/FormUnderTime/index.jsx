import Input from "@components/ui/Input";
import { DateTimeDisplay } from "@utils/DateFormatter";
const FormUnderTime = ({ data }) => {
  return (
    <div className="grid grid-cols-4 p-4 gap-4">
      <div className="col-span-2">
        <Input value={data?.division} label="Branch" readOnly={true} />
      </div>
      <div className="col-span-2">
        <Input
          value={DateTimeDisplay(data?.UtTime)}
          label="Date of U.T."
          readOnly={true}
        />
      </div>
      <div className="col-span-2">
        <Input value={data?.cName} label="Name of Employee" readOnly={true} />
      </div>
      <div className="col-span-2">
        <Input value={data?.positn} label="Designation" readOnly={true} />
      </div>
      <div className="col-span-4">
        <Input
          textarea="true"
          value={data?.Reason}
          label="Reason"
          readOnly={true}
        />
      </div>
    </div>
  );
};
export default FormUnderTime;
