import Header from "./components/Header";
import User from "./components/User";
import user_columns from "./constant/user_columns";
import { useGetUsersQuery } from "@pages/HelpDesk/services/helpdeskSlice";
import { useGetEmployeesQuery } from "./services/HDusersSlice";
import AddIcon from "@mui/icons-material/Add";
import Table from "@components/ui/Table";
import useToggle from "@hooks/useToggle";
import { useState } from "react";
const HelpDeskUser = () => {
  const perPage = 10;
  const pageOption = [10, 20];
  const [type, setType] = useState("add");
  const [userData, setUserData] = useState([]);
  const [openAdduser, setOpenAdduser] = useToggle(false);
  const { data, isLoading } = useGetUsersQuery();
  const { data: employees, isLoading: employeeLoading } =
    useGetEmployeesQuery();
  const handleAddUser = () => {
    setType("add");
    setOpenAdduser(true);
  };
  const handleUpdateUser = () => {
    setType("edit");
    setOpenAdduser(true);
  };
  const { columns } = user_columns(handleUpdateUser, setUserData);

  if (!isLoading) {
    return (
      <>
        <Header />
        <div className="p-2 flex flex-row-reverse">
          <button
            className="bg-green-600 hover:bg-green-700 p-1 text-white rounded-xl"
            onClick={handleAddUser}
          >
            <AddIcon />
          </button>
        </div>
        <Table
          columns={columns}
          row={data}
          paginationPerPage={perPage}
          paginationRowsPerPageOptions={pageOption}
        />
        <User
          employees={employees}
          open={openAdduser}
          loading={employeeLoading}
          setOpen={setOpenAdduser}
          type={type}
          userData={userData}
        />
      </>
    );
  }
};

export default HelpDeskUser;
