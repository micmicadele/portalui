import React from "react";
import Row from "./Row";

const OvertimeNd = ({ otNd }) => {
  let totalOtPay = 0;
  let totalNd = 0;
  let netTotal = 0;

  otNd?.forEach((x) => {
    totalOtPay += +x?.otAmountTotal;
    totalNd += +x?.nightDiffPerDay;
    netTotal += +x?.total;
  });
  return (
    <div className="w-[60%]">
      <div>
        <h3 className="table-header">Details On Overtime/Night Differential</h3>
        <table className="w-full text-center">
          <thead>
            <tr className="border-b border-black uppercase text-[10px] ">
              <th className="">Date</th>
              <th className="">Particulars</th>
              <th className="">Minutes</th>
              <th className="text-left">OT Pay</th>
              <th className="text-left">ND Pay</th>
              <th className="text-left">Total</th>
            </tr>
          </thead>
          {/* <tbody>
            {otNd?.map((x, index) => (
              <Row {...x} key={index} />
            ))}
            <tr className="font-bold">
              <td> </td>
              <td></td>
              <td className="text-right border-b-2 border-black">TOTAL:</td>
              <td className="text-right border-b-2 border-black">
                {totalOtPay}
              </td>
              <td className="text-right border-b-2 border-black">{totalNd}</td>
              <td className="text-right border-b-2 border-black">{netTotal}</td>
            </tr>
          </tbody> */}
        </table>
      </div>
    </div>
  );
};

export default OvertimeNd;
