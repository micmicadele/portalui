import moment from "moment";
export const timeSince = (date) => {
  const dateNow = moment();
  const newDate = moment(date);
  const perminute = dateNow.diff(newDate, "minutes");
  if (perminute == 0) {
    return "just now";
  } else if (perminute <= 60) {
    return perminute + " minutes ago";
  } else {
    return moment(date).startOf("hour").fromNow();
  }
};
