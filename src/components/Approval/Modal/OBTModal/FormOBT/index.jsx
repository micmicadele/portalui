import Input from "@components/ui/Input";
import { DateTimeDisplay } from "@utils/DateFormatter";
const FormOBT = ({ data }) => {
  return (
    <div className="grid grid-cols-4 p-4 gap-4">
      <div className="col-span-2">
        <Input value={data?.division} label="Branch" readOnly={true} />
      </div>
      <div className="col-span-2">
        <Input
          value={DateTimeDisplay(data?.DepDate)}
          label="Departure Time"
          readOnly={true}
        />
      </div>
      <div className="col-span-2">
        <Input value={data?.cName} label="Name of Employee" readOnly={true} />
      </div>
      <div className="col-span-2">
        <Input value={data?.positn} label="Designation" readOnly={true} />
      </div>
      <div className="col-span-2">
        <Input value={data?.Origin} label="Origin" readOnly={true} />
      </div>
      <div className="col-span-2">
        <Input value={data?.Destination} label="Designation" readOnly={true} />
      </div>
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
export default FormOBT;
