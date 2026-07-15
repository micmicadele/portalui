import Viewed from "../components/Action/Viewed";
export const concern_column = [
  {
    name: "Date",
    required: true,
    label: "Date",
    field: "encoded_date",
    format: (val) => `${val.encoded_date}`,
    selector: (row) => row.encoded_date,
    sortable: true,
    maxWidth: "50px",
  },
  {
    name: "Particulars",
    required: true,
    label: "Particulars",
    field: "particulars",
    format: (val) => `${val.particulars}`,
    selector: (row) => row.particulars,
    sortable: true,
    maxWidth: "50px",
  },
  {
    name: "Encoded By",
    required: true,
    label: "Encoded By",
    field: "encoded_by",
    format: (val) => `${val.encoded_by}`,
    selector: (row) => row.encoded_by,
    sortable: true,
  },
  {
    name: "Branch",
    required: true,
    label: "Branch",
    field: "encodedbranch",
    format: (val) => `${val.encodedbranch}`,
    selector: (row) => row.encodedbranch,
    sortable: true,
  },
  {
    name: "Action",
    required: true,
    label: "Action",
    cell: (row) => (
      <td>
        <Viewed props={row.uid} />
      </td>
    ),
  },
];
