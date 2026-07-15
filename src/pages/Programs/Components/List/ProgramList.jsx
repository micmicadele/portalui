import React from "react";
import Program from "./Program";

const ProgramList = ({ programs, desc }) => {
  return (
    <>
      <div className="rounded-xl bg-sky-600 font-semibold text-white px-3 leading-7 text-center">
        <p>{desc}</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 p-2">
        {programs.map((x) => (
          <div
            className="px-4 h-auto max-w-full bg-white border border-gray-200 rounded-lg shadow"
            key={x.id}
          >
            <Program {...x} />
          </div>
        ))}
      </div>
    </>
  );
};

export default ProgramList;
