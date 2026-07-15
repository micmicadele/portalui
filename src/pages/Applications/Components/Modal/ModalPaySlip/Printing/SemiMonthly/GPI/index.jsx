import { ParseNumber } from "@utils/ParseNumber";
import React from "react";

const GPI = ({ tax, ssscont, hdmfcont, medcont, cfund, ktfequity, sssmpf }) => {
  return (
    <div className="w-[50%]">
      <h3 className="table-header">Government Premiums & Insurances </h3>
      <div className="td-flex">
        <div>Withholding Tax</div>
        <div>{ParseNumber(tax)}</div>
      </div>
      <div className="td-flex">
        <div>SSS Contribution</div>
        <div>{ParseNumber(ssscont)}</div>
      </div>
      <div className="td-flex">
        <div>Pag-ibig Contribution</div>
        <div>{ParseNumber(hdmfcont)}</div>
      </div>
      <div className="td-flex">
        <div>PhilHealth Contribution</div>
        <div>{ParseNumber(medcont)}</div>
      </div>
      <div className="td-flex">
        <div>KTF Equity</div>
        <div>{ParseNumber(ktfequity)}</div>
      </div>
      <div className="td-flex">
        <div>Calamity Fund</div>
        <div>{ParseNumber(cfund)}</div>
      </div>
      {/* <div className="td-flex">
        <div>SSS MPF</div>
        <div>{ParseNumber(sssmpf)}</div>
      </div> */}
    </div>
  );
};

export default GPI;
