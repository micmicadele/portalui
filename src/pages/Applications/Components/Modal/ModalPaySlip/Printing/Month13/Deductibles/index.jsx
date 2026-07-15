import React from "react";

const Deductibles = ({ salary }) => {
  const { absent, sus, ktf } = salary;

  return (
    <div className="w-[50%] ">
      <div className="-mt-10">
        <h3 className="table-header">Deductibles </h3>
        <div className="td-flex ">
          <div>Absences/Suspension</div>
          <div>0.00</div>
        </div>
        <div className="td-flex">
          <div>KTF</div>
          <div>0.00</div>
        </div>
      </div>
    </div>
  );
};

export default Deductibles;
