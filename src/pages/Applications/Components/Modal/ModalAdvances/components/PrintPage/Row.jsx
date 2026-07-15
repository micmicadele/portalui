import React from "react";
import { ParseCurrency } from "@utils/ParseCurrency";
const Row = ({ AdvDate, references, BalAmt, Principal, Interest, EndBal }) => {
  return (
    <tr className="bg-white">
      <td width="108" className="text-center px-2 py-1">
        {AdvDate}
      </td>

      <td width="230" className="px-2 py-1">
        {references}
      </td>

      <td width="100" className="text-right px-2 py-1">
        {Number(BalAmt ?? 0).toFixed(2)}
      </td>

      <td width="100" className="text-right px-2 py-1">
        {Number(Principal ?? 0).toFixed(2)}
      </td>

      <td width="100" className="text-right px-2 py-1">
        {Number(Interest ?? 0).toFixed(2)}
      </td>

      <td width="100" className="text-right px-2 py-1">
        {EndBal != null ? Number(EndBal).toFixed(2) : ""}
      </td>
    </tr>
  );
};

export default Row;
