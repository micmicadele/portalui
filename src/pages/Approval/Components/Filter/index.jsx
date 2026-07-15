import Input from "@components/ui/Input";
import { type } from "@pages/Approval/constants/column.js";
import { useRef } from "react";

const Filter = ({ type: types, setType }) => {
  const filterRef = useRef();
  const handleOptionChange = () => {
    setType(filterRef?.current?.value);
  };
  return (
    <div className="flex justify-between gap-2 p-2 w-full ">
      <div className="flex py-2 px-2 rounded-xl" data-tut="filter">
        <Input
          ref={filterRef}
          choices={type}
          select="true"
          onChange={handleOptionChange}
          value={types}
        />
      </div>
    </div>
  );
};

export default Filter;
