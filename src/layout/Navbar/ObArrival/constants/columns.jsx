import moment from "moment/moment";
import PreviewIcon from "@mui/icons-material/Preview";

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

export const useColumn = (handleModal) => {
  return [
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
      name: "Origin",
      required: true,
      label: "Origin",
      field: "Origin",
      cell: (row) => <td>{row.Origin}</td>,
      selector: (row) => row.Origin,
      width: "320px",
    },
    {
      name: "Destination",
      required: true,
      label: "Destination",
      field: "Destination",
      cell: (row) => <td>{row.Destination}</td>,
      selector: (row) => row.Destination,
      width: "320px",
    },
    {
      name: "Departure",
      required: true,
      label: "Departure",
      field: "DepDate",
      format: (val) => `${moment(val.DepDate).format("MMM DD, YYYY HH:mm:ss")}`,
      selector: (row) => moment(row.DepDate).format("MMM DD, YYYY HH:mm:ss"),
      width: "170px",
    },
    {
      name: "Purpose",
      required: true,
      label: "Purpose",
      field: "Purpose",
      cell: (row) => <td>{row.Purpose}</td>,
      selector: (row) => row.Purpose,
      width: "350px",
    },
    {
      name: "View",
      label: "View",
      width: "70px",
      cell: (row) => (
        <button
          className="bg-transparent"
          onClick={async () => await handleModal(row)}
        >
          <PreviewIcon />
        </button>
      ),
    },
  ];
};
