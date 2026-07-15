import { ParseNumber } from "@utils/ParseNumber";
import React from "react";

const RowLoan = ({ description, loanAmount, loanTotal }) => {
  return (
    <tr className="border-b border-black">
      <td>{description}</td>
      <td className="text-right">{loanAmount}</td>
      <td className="text-right">{loanTotal}</td>
    </tr>
  );
};

export default RowLoan;
