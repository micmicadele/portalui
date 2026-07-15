import { ParseNumber } from "@utils/ParseNumber";
import React from "react";

const Row = ({
  trDate,
  description,
  otMins,
  otAmountTotal,
  nightDiffPerDay,
  total,
}) => {
  return (
    <tr className="border-b border-black">
      <td>{trDate}</td>
      <td>{description}</td>
      <td className="text-right">{+otMins}</td>
      <td className="text-right">{otAmountTotal}</td>
      <td className="text-right">{nightDiffPerDay}</td>
      <td className="text-right">{total}</td>
    </tr>
  );
};

export default Row;
