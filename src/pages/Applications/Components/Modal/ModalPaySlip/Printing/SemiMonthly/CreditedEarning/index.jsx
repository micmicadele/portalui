import { ParseNumber } from "@utils/ParseNumber";
import React from "react";

const CreditedEarnings = ({ salary, leaves }) => {
  const { drate, dw, hol, ecola, allow, ot, nd, holprem, adjust } = salary;
  const { sl, vl, pl, bl } = leaves;

  console.log(salary);
  return (
    <div className="w-[50%]">
      <h3 className="table-header">Credited Earnings </h3>
      <div className="td-flex">
        <div>Daily Rate</div>
        <div>{ParseNumber(drate)}</div>
      </div>
      <div className="td-flex">
        <div>Days Worked</div>
        <div>{ParseNumber(dw)}</div>
      </div>
      <div className="td-flex">
        <div>Holiday</div>
        <div>{ParseNumber(hol)}</div>
      </div>
      <div className="td-flex">
        <div>ECOLA</div>
        <div>{ParseNumber(ecola)}</div>
      </div>
      <div className="td-flex">
        <div>Other Allowances</div>
        <div>{ParseNumber(allow)}</div>
      </div>
      {/* Leave availnment start */}
      <div className="td-flex">
        <div>LEAVE AVAILNMENT (with Pay)</div>
      </div>
      <div className="td-flex">
        <div className="td-indent">Vacation Leave</div>
        <div>{vl}</div>
      </div>
      <div className="td-flex">
        <div className="td-indent">Sick Leave</div>
        <div>{sl}</div>
      </div>
      <div className="td-flex">
        <div className="td-indent">Paternity Leave</div>
        <div>{pl}</div>
      </div>
      <div className="td-flex">
        <div className="td-indent">Bereavement Leave</div>
        <div>{bl}</div>
      </div>
      {/* Leave availnment end*/}
      <div className="td-flex">
        <div>SL Conversion</div>
        <div>0.00</div>
      </div>
      <div className="td-flex">
        <div>VL Conversion</div>
        <div>0.00</div>
      </div>
      <div className="td-flex">
        <div>Overtime Pay</div>
        <div>{ParseNumber(ot)}</div>
      </div>
      <div className="td-flex">
        <div>Night Differntialy</div>
        <div>{ParseNumber(nd)}</div>
      </div>
      <div className="td-flex">
        <div>Holiday Premium</div>
        <div>{ParseNumber(holprem)}</div>
      </div>
      <div className="td-flex">
        <div>Adjustment</div>
        <div>{ParseNumber(adjust)}</div>
      </div>
    </div>
  );
};

export default CreditedEarnings;
