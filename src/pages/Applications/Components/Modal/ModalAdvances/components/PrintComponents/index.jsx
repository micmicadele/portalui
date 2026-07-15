import { ParseCurrency } from "@utils/ParseCurrency";
import { DateFormatter } from "@utils/DateFormatter";
import PrintIcon from "@mui/icons-material/Print";
const PrintComponents = (print) => {
  const status = (done) => {
    const status = { 0: "ON-GOING", 1: "DONE" };

    return status[done];
  };

  const status_color = (done) => {
    const status_color = {
      0: "px-3 py-1 max-w-[140px] font-semibold bg-orange-600 text-white rounded-md",
      1: "px-3 py-1 max-w-[140px] font-semibold bg-green-600 text-white rounded-md",
    };

    return status_color[done];
  };

  const handlePrint = (advnum) => {
    print(advnum);
  };

  const columns = [
    {
      name: "NO",
      required: true,
      label: "NO",
      field: "AdvNumber",
      selector: (row) => row.AdvNumber,
      sortable: true,
    },
    {
      name: "DATE",
      required: true,
      label: "DATE",
      field: "advdate",
      selector: (row) => DateFormatter(row.advdate, "short"),
      sortable: true,
    },
    {
      name: "DESCRIPTION",
      required: true,
      label: "DESCRIPTION",
      field: "advdesc",
      format: (val) => `${val.advdesc}`,
      selector: (row) => row.advdesc,
      sortable: true,
    },
    {
      name: "AMOUNT",
      required: true,
      label: "AMOUNT",
      field: "advamount",
      selector: (row) => ParseCurrency(row.advamount),
      sortable: true,
    },
    {
      name: "DUE",
      required: true,
      label: "DUE",
      field: "advdue",
      selector: (row) => ParseCurrency(row.advdue),
      sortable: true,
    },
    {
      name: "BALANCE",
      required: true,
      label: "BALANCE",
      field: "advBal",
      selector: (row) => ParseCurrency(row.advBal),
      sortable: true,
    },
    {
      name: "STATUS",
      required: true,
      label: "STATUS",
      field: "Done",
      cell: (row) => (
        <td className={status_color(row.done)}>{status(row.done)}</td>
      ),
      selector: (row) => row.done,
      sortable: true,
    },
    {
      name: "Action",
      required: true,
      cell: (row) => (
        <td>
          <button
            className="px-3 py-1 max-w-[140px]"
            onClick={() => handlePrint(row.AdvNumber)}
          >
            <PrintIcon />
          </button>
        </td>
      ),
    },
  ];

  return { columns };
};

export default PrintComponents;
