import Input from "@components/ui/Input";
import { useState } from "react";

const Header = ({ setMode }) => {
  const [type, setType] = useState("");

  const printCCTV = async () => {
    await window.open(
      `${import.meta.env.VITE_API_URL_DEVELOPMENT}api/cctv/print/${type}`,
      "CCTV Request Form",
      "width=1200,height=800,status=1,toolbar=1,menubar=1",
    );
  };

  const changeRequestForm = (e) => {
    setType(e.target.value);
  };
  const openActionModal = async (e) => {
    let action = e.target.value;

    if (type == "") {
      setMode(action);
    } else {
      await printCCTV();
    }
  };
  return (
    <>
      <div className="dark:bg-dark dark:text-dark p-4 mx-auto">
        <div className="text-sm font-semibold">CCTV Request Form</div>
        <form method="get" className="pt-4 grid grid-cols-3 gap-2">
          <div className="cols-span-2">
            <Input
              type="text"
              placeholder="Request Form Reference Number"
              onChange={changeRequestForm}
            />
          </div>
          <div className="flex flex-auto gap-2">
            <button
              type="button"
              className="bg-green-500 text-white rounded-md shadow-xl px-2 hover:bg-green-600 active:bg-green-700"
              onClick={openActionModal}
              value="New"
            >
              {type == "" ? "CREATE" : "PRINT"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Header;
