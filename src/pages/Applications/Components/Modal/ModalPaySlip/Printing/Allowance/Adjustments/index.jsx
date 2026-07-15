import { ParseNumber } from "@utils/ParseNumber";
import React from "react";
import Row from "./Row";

const Adjustments = ({ adjustments }) => {
  let total = 0;
  adjustments?.forEach((x) => (total += x?.amount));

  return (
    <div className="w-[50%]">
      <h3 className="table-header">Details On Adjustments </h3>
      <table className="w-full text-center">
        <thead>
          <tr className="border-b border-black uppercase text-[10px] ">
            <th className="">Particulars</th>
            <th className="">Other Details</th>
            <th className="">Amount</th>
          </tr>
        </thead>
        {/* <tbody>
          {adjustments?.map((x, index) => (
            <Row {...x} key={index} />
          ))}
          <tr className="font-bold">
            <td></td>
            <td className="text-center border-b border-black">TOTAL:</td>
            <td className="text-right border-b border-black">
              {ParseNumber(total)}
            </td>
          </tr>
        </tbody> */}
      </table>
    </div>
  );
};

export default Adjustments;
