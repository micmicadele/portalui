import Clock from "react-clock";
import "react-clock/dist/Clock.css";

const ServerTime = ({ time }) => {
  return (
    <div className="w-full px-3 pb-3 py-1" data-tut="server-time">
      <div className="px-3 w-full bg-gray-50 dark:bg-dark-light rounded-3xl mt-2">
        <div className="flex flex-col gap-2 py-2 justify-center items-center">
          <div className="bg-white rounded-full">
            <Clock value={time} />
          </div>
          <div className="rounded-xl bg-sky-600 font-semibold text-white px-3 leading-7">
            <p>Current Time: {time.toLocaleTimeString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServerTime;
