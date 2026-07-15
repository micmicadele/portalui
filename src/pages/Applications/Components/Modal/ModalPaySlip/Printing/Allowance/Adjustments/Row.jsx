import { ParseNumber } from "@utils/ParseNumber";
import React from "react";

const Row = ({ description, remarks, amount }) => {
  return (
    <tr className="border-b border-black">
      <td>{description}</td>
      <td>{remarks}</td>
      <td className="text-right">{ParseNumber(amount)}</td>
    </tr>
  );
};

export default Row;
