import Input from "@components/ui/Input";
import { status } from "@pages/HelpDesk/constants/status";
import { useRef } from "react";

const Filter = ({ setType, start, end, setStart, setEnd }) => {
  const filterRef = useRef();
  const startRef = useRef();
  const endRef = useRef();
  const handleOptionChange = () => {
    setType(filterRef?.current?.value);
  };

  const handleChangeStart = () => {
    setStart(startRef?.current?.value);
  };
  const handleChangeEnd = () => {
    setEnd(endRef?.current?.value);
  };

  return (
    <div className="flex justify-between gap-2 p-2 w-full ">
      <div className="flex py-2 px-2 rounded-xl" data-tut="filter">
        <Input
          ref={filterRef}
          choices={status}
          select="true"
          onChange={handleOptionChange}
        />
      </div>
      <div className="flex py-2 px-2 rounded-xl gap-1">
        <input
          className="form-input"
          ref={startRef}
          type="date"
          value={start}
          onChange={handleChangeStart}
        />
        <input
          className="form-input"
          ref={endRef}
          type="date"
          value={end}
          onChange={handleChangeEnd}
        />
      </div>
    </div>
  );
};

export default Filter;
