import { ParseNumber } from "@utils/ParseNumber";
import React from "react";

const CreditedEarnings = ({ salary, leaves }) => {
  const {
    bpay,
    drate,
    ecola,
    allowt,
    ot,
    nd,
    holprem,
    adjtax,
    absent,
    sus,
    gross,
    tbpay,
  } = salary;
  const { sl, vl, late, ut } = leaves;

  return (
    <div className="w-[50%]">
      <h3 className="table-header">Earnings </h3>
      <div className="td-flex">
        <div className="font-bold">Basic Pay</div>
        <div>{ParseNumber(bpay)}</div>
      </div>
      <div className="td-flex">
        <div>Less</div>
      </div>
      <div className="td-flex">
        <div className="td-indent">Late</div>
        <div>{late}</div>
      </div>
      <div className="td-flex">
        <div className="td-indent">Undertime</div>
        <div>{ut}</div>
      </div>
      <div className="td-flex">
        <div className="td-indent">Absences</div>
        <div>{absent}</div>
      </div>
      <div className="td-flex">
        <div className="font-bold">Total Basic Pay</div>
        <div>{tbpay}</div>
      </div>
      <div className="td-flex">
        <div>Add:</div>
      </div>
      <div className="td-flex">
        <div className="td-indent">VL</div>
        <div>{vl}</div>
      </div>
      <div className="td-flex">
        <div className="td-indent">SL</div>
        <div>{sl}</div>
      </div>
      <div className="td-flex">
        <div className="td-indent">Allowance</div>
        <div>{ParseNumber(allowt)}</div>
      </div>
      <div className="td-flex">
        <div className="td-indent">ECOLA</div>
        <div>{ParseNumber(ecola)}</div>
      </div>
      <div className="td-flex">
        <div className="td-indent">ND</div>
        <div>{ParseNumber(nd)}</div>
      </div>
      <div className="td-flex">
        <div className="td-indent">OT</div>
        <div>{ParseNumber(ot)}</div>
      </div>
      <div className="td-flex">
        <div className="td-indent">Adjustment</div>
        <div>{ParseNumber(adjtax)}</div>
      </div>
      <div className="td-flex">
        <div className="font-bold">Gross Earnings</div>
        <div>{ParseNumber(gross)}</div>
      </div>
    </div>
  );
};

export default CreditedEarnings;
