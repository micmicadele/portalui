import React, { useEffect, useState } from "react";
import TimeLogs from "./TimeLogs";
import Celebrants from "./Celebrants";
import Credits from "./Credits";
import ServerTime from "./ServerTime";

const Widget = () => {
  const [ClockTime, setClockValue] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setClockValue(new Date());
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);
  return (
    <>
      <div className="hidden lg:block flex-1 max-w-[350px] mb-8 text-[15px]">
        <div className="hidden lg:block">
          <ServerTime time={ClockTime} />
          <TimeLogs time={ClockTime} />
          {/* <Credits /> */}
          <Celebrants />
        </div>
      </div>
    </>
  );
};

export default Widget;
