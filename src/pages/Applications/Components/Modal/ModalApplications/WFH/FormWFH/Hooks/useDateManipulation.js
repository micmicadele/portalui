import moment from "moment/moment";
import { instance } from "@lib/axios";

export const useDateManipulation = (datefrom, dateto, effectivity) => {
  const userid = localStorage.getItem("empId");

  const getExcludedRestDay = async (from, to) => {
    let count = 0;
    let current = from.clone();
    const { data } = await instance.get(`/api/library/restdays/${userid}`);

    const restdays = data.length <= 0 ? [0, 6] : data;

    while (current.isBefore(to, "day")) {
      const day = current.day();
      if (restdays.some((restday) => restday == day)) {
        count++;
      }
      current.add(1, "day");
    }
    return count;
  };

  const getExcludedHolidays = async (from, to) => {
    const { data } = await instance.get(
      `/api/library/holiday/${moment(datefrom).format("YYYY")}/${userid}`,
    );

    if (data.length <= 0) return 0;
    const holidays = data.map((info) => {
      return moment(info.CalDate).format("YYYY-MM-DD");
    });

    return holidays.filter((date) =>
      moment(date).isBetween(from, to, "day", "[)"),
    ).length;
  };

  const computeMaxDays = async () => {
    const from = moment(datefrom);
    const to = moment(dateto);
    const difference =
      to.startOf("days").diff(from.startOf("days"), "days") + 1;

    const restday = await getExcludedRestDay(from, to);
    const holidays = await getExcludedHolidays(from, to);

    return difference - restday - holidays;
  };

  if (dateto == "") {
    dateto = datefrom;
  } else if (moment(datefrom).isAfter(moment(dateto))) {
    dateto = datefrom;
  }

  if (effectivity == "") {
    effectivity = moment(datefrom).format("YYYY-MM-DD");
  } else if (moment(datefrom).isAfter(moment(effectivity))) {
    effectivity = moment(datefrom).format("YYYY-MM-DD");
  }

  return { datefrom, dateto, effectivity, computeMaxDays };
};
