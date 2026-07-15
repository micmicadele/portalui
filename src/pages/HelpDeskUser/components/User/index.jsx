import { useEffect, useMemo, useRef, useState } from "react";
import { instance } from "@lib/axios";
import {
  useGetHelpdeskUserQuery,
  useGetEmpInfoQuery,
  usePostAddUserMutation,
  usePostUpdateUserMutation,
} from "@pages/HelpDeskUser/services/HDusersSlice";
import { department_columns } from "@pages/HelpDeskUser/constant/department_columns";
import Input from "@components/ui/Input";
import Modal from "@components/ui/Modal";
import CloseModal from "@components/ui/Modal/CloseModal";
import CreateIcon from "@mui/icons-material/Create";
import SaveIcon from "@mui/icons-material/Save";
import DataTable from "react-data-table-component";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const User = ({ employees, open, loading, setOpen, type, userData }) => {
  const empid = useRef();
  const name = useRef();
  const division = useRef();
  const department = useRef();
  const [defSelected, setDefSelected] = useState();
  const [data, setData] = useState([{ Department: "" }]);
  const [selected, setSelected] = useState([]);
  const { user } = useSelector((state) => state.user);

  const [adduser, { data: User }] = usePostAddUserMutation();
  const [updateuser, { data: upUser }] = usePostUpdateUserMutation();
  const { data: userInfo } = useGetEmpInfoQuery(userData?.EmpID);
  const { data: userdet } = useGetHelpdeskUserQuery(userData?.EmpID);

  let employee = "";

  const handleModal = () => {
    setOpen(false);
    division.current.value = "";
    department.current.value = "";
    setData([{ Department: "" }]);
  };

  const handleChoices = async () => {
    const employee = employees.find((key) => {
      if (key.EmpID == name?.current?.value) {
        return key;
      }
    });
    division.current.value = employee.Division;
    department.current.value = employee.Department;

    getDepartment(name?.current?.value);
  };

  const getDepartment = async (empid) => {
    let res = await instance.get(`/api/employeeDepartment/${empid}`);
    setData(res.data);
  };

  const choices = employees?.map((key) => {
    return { label: key.Wname, value: key.EmpID };
  });

  const handleSelectedRow = (state) => {
    setSelected(state.selectedRows);
  };

  const onSubmit = async () => {
    const formdata = {
      empid: type == "add" ? name?.current?.value : empid?.current?.value,
      role: selected,
      session_empid: user?.EmpID,
    };

    type == "add" ? await adduser(formdata) : await updateuser(formdata);
  };

  if (type == "edit") {
    division.current.value = userData.division;
    department.current.value = userData.department;
    name.current.value = userInfo?.Wname;
    empid.current.value = userInfo?.EmpID;

    employee = (
      <>
        <Input label="Employee" ref={name} disabled />
      </>
    );
  } else {
    employee = (
      <Input
        label="Employee"
        select
        choices={choices}
        ref={name}
        onChange={handleChoices}
      />
    );
  }

  const rowSelectCritera = (row) =>
    useMemo(() => row.Department == "Administration");

  useEffect(() => {
    if (User?.status == 201) {
      toast.success(`${User?.message}`);
      location.reload();
    } else if (User?.status == 200) {
      toast.warning(`${User?.message}`);
    }

    if (upUser?.status == 201) {
      toast.success(`${upUser?.message}`);
      location.reload();
    }

    if (userdet?.departments?.length != 0) {
      getDepartment(userdet?.user?.EmpID);
      setDefSelected(userdet?.departments);
    }
  }, [User, upUser, userdet]);

  if (!loading) {
    return (
      <Modal open={open} onClose={handleModal}>
        <div className="bg-white max-w-[550px] min-w-[300px] text-sm w-full m-10 p-2 rounded-xl dark:bg-dark dark:text-dark">
          <CloseModal
            close={handleModal}
            title={type == "add" ? "Add User" : "Edit User"}
          />
          <div className="max-h-[500px] min-h-[300px] overflow-y-auto pr-2">
            <div className="p-2">
              {employee}
              <Input hidden ref={empid} disabled />
            </div>
            <div className="grid grid-cols-2 gap-4 p-2">
              <Input label="Division" type="text" ref={division} disabled />
              <Input label="Department" type="text" ref={department} disabled />
            </div>
            <div className="p-2 font-semibold">
              Choose department to assign:
            </div>
            <DataTable
              columns={department_columns}
              data={data}
              selectableRows
              selectableRowsHighlight
              onSelectedRowsChange={handleSelectedRow}
              // selectableRowSelected={rowSelectCritera}
            />
            <button
              className="float-right p-2 text-xs bg-green-700 hover:bg-green-800 rounded-xl text-white font-bold flex gap-2 items-center justify-between"
              onClick={onSubmit}
            >
              {type == "add" ? <SaveIcon /> : <CreateIcon />}
              {type == "add" ? "SAVE" : "EDIT"}
            </button>
          </div>
        </div>
      </Modal>
    );
  }
};

export default User;
