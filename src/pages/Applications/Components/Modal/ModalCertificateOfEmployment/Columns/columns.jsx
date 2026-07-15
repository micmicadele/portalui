const selectedType = (type) => {
  const choices = {
    1: "Without Salary",
    2: "With Salary Monthly",
    3: "With Salary Annualy",
    4: "Resigned and Uncleared",
    5: "Resigned and Cleared",
  };

  return choices[type];
};

const selectedStatus = (status) => {
  const stats = {
    0: "Pending",
    1: "Cancelled",
    2: "Disapproved",
    3: "Approved",
  };

  return stats[status];
};

const columns = [
  {
    name: "#",
    required: true,
    label: "#",
    field: "index",
    width: "60px",
    format: (val) => `${val.index}`,
    selector: (row) => row.index,
    sortable: true,
  },
  {
    name: "Employee Name",
    required: true,
    label: "Employee Name",
    field: "name",
    width: "15rem",
    format: (val) => `${val.name}`,
    selector: (row) => row.name,
    sortable: true,
  },
  {
    name: "Purpose",
    required: true,
    label: "Purpose",
    field: "reason",
    width: "35rem",
    selector: (row) => row.reason,
    sortable: true,
  },
  {
    name: "Type",
    required: true,
    label: "Type",
    field: "type",
    width: "12rem",
    format: (val) => `${selectedType(val.type)}`,
    selector: (row) => row.type,
    sortable: true,
  },
  {
    name: "Status",
    required: true,
    label: "Status",
    field: "status",
    format: (val) => `${selectedStatus(val.status)}`,
    selector: (row) => row.status,
    sortable: true,
  },
  {
    name: "Action",
    required: true,
    format: (val) => `${val}`,
  },
];

export default columns;
