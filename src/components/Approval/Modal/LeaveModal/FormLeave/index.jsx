import Input from "@components/ui/Input";
import { DateFormatter } from "@utils/DateFormatter";
const FormLeave = ({ data }) => {
  const LvParse = (type) => {
    switch (type) {
      case "SL":
        return "Sick Leave";
      case "VL":
        return "Vacation Leave";
      case "EL":
        return "Emergency Leave";
      case "BL":
        return "Bereavement Leave";
      case "ML":
        return "Maternity Leave";
      case "PL":
        return "Paternity Leave";
      case "MCL":
        return "Magna Carta Leave";
      case "SPL":
        return "Solo Parent Leave";
    }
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
      <Input
        value={LvParse(data?.LeaveType?.trim())}
        label="Type Leave"
        readOnly={true}
      />
      <Input value={data?.NoOfDays} label="No. of Day(s)" readOnly={true} />
      <Input
        value={DateFormatter(data?.StartDate)}
        label="From"
        readOnly={true}
      />
      <Input value={DateFormatter(data?.EndDate)} label="To" readOnly={true} />
      <div className="col-span-4">
        <Input
          textarea="true"
          value={data?.Reason}
          label="Purpose"
          readOnly={true}
        />
      </div>
    </div>
  );
};
export default FormLeave;
