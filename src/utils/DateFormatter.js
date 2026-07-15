import moment from "moment/moment";

export const DateFormatter = (date, type = "long") => {
  const newDate = new Date(date);
  return newDate.toLocaleDateString("en-US", {
    month: type,
    day: "2-digit",
    year: "numeric",
  });
};

export const DateFormatterSpecific = (date) => {
  const newDate = new Date(date);
  return moment(newDate).format("MMM DD, YYYY (ddd)");
};

export const DefaultDateToday = (type = "") => {
  const today = new Date();
  const numberOfDaysToAdd = type === "normal" ? 0 : 3;
  const date = today.setDate(today.getDate() + numberOfDaysToAdd);
  const defaultValue = new Date(date).toISOString().split("T")[0];
  return defaultValue;
};

export const DateToday = (type = "") => {
  const date = new Date();

  let day = date.getDate();
  let month = date.getMonth() + 1;
  let year = date.getFullYear();

  let hours = date.getHours();
  let minutes = date.getMinutes();
  let seconds = date.getSeconds();

  // This arrangement can be altered based on how we want the date's format to appear.
  if (type === "datetime") {
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  }

  return `${year}-${month}-${day}`;
};

export const DateTimeFormatter = (dateTime) => {
  const test = dateTime.split("T")[0];
  const qwe = dateTime.split("T")[1];
  return `${test} ${qwe}:00:00`;
};

export const DateTimeDisplay = (datetime) => {
  const date = new Date(datetime);
  const stringDate = DateFormatter(date, "short");
  const stringTime = TimeFormatter(date);
  return `${stringDate} ${stringTime}`;
};

export const TimeFormatter = (time) => {
  if (!time) return "-";
  const newTime = new Date(time);
  return newTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const MonthYearDisplay = (date) => {
  return moment(date).format("MMMM YYYY");
};

export const TrimDate = (datetime) => {
  return datetime.split("T")[0];
};

export const MonthDayDisplay = (date) => {
  const newDate = new Date(date);
  return newDate.toLocaleDateString("en-US", {
    month: "long",
  });
};

export const TimeDisplay = (timestamp) => {
  // Parse the timestamp string into a Date object
  const dateObj = new Date(timestamp);
  // Extract only the time part
  return dateObj.toTimeString().split(" ")[0];
};

export const TimeDifferential = (datetime) => {
  const today = moment.format("MM-DD-YYYY");
  const time = new Date(datetime);
  if (today == time) {
    return today - time.toTimeString().split(" ")[0];
  }
  return time.toTimeString().split(" ")[0];
};

export const ConvertDateTime = (date, type = "datetime") => {
  if (type == "datetime") return moment(date).format("YYYY-MM-DD HH:mm:ss");
  return moment(date).format("YYYY-MM-DD");
};
