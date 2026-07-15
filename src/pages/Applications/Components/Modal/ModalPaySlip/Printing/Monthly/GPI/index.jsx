import { ParseNumber } from "@utils/ParseNumber";
import React from "react";

const GPI = ({ wtax, sssprem, pagprem, phealth, cfund, sssmpf }) => {
  return (
    <div className="w-[50%]">
      <h3 className="table-header">Government Premiums & Insurances </h3>
      <div className="td-flex">
        <div>Withholding Tax</div>
        <div>{ParseNumber(wtax)}</div>
      </div>
      <div className="td-flex">
        <div>SSS Contribution</div>
        <div>{ParseNumber(sssprem)}</div>
      </div>
      <div className="td-flex">
        <div>Pag-ibig Contribution</div>
        <div>{ParseNumber(pagprem)}</div>
      </div>
      <div className="td-flex">
        <div>PhilHealth Contribution</div>
        <div>{ParseNumber(phealth)}</div>
      </div>
      <div className="td-flex">
        <div>Calamity Fund</div>
        <div>{ParseNumber(cfund)}</div>
      </div>
      <div className="td-flex">
        <div>SSS MPF</div>
        <div>{ParseNumber(sssmpf)}</div>
      </div>
    </div>
  );
};

export default GPI;
