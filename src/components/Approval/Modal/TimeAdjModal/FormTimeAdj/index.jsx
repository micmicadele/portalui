import Input from "@components/ui/Input";
const FormTimeAdj = ({ data }) => {
  return (
    <div className="grid grid-cols-4 p-4 gap-4">
      <Input
        label="Date to Adjust"
        id="start-date"
        type="date"
        value={data?.dateadj}
        readOnly
      />
      <div className="flex flex-row gap-4">
        <Input label="In: 1" type="time" value={data?.in1} readOnly />
        <Input label="Out: 1" type="time" value={data?.out1} readOnly />
      </div>
      <div className="flex flex-row gap-4">
        <Input label="In: 2" type="time" value={data?.in2} readOnly />
        <Input label="Out: 2" type="time" value={data?.out2} readOnly />
      </div>
      <Input
        label="Reason"
        id="reason"
        value={data?.reason}
        type="text"
        readOnly
      />
    </div>
  );
};
export default FormTimeAdj;
