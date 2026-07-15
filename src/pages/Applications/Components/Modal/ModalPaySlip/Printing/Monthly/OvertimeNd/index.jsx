import React from "react";
import Row from "./Row";
import { ParseNumber } from "@utils/ParseNumber";

const OvertimeNd = ({ otNd }) => {
  let gtotal = 0;

  otNd?.forEach((x) => {
    gtotal += +x?.amount_8;
  });

  return (
    <div className="w-[50%]">
      <div>
        <h3 className="table-header">OT/ND/Adjustments Details</h3>
        <table className="w-full text-center text-xs">
          <thead>
            <tr className="border-b border-black uppercase text-[10px]">
              <th className="">Particulars</th>
              <th className="">Other Details</th>
              <th className="text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {otNd?.map((x, index) => (
              <Row {...x} key={index} />
            ))}
            <tr className="font-bold">
              <td></td>
              <td className="text-right border-black">TOTAL:</td>
              <td className="text-right border-b-2 border-black">
                {ParseNumber(gtotal)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OvertimeNd;
