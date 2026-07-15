export const columns = [
  {
    name: "TR #",
    required: true,
    label: "TR #",
    field: "RequestNumber",
    format: (val) => `${parseInt(val.tr_number)}`,
    selector: (row) => parseInt(row.tr_number),
    width: "80px",
    sortable: true,
  },
  {
    name: "DATE FILED",
    required: true,
    label: "DATE FILED",
    field: "DateFiled",
    width: "115px",
    format: (val) => `${val.date_filed}`,
    selector: (row) => row.date_filed,
    sortable: true,
    sortFunction: (rowA, rowB) => {
      const a = new Date(rowA.date_filed);
      const b = new Date(rowB.date_filed);
      return a - b;
    },
  },
  {
    name: "DESTINATION",
    required: true,
    label: "DESTINATION",
    field: "Destination",
    width: "270px",
    format: (val) => `${val.destination}`,
    selector: (row) => row.destination,
    sortable: true,
  },
  {
    name: "PURPOSE",
    required: true,
    label: "PURPOSE",
    field: "Purpose",
    width: "270px",
    format: (val) => `${val.purpose}`,
    selector: (row) => row.purpose,
  },
  {
    name: "PROPOSED TRAVEL DATE",
    required: true,
    label: "PROPOSED TRAVEL DATE",
    field: "TravelDate",
    format: (val) => `${val.travel_date}`,
    selector: (row) => row.travel_date,
    sortable: true,
  },
  //   {
  //     name: "Action",
  //     required: true,
  //     label: "PROPOSED TRAVEL DATE",
  //     field: "TravelDate",
  //     format: (val) => `${val}`,
  //   },
];
