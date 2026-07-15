import { useRef, useState, useEffect } from "react";
import { useGetBranchQuery } from "@pages/Admin/services/trdetailsSlice";
import Print from "../ModalContent/printing";
import { toast } from "react-toastify";
const Header = ({ setMode, brcode, setBrcode, TrNumber, setTrNumber }) => {
  const [method, setMethod] = useState("New");
  const [data, setData] = useState([]);
  const printRef = useRef(null);

  const handlePrint = () => {
    if (checkBranch()) return;
    if (TrNumber == "") {
      toast.error("Select TR # first!");
      return;
    }

    if (TrNumber != "") {
      window.open(
        "http://localhost/admin-api/api/tr/TRprint.php?brcode=" +
          brcode +
          "&trnumber=" +
          TrNumber,
        "TRprint.php",
        "width=800,height=500,top=100,left=100",
      );
    }
  };

  const { data: branch, isLoading: fetchingBranch } = useGetBranchQuery();

  const checkBranch = () => {
    if (brcode == "Code" || brcode == "") {
      toast.error("Select branch first!");
      return true;
    }
    return false;
  };

  const openActionModal = (e) => {
    if (checkBranch()) return;
    setMode(e.target.value);
  };

  const handleChangeBr = (e) => {
    setBrcode(e.target.value);
  };

  const handleChangeTrNumber = (e) => {
    setTrNumber(e.target.value);
    setMethod("Edit");
  };

  const resetOnClick = () => {
    setBrcode("code");
    setTrNumber(" ");
    setMethod("New");
  };

  if (!fetchingBranch) {
    const newBranch = branch.map(
      ({ Division: label, DivCode: value, ...rest }) => ({
        label,
        value,
        ...rest,
      }),
    );

    return (
      <>
        <div className="dark:bg-dark dark:text-dark p-4 mx-auto">
          <div className="text-sm font-semibold">VEHICLE REQUEST</div>
          <form method="get" className="pt-4 flex flex-auto gap-2">
            <select
              className="border border-gray-300 dark:bg-dark dark:text-dark font-thin shadow-md rounded-sm px-2 py-1"
              onChange={handleChangeBr}
              value={brcode}
            >
              <option value="Code">---</option>
              {newBranch.map((choice, index) => (
                <option value={choice.value} key={index}>
                  {choice.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              readOnly
              className="bg-zinc-300 w-16 px-2 shadow-md text-gray-500"
              value={brcode}
            />
            <input
              type="text"
              className="border border-gray-300 dark:bg-dark dark:text-dark font-thin shadow-md rounded-sm px-2 py-1"
              placeholder="T.R. Number"
              value={TrNumber}
              onChange={handleChangeTrNumber}
            />
            <button
              type="button"
              className="bg-green-500 text-white rounded-md shadow-xl px-2 hover:bg-green-600 active:bg-green-700"
              onClick={openActionModal}
              value={method}
            >
              {method}
            </button>
            <button
              type="button"
              className="bg-blue-500 text-white rounded-md shadow-xl px-2 hover:bg-blue-600 active:bg-blue-700"
              onClick={handlePrint}
            >
              PRINT
            </button>
            <button
              type="button"
              className="bg-red-500 text-white rounded-md shadow-xl px-2 hover:bg-red-600 active:bg-red-700"
              onClick={resetOnClick}
            >
              CANCEL
            </button>
          </form>
        </div>

        <div hidden>
          <Print
            ref={printRef}
            data={data}
            style={{ margin: "0", padding: "0" }}
          />
        </div>
      </>
    );
  }
};

export default Header;
