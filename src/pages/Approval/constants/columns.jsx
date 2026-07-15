import moment from "moment/moment";
import {
  TimeFormatter,
  DateFormatter,
  DateFormatterSpecific,
} from "@utils/DateFormatter";

const ExpandableText = ({ text }) => {
  if (!text) {
    return "-";
  }

  return (
    <div className="py-1">
      <div className="text-base leading-6 whitespace-pre-wrap break-words">
        {text}
      </div>
    </div>
  );
};

export const getColumn = (type) => {
  const initial = [
    {
      name: "Date Filed",
      required: true,
      label: "Date Filed",
      field: "DateFiled",
      format: (val) => `${moment(val.DateFiled).format("Y-MM-DD")}`,
      selector: (row) => moment(row.DateFiled).format("Y-MM-DD"),
      width: "105px",
      sortable: true,
    },
    {
      name: "Employee",
      required: true,
      label: "Employee",
      field: "cName",
      cell: (row) => <td>{row.cName}</td>,
      selector: (row) => row.cName,
      sortable: true,
    },
    {
      name: "Position",
      required: true,
      label: "Position",
      field: "positn",
      cell: (row) => <td>{row.positn}</td>,
      selector: (row) => row.positn,
      sortable: true,
    },
    {
      name: "Branch",
      required: true,
      label: "Branch",
      field: "division",
      cell: (row) => <td>{row.division}</td>,
      selector: (row) => row.division,
      sortable: true,
    },
  ];
  const crd = [
    {
      name: "DateFrom",
      required: true,
      label: "Date From",
      format: (val) => `${DateFormatterSpecific(val.Date1)}`,
      selector: (row) => row.Date1,
    },
    {
      name: "DateTo",
      required: true,
      label: "Date To",
      format: (val) => `${DateFormatterSpecific(val.Date2)}`,
      selector: (row) => row.Date2,
    },
    {
      name: "No of Days",
      required: true,
      label: "Days",
      width: "95px",
      format: (val) => `${val.numdays ?? "1.00"}`,
      selector: (row) => row.numdays,
    },
    {
      name: "Reason",
      required: true,
      label: "Reason",
      cell: (row) => <ExpandableText text={row.Reason} />,
      selector: (row) => row.Reason,
      wrap: true,
    },
  ];
  const late = [
    {
      name: "Date",
      required: true,
      label: "Date",
      format: (val) => `${DateFormatterSpecific(val.trdate)}`,
      selector: (row) => row.trdate,
    },
    {
      name: "Reason",
      required: true,
      label: "Reason",
      cell: (row) => <ExpandableText text={row.reason} />,
      selector: (row) => row.reason,
      wrap: true,
    },
  ];
  const lv = [
    {
      name: "Leave Type",
      required: true,
      label: "Type",
      format: (val) => `${val.LeaveType}`,
      width: "95px",
      selector: (row) => row.LeaveType,
    },
    {
      name: "No of Days",
      required: true,
      label: "Days",
      width: "95px",
      format: (val) => `${val.NoOfDays}`,
      selector: (row) => row.NoOfDays,
    },
    {
      name: "Start Date",
      required: true,
      label: "Start Date",
      format: (val) => `${DateFormatterSpecific(val.StartDate)}`,
      selector: (row) => row.StartDate,
    },
    {
      name: "End Date",
      required: true,
      label: "End Date",
      format: (val) => `${DateFormatterSpecific(val.EndDate)}`,
      selector: (row) => row.EndDate,
    },
    {
      name: "Reason",
      required: true,
      label: "Reason",
      cell: (row) => <ExpandableText text={row.Reason} />,
      selector: (row) => row.Reason,
      wrap: true,
    },
  ];
  const obt = [
    {
      name: "Departure Date",
      required: true,
      label: "Departure Date",
      width: "160px",
      format: (val) => `${DateFormatterSpecific(val.DepDate, "short")}`,
      selector: (row) => row.DepDate,
      sortable: true,
    },
    {
      name: "No of Days",
      required: true,
      label: "Days",
      width: "95px",
      format: (val) => `${val.EstNoDays}`,
      selector: (row) => row.EstNoDays,
    },
    {
      name: "Departure Time",
      required: true,
      label: "Departure Time",
      width: "125px",
      format: (val) => `${TimeFormatter(val.DepDate)}`,
      selector: (row) => row.DepDate,
    },
    {
      name: "Destination",
      required: true,
      label: "Destination",
      cell: (row) => <td>{row.Destination}</td>,
      selector: (row) => row.Destination,
    },
    {
      name: "Purpose",
      required: true,
      label: "Purpose",
      cell: (row) => <ExpandableText text={row.Purpose} />,
      selector: (row) => row.Purpose,
      wrap: true,
    },
  ];
  const obl = [
    {
      name: "OB Date",
      required: true,
      label: "OB Date",
      format: (val) => `${DateFormatterSpecific(val.OBDate)}`,
      selector: (row) => row.OBDate,
      sortable: true,
    },
    {
      name: "Purpose",
      required: true,
      label: "Purpose",
      cell: (row) => <ExpandableText text={row.Purpose} />,
      selector: (row) => row.Purpose,
      wrap: true,
    },
  ];
  const ot = [
    {
      name: "OT Date",
      required: true,
      label: "OT Date",
      format: (val) => `${DateFormatterSpecific(val.OtDate)}`,
      selector: (row) => row.OtDate,
      width: "160px",
      sortable: true,
    },
    {
      name: "Start Time",
      required: true,
      label: "Start Time",
      format: (val) => `${TimeFormatter(val.StartTime)}`,
      width: "90px",
      selector: (row) => row.StartTime,
    },
    {
      name: "End Time",
      required: true,
      label: "End Time",
      format: (val) => `${TimeFormatter(val.EndTime)}`,
      width: "90px",
      selector: (row) => row.EndTime,
    },
    {
      name: "Purpose",
      required: true,
      label: "Purpose",
      cell: (row) => <ExpandableText text={row.Purpose} />,
      selector: (row) => row.Purpose,
      wrap: true,
    },
  ];
  const time = [
    {
      name: "Request",
      required: true,
      label: "Request",
      format: (val) => `${moment(val.trdate).format("YYYY-MM-DD")}`,
      selector: (row) => row.trdate,
      sortable: true,
    },
    {
      name: "AM IN",
      required: true,
      label: "AM IN",
      format: (val) => `${TimeFormatter(val.in1)}`,
      selector: (row) => row.in1,
      sortable: true,
    },
    {
      name: "AM OUT",
      required: true,
      label: "AM OUT",
      format: (val) => `${TimeFormatter(val.out1)}`,
      selector: (row) => row.out1,
      sortable: true,
    },
    {
      name: "PM IN",
      required: true,
      label: "PM IN",
      format: (val) => `${TimeFormatter(val.in2)}`,
      selector: (row) => row.in2,
      sortable: true,
    },
    {
      name: "PM OUT",
      required: true,
      label: "PM OUT",
      format: (val) => `${TimeFormatter(val.out2)}`,
      selector: (row) => row.out2,
      sortable: true,
    },
    {
      name: "Reason",
      required: true,
      label: "Reason",
      cell: (row) => <ExpandableText text={row.reason} />,
      selector: (row) => row.reason,
      sortable: true,
      width: "350px",
    },
  ];
  const ut = [
    {
      name: "UT Date",
      required: true,
      label: "UT Date",
      format: (val) => `${DateFormatterSpecific(val.UtDate, "short")}`,
      selector: (row) => row.UtDate,
      width: "160px",
      sortable: true,
    },
    {
      name: "UT Time",
      required: true,
      label: "UT Time",
      format: (val) => `${TimeFormatter(val.UtTime)}`,
      selector: (row) => row.UtTime,
      width: "95px",
    },
    {
      name: "Reason",
      required: true,
      label: "Reason",
      cell: (row) => <ExpandableText text={row.Reason} />,
      selector: (row) => row.Reason,
      wrap: true,
    },
  ];
  const wfh = [
    {
      name: "WFH Date",
      required: true,
      label: "WFH Date",
      format: (val) => `${DateFormatterSpecific(val.wfhDate)}`,
      selector: (row) => row.wfhDate,
      width: "150px",
      sortable: true,
    },
    {
      name: "Project Name",
      required: true,
      label: "Project Name",
      format: (val) => `${val.Projname}`,
      selector: (row) => row.Projname,
    },
    {
      name: "Reason",
      required: true,
      label: "Reason",
      cell: (row) => <ExpandableText text={row.Reason} />,
      selector: (row) => row.Reason,
      wrap: true,
    },
  ];
  if (type === "crd") return initial.concat(crd);
  if (type === "late") return initial.concat(late);
  if (type === "lv") return initial.concat(lv);
  if (type === "obl") return initial.concat(obl);
  if (type === "obt") return initial.concat(obt);
  if (type === "ot") return initial.concat(ot);
  if (type === "time") return initial.concat(time);
  if (type === "ut") return initial.concat(ut);
  if (type === "wfh") return initial.concat(wfh);
  return initial;
};
