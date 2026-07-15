import { ParseNumber } from "@utils/ParseNumber";
import React from "react";

const RowAdvance = ({ description, advAmount, balanceAmount }) => {
  return (
    <tr className="border-b border-black">
      <td>{description}</td>
      <td className="text-right">{advAmount}</td>
      <td className="text-right">{balanceAmount}</td>
    </tr>
  );
};

export default RowAdvance;
