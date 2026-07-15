import { ParseNumber } from "@utils/ParseNumber";
import React from "react";

const Deductibles = ({ salary, deducloan }) => {
  const { wtax, sssprem, sssmpf, pagprem, phealth, cfund, deduc, subtotalcon } =
    salary;
  const { SSS, ktf, pagibig, advances, deducloans } = deducloan;

  const sss = parseFloat(sssprem) + parseFloat(sssmpf);

  return (
    <div className="w-[50%]">
      <div>
        <h3 className="table-header">Deductions </h3>
        <div className="td-flex">
          <div className="font-bold">Contibutions:</div>
        </div>
        <div className="td-flex">
          <div className="td-indent">Withholding Tax</div>
          <div>{ParseNumber(wtax)}</div>
        </div>
        <div className="td-flex">
          <div className="td-indent">SSS</div>
          <div>{ParseNumber(sss)}</div>
        </div>
        <div className="td-flex">
          <div className="td-indent">Philhealth</div>
          <div>{ParseNumber(phealth)}</div>
        </div>
        <div className="td-flex">
          <div className="td-indent">Pag-ibig</div>
          <div>{ParseNumber(pagprem)}</div>
        </div>
        {/* KTF How */}
        <div className="td-flex">
          <div className="td-indent">KTF</div>
          <div>0.00</div>
          {/* Data */}
        </div>
        <div className="td-flex">
          <div className="td-indent">Calamity</div>
          <div>{ParseNumber(cfund)}</div>
        </div>
        <div className="td-flex">
          <div className="font-bold">Sub Total:</div>
          <div>{ParseNumber(subtotalcon)}</div>
        </div>
        <div className="td-flex">
          <div className="font-bold">Loans:</div>
        </div>
        <div className="td-flex">
          <div className="td-indent">SSS</div>
          <div>{ParseNumber(SSS)}</div>
        </div>
        <div className="td-flex">
          <div className="td-indent">Pag-ibig</div>
          <div>{ParseNumber(pagibig)}</div>
        </div>
        <div className="td-flex">
          <div className="td-indent">KTF</div>
          <div>{ParseNumber(ktf)}</div>
        </div>
        <div className="td-flex">
          <div className="td-indent">Advances</div>
          <div>{ParseNumber(advances)}</div>
        </div>
        <div className="td-flex">
          <div className="font-bold">Sub Total:</div>
          <div>{ParseNumber(deducloans)}</div>
        </div>
        <div className="td-flex">
          <div className="font-bold">Total Deductions:</div>
          <div>{ParseNumber(deduc)}</div>
        </div>
      </div>
    </div>
  );
};

export default Deductibles;
