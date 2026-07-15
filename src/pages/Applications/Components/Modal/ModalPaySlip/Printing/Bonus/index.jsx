import React from "react";
import CreditedEarnings from "./CreditedEarning";
import Header from "./Header";

const Bonus = React.forwardRef((props, ref) => {
  const { data } = props;
  const { salary } = data;

  return (
    <>
      <div ref={ref} className="px-[40px] text-sm mt-10">
        <Header data={data?.salary} />

        <div className="flex gap-2 mt-2">
          <CreditedEarnings salary={data?.salary} />
        </div>
      </div>
    </>
  );
});

export default Bonus;
