import React from "react";

const Row = (data) => {
  return (
    <tr className="h-[20px]">
      <td className="py-1 w-[120px]">{data?.date}</td>
      <td className="py-1 px-1 text-right w-[120px]">
        {data?.in1}
        {data?.in1Loc}
      </td>
      <td className="py-1 px-1 text-right w-[120px]">
        {data?.out1}
        {data?.out1Loc}
      </td>
      <td className="py-1 px-1 text-right w-[120px]">
        {data?.in2}
        {data?.in2Loc}
      </td>
      <td className="py-1 px-1 text-right w-[120px]">
        {data?.out2}
        {data?.out2Loc}
      </td>
      <td className="py-1 text-center w-[120px]">{data?.particular}</td>
    </tr>
  );
};

export default Row;
