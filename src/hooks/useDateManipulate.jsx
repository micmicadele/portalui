import moment from "moment/moment";
const useDateManipulation = () => {
  const handleDateComparison = (datefrom, dateto) => {
    if (dateto == "") {
      dateToRef = datefrom;
    } else if (moment(datefrom).isAfter(moment(dateto))) {
      dateToRef = datefrom;
    }

    const from = moment(datefrom).startOf("days");
    const to = moment(dateto).startOf("days");
    const diff = moment(to).startOf("days").diff(from, "days") + 1;
    return { datefrom, dateto, diff };
  };
  return [handleDateComparison];
};

export default useDateManipulation();
