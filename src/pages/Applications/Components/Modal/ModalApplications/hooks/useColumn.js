export const getStatusRemarks = (done, remarks) => {
  const status = {
    0: "Waiting for approval",
    1: remarks,
    2: remarks,
    3: "Cancelled",
    4: "Deleted",
  };

  return status[done];
};

export const getStatusClass = (done) => {
  const status_color = {
    0: "px-3 py-1 m-1 font-semibold bg-orange-600 text-white rounded-md",
    1: "px-3 py-1 m-1 font-semibold bg-green-600 text-white rounded-md",
    2: "px-3 py-1 m-1 font-semibold bg-red-600 text-white rounded-md",
    3: "px-3 py-1 m-1 font-semibold bg-red-600 text-white rounded-md",
    4: "px-3 py-1 m-1 font-semibold bg-red-600 text-white rounded-md",
  };

  return status_color[done];
};

export const convertDays = (day) => {
  return day == "n/a" ? "0" : day;
};
