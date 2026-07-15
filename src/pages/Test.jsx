import React from "react";
import eg_logo from "../assets/logo/eg_logo.png";

const Test = React.forwardRef((props, ref) => {
  const { data } = props;
  return (
    <div ref={ref} className="px-[40px] text-sm mt-10">
      {/* HEADER START */}
      <div className="flex">
        <div className="w-[10%] bg-gray-400"></div>
        <div className="w-[90%] bg-gray-200 indent-4 py-1">
          <h1 className="font-bold text-md">
            DAILY TIME RECORD - Per Employee
          </h1>
        </div>
      </div>

      <div className="flex justify-between px-4">
        <div className="w-[200px] -mt-[55px]">
          <img src={eg_logo} alt="" className="object-cover" />
        </div>
        <div className="p-10 -mt-[4px]">
          <p>Eternal Gardens - Head Office</p>
        </div>
      </div>

      <div className="flex justify-between px-4 -mt-10">
        <div>
          <div className="flex">
            <p className="w-[50px]">ID</p>:
            <p className="font-bold indent-3">1298</p>
          </div>
          <div className="flex">
            <p className="w-[50px]">Name</p>:
            <p className="font-bold indent-3 uppercase">
              Roque, Jess Angel Cabrera
            </p>
          </div>
        </div>
        <div>
          <div className="flex">
            <p className="w-[50px]">From</p>:
            <p className="font-bold indent-3">2023/01/01</p>
          </div>
          <div className="flex">
            <p className="w-[50px]">To</p>:
            <p className="font-bold indent-3 uppercase">2023/31/01</p>
          </div>
        </div>
      </div>

      {/* HEADER END */}

      <table className="w-full mt-5">
        <thead>
          <tr className="uppercase text-center border border-gray-300 bg-gray-200">
            <th className="border-r border-gray-300">Day</th>
            <th className="border-r border-gray-300 w-[120px]">In</th>
            <th className="border-r border-gray-300 w-[120px]">Out</th>
            <th className="border-r border-gray-300 w-[120px]">In</th>
            <th className="border-r border-gray-300 w-[120px]">Out</th>
            <th>Particulars</th>
          </tr>
        </thead>
        <tbody>
          {data?.data?.map((x, index) => (
            <tr key={index}>
              <td className="py-3">01 - Sun</td>
              <td className="py-3 text-right">{x?.in1}</td>
              <td className="py-3 text-right">{x?.out1}</td>
              <td className="py-3 text-right">01/03 - 6:04 PM [HeadOffice]</td>
              <td className="py-3 text-right">01/03 - 6:04 PM [HeadOffice]</td>
              <td className="py-3 text-center">WFH</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

export default Test;
