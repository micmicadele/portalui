export const DateFormatSlash = (date) => {
  if (!date) return;
  return date.split("-").join("/");
};

export const ParseBranch = (branch) => {
  if (!branch) return;
  const str = branch.split("-")[1];
  return ` [${str.trim()}]`;
};

export const TimeLogsParse = (datetime) => {
  if (!datetime) return;

  const str = datetime.split(" ");

  const date = DateFormatSlash(str[0]).split("/");
  date.splice(0, 1);
  const dateToShow = date.join("/");

  const time = TimeFormatter(datetime);

  return `${dateToShow} - ${time}`;
};

export const TimeFormatter = (time) => {
  const newTime = new Date(time);
  return newTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const ParseParticular = (data) => {
  if (data?.pl) return "PL";
  else if (data?.sl) return "SL";
  else if (data?.el) return "EL";
  else if (data?.wfh) return "WFH";
  else if (data?.ml) return "ML";
  else if (data?.sus) return "Suspended";
  else if (data?.wsus) return "Work Suspended";
  else if (data?.bl) return "BL";
  else return "";
};

export const RenderDate = (x) => {
  const str = x.split(" ");
  const newDate = new Date(str[0]).getDay();
  const dayWord = DayParse(newDate);

  const date = DateFormatSlash(str[0]).split("/");
  date.splice(0, 2);

  return `${date} - ${dayWord}`;
};

export const DayParse = (num) => {
  switch (+num) {
    case 1:
      return "Mon";
    case 2:
      return "Tue";
    case 3:
      return "Wed";
    case 4:
      return "Thu";
    case 5:
      return "Fri";
    case 6:
      return "Sat";
    case 0:
      return "Sun";
  }
};
