import moment from "moment/moment";
import Button from "@mui/material/Button";
import ConcernRate from "@components/MyConcerns/components/ConcernRate";

export const column = (status, handleAction) => {
  const status_label = ["Pending", "Viewed", "On Progress", "For Checking"];

  const status_color = (status) => {
    const status_color = {
      0: "bg-orange-600",
      1: "bg-blue-600",
      2: "bg-indigo-600",
      3: "bg-purple-600",
    };

    return status_color[status];
  };

  const columns = [
    {
      name: "Ticket#",
      required: true,
      label: "Ticket#",
      field: "uid",
      width: "90px",
      selector: (row) => row.uid,
      sortable: true,
    },
    {
      name: "Date",
      required: true,
      label: "Date",
      field: "encoded_date",
      width: "100px",
      cell: (row) => (
        <td data-tag="allowRowEvents">
          {moment(row.encoded_date).format("M/D/YYYY")}
        </td>
      ),
      selector: (row) => row.encoded_date,
      sortable: true,
    },
    {
      name: "Particulars",
      required: true,
      label: "Particulars",
      field: "particulars",
      width: status == "progress" ? "250px" : "400px",
      cell: (row) => <td data-tag="allowRowEvents">{row.particulars}</td>,
      sortable: false,
    },
    {
      name: "Encoded By",
      required: true,
      label: "Encoded By",
      field: "encoded_name",
      width: status == "progress" ? "150px" : "200px",
      cell: (row) => <td data-tag="allowRowEvents">{row.encoded_name}</td>,
      sortable: false,
    },
    {
      name: "Branch",
      required: true,
      label: "Branch",
      field: "branch",
      width: status == "progress" ? "150px" : "200px",
      cell: (row) => <td data-tag="allowRowEvents">{row.branch}</td>,
      sortable: false,
    },
  ];

  const pending = [
    {
      name: "View",
      cell: (row) => (
        <Button
          variant="contained"
          size="small"
          onClick={() => handleAction(row, "view")}
        >
          View
        </Button>
      ),
      ignoreRowClick: true,
      button: true,
    },
    {
      name: "Forward To",
      cell: (row) => (
        <Button
          variant="contained"
          size="small"
          onClick={() => handleAction(row, "forward")}
        >
          Forward
        </Button>
      ),
      ignoreRowClick: true,
      button: true,
    },
    {
      name: "Accept",
      cell: (row) => (
        <Button
          variant="contained"
          size="small"
          onClick={() => handleAction(row, "accept")}
        >
          Accept
        </Button>
      ),
      ignoreRowClick: true,
      button: true,
    },
  ];
  const viewed = [
    {
      name: "Forward By",
      required: false,
      label: "Forward By",
      width: "130px",
      cell: (row) => <td data-tag="allowRowEvents">{row.forward_by}</td>,
      sortable: false,
    },
    {
      name: "Forward To",
      cell: (row) => (
        <Button
          variant="contained"
          size="small"
          onClick={() => handleAction(row, "forward")}
        >
          Forward
        </Button>
      ),
      ignoreRowClick: true,
      button: true,
    },
    {
      name: "Accept",
      cell: (row) => (
        <Button
          variant="contained"
          size="small"
          onClick={() => handleAction(row, "accept")}
        >
          Accept
        </Button>
      ),
      ignoreRowClick: true,
      button: true,
    },
  ];
  const progress = [
    {
      name: "Forward To",
      required: false,
      label: "Forward To",
      width: "130px",
      sortable: false,
      cell: (row) => <td data-tag="allowRowEvents">{row.forward_to}</td>,
    },
    {
      name: "Forward By",
      required: false,
      label: "Forward By",
      width: "130px",
      sortable: false,
      cell: (row) => <td data-tag="allowRowEvents">{row.forward_by}</td>,
    },
    {
      name: "Evaluated By",
      required: false,
      label: "Evaluated By",
      width: "130px",
      cell: (row) => <td data-tag="allowRowEvents">{row.evaluated_by}</td>,
      sortable: false,
    },
    {
      name: "Evaluated Date",
      required: false,
      label: "Evaluated Date",
      width: "130px",
      cell: (row) => (
        <td data-tag="allowRowEvents">
          {moment(row.evaluated_date).format("M/D/YYYY")}
        </td>
      ),
      sortable: false,
    },
    {
      name: "Checking",
      cell: (row) => (
        <Button
          variant="contained"
          size="small"
          onClick={() => handleAction(row, "checking")}
        >
          Checking
        </Button>
      ),
      ignoreRowClick: true,
      button: true,
    },
  ];
  const checking = [
    {
      name: "Evaluated By",
      required: false,
      label: "Evaluated By",
      cell: (row) => <td data-tag="allowRowEvents">{row.evaluated_by}</td>,
      sortable: false,
    },
    {
      name: "Evaluated Date",
      required: false,
      label: "Evaluated Date",
      cell: (row) => (
        <td data-tag="allowRowEvents">
          {moment(row.evaluated_date).format("M/D/YYYY")}
        </td>
      ),
      sortable: false,
    },
  ];
  const done = [
    {
      name: "Evaluated By",
      required: false,
      label: "Evaluated By",
      cell: (row) => <td data-tag="allowRowEvents">{row.evaluated_by}</td>,
      sortable: false,
    },
    {
      name: "Evaluated Date",
      required: false,
      label: "Evaluated Date",
      cell: (row) => (
        <td data-tag="allowRowEvents">
          {moment(row.evaluated_date).format("M/D/YYYY")}
        </td>
      ),
      sortable: false,
    },
  ];
  const myconcerns = [
    {
      name: "Evaluated By",
      required: false,
      label: "Evaluated By",
      cell: (row) => <td data-tag="allowRowEvents">{row.evaluated_by}</td>,
      sortable: false,
    },
    {
      name: "Evaluated Date",
      required: false,
      label: "Evaluated Date",
      cell: (row) => (
        <td data-tag="allowRowEvents">
          {row.evaluated_date
            ? moment(row.evaluated_date).format("M/D/YYYY")
            : ""}
        </td>
      ),
      sortable: false,
    },
    {
      name: "Ratings",
      width: "150px",
      cell: (row) =>
        row.posted >= 4 ? (
          <ConcernRate rate={row.rate} />
        ) : (
          <Button
            variant="contained"
            size="small"
            onClick={() => handleAction(row, "done")}
          >
            Ratings
          </Button>
        ),
      ignoreRowClick: true,
      button: true,
    },
  ];
  const all = [
    {
      name: "Evaluated By",
      required: false,
      label: "Evaluated By",
      cell: (row) => <td data-tag="allowRowEvents">{row.evaluated_by}</td>,
      sortable: false,
    },
    {
      name: "Evaluated Date",
      required: false,
      label: "Evaluated Date",
      cell: (row) => (
        <td data-tag="allowRowEvents">
          {row.evaluated_date
            ? moment(row.evaluated_date).format("M/D/YYYY")
            : ""}
        </td>
      ),
      sortable: false,
    },
    {
      name: "Status",
      width: "150px",
      field: "posted",
      cell: (row) => (
        <td
          data-tag="allowRowEvents"
          className={
            status_color(row.posted) +
            " px-3 py-1 m-1 max-w-[140px] font-semibold text-white rounded-md"
          }
        >
          {status_label[row.posted]}
        </td>
      ),
      selector: (row) => row.posted,
      sortable: true,
    },
  ];

  if (status === "all") return columns.concat(all);
  if (status === "pending") return columns.concat(pending);
  if (status === "viewed") return columns.concat(viewed);
  if (status === "progress") return columns.concat(progress);
  if (status === "checking") return columns.concat(checking);
  if (status === "done") return columns.concat(done);
  if (status === "myconcerns") return columns.concat(myconcerns);
  return columns;
};
