import { ParseNumber } from "@utils/ParseNumber";
import React from "react";

const Row = ({ ov_desc, total_minutes, amount_8 }) => {
  return (
    <tr className="border-b border-black text-xs">
      <td>{ov_desc}</td>
      <td className="text-center">{parseInt(total_minutes)} / minutes</td>
      <td className="text-right">{ParseNumber(amount_8)}</td>
    </tr>
  );
};

export default Row;
