import { ParseCurrency } from "@utils/ParseCurrency";
import { DateFormatter } from "@utils/DateFormatter";
import useLoans from "../../hooks/useLoans";
import PrintIcon from "@mui/icons-material/Print";

const PrintComponents = (button) => {
  const status = (done) => {
    const status = { 0: "ON-GOING", 1: "DONE" };

    return status[done];
  };

  const {} = useLoans();

  const status_color = (done) => {
    const status_color = {
      0: "px-3 py-1 max-w-[140px] font-semibold bg-orange-600 text-white rounded-md",
      1: "px-3 py-1 max-w-[140px] font-semibold bg-green-600 text-white rounded-md",
    };

    return status_color[done];
  };

  const handlePrint = (LoanID) => {
    button(LoanID);
  };

  const columns = [
    {
      name: "RECORD #",
      required: true,
      label: "RECORD #",
      field: "LoanID",
      format: (val) => `${val.LoanID}`,
      selector: (row) => row.LoanID,
      sortable: true,
    },
    {
      name: "DATE",
      required: true,
      label: "DATE",
      field: "LDate",
      format: (val) => `${DateFormatter(val.LDate, "short")}`,
      selector: (row) => row.LDate,
      sortable: true,
    },
    {
      name: "DESCRIPTION",
      required: true,
      label: "DESCRIPTION",
      field: "Descript",
      format: (val) => `${val.Descript}`,
      selector: (row) => row.Descript,
      sortable: true,
    },
    {
      name: "AMOUNT",
      required: true,
      label: "AMOUNT",
      field: "LoanAmt",
      format: (val) => `${ParseCurrency(val.LoanAmt)}`,
      selector: (row) => row.LoanAmt,
      sortable: true,
    },
    {
      name: "DUE",
      required: true,
      label: "DUE",
      field: "LoanDue",
      format: (val) => `${ParseCurrency(val.LoanDue)}`,
      selector: (row) => row.LoanDue,
      sortable: true,
    },
    {
      name: "BALANCE",
      required: true,
      label: "BALANCE",
      field: "LoanBal",
      format: (val) => `${ParseCurrency(val.LoanBal)}`,
      selector: (row) => row.LoanBal,
      sortable: true,
    },
    {
      name: "STATUS",
      required: true,
      label: "STATUS",
      field: "Done",
      format: (val) => `${status(val.Done)}`,
      cell: (row) => (
        <td className={status_color(row.Done)}>{status(row.Done)}</td>
      ),
      selector: (row) => row.Done,
      sortable: true,
    },
    {
      name: "Action",
      required: true,
      cell: (row) => (
        <td>
          <button
            className="px-3 py-1 max-w-[140px]"
            onClick={() => handlePrint(row.LoanID)}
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
