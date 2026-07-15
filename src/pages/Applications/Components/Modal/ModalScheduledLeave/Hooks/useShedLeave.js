import { useGetTimeIDQuery } from "../Services/leaveSlice";
import { useSelector } from "react-redux";

const useSchedLeave = () => {
  const currentYear = new Date().getFullYear();
  let currentDate = new Date().toJSON().slice(0, 10);
  const { user } = useSelector((state) => state.user);
  const { data: scheduledleave } = useGetTimeIDQuery(user?.EmpID);

  const subtractDate = (from, to) => {
    let leaveFrom = new Date(from);
    let leaveTo = new Date(to);

    let DifferenceByTime = leaveTo.getTime() - leaveFrom.getTime();
    let Result = DifferenceByTime / (1000 * 3600 * 24);

    return Result + 1;
  };

  const getRestDay = (data) => {
    const restdayArr = [];
    const daysOfWeek = [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ];
    let restDay = "";

    daysOfWeek.forEach((day) => {
      if (data[day] !== "work") {
        restdayArr.push(day);
      }
    });

    restDay = restdayArr.length > 0 ? ", " + restdayArr.join(", ") : "";

    return restDay;
  };

  // still has minor bugs for showing restday
  // const restday = getRestDay(scheduledleave);

  return { currentYear, currentDate, subtractDate, getRestDay };
};

export default useSchedLeave;
