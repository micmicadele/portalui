import React from "react";

const Header = (props) => {
  const {
    wname,
    division,
    positn,
    department,
    pmonth,
    pyear,
    gptd,
    wttd,
    sl,
    vl,
  } = props.data;

  return (
    <div className="flex gap-1">
      <div className="w-[70%]">
        <div className="flex flex-col">
          <div className=" text-sky-600">
            <h1 className="text-xl">ETERNAL GARDENS MEMORIAL PARK CORP.</h1>
            <p className="text-xs max-w-[80%]">
              4th Flr. 2113 Dominga Building III, Chino Roces Avenue cor. Dela
              Rosa St. Pio Del Pilar, Makati City
            </p>
          </div>

          <div className="uppercase mt-2">
            <p className="bg-sky-700 text-white font-bold max-w-[80%]">
              &nbsp; Employee Information
            </p>
            <p className="font-bold">{wname}</p>
            <p>{positn}</p>
            <p>Department: {department}</p>
            <p>Location: {division}</p>
          </div>
        </div>
      </div>

      <div className="w-[30%] uppercase mt-2">
        <h1 className="text-right text-4xl text-sky-600">Payslip</h1>
        <div className="flex flex-col gap-2 text-center">
          <div className="flex gap-2">
            <div className="flex-1">
              <div className="bg-sky-700 text-white text-bold">Pay month</div>
              <div className="bg-yellow-50">{pmonth}</div>
            </div>
            <div className="flex-1">
              <div className="bg-sky-700 text-white text-bold">Pay year</div>
              <div className="bg-yellow-50">{pyear}</div>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="flex-1">
              <div className="bg-sky-700 text-white text-bold">GPTD</div>
              <div className="bg-yellow-50">0.00</div>
            </div>
            <div className="flex-1">
              <div className="bg-sky-700 text-white text-bold">WTTD</div>
              <div className="bg-yellow-50">0.00</div>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="flex-1">
              <div className="bg-sky-700 text-white text-bold">VL Balance</div>
              <div className="bg-yellow-50">0.0</div>
            </div>
            <div className="flex-1">
              <div className="bg-sky-700 text-white text-bold">SL Balance</div>
              <div className="bg-yellow-50">0.0</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
