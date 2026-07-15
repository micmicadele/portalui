import React from "react";
const Row = ({ RefDate, reference, balAmt, Principal, Interest, endBal }) => {
  return (
    <tr className="bg-white">
      <td width="108" className="text-center px-2 py-1">
        {RefDate}
      </td>
      <td width="230" className="px-2 py-1">
        {reference}
      </td>
      <td width="100" className="text-right px-2 py-1">
        {balAmt}
      </td>
      <td width="100" className="text-right px-2 py-1">
        {Principal}
      </td>
      <td width="100" className="text-right px-2 py-1">
        {Interest}
      </td>
      <td width="100" className="text-right px-2 py-1">
        {endBal}
      </td>
    </tr>
  );
};

export default Row;
