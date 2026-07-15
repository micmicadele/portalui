import Input from "@components/ui/Input";
import SaveIcon from "@mui/icons-material/Save";
import {
  useGetDepartmentQuery,
  useGetBranchQuery,
  useGetRequestForPrintQuery,
} from "@pages/Admin/services/trdetailsSlice";
import {
  useGetNonDriversQuery,
  useGetAdminEmployeeQuery,
  useGetDriversQuery,
} from "@pages/Admin/services/librarySlice";
import Datalist from "@components/ui/Datalist";
import { instance } from "@lib/axios";
import { useEffect, useState } from "react";

const AddRequest = ({ handlePost, brcode, mode, TrNumber }) => {
  const [data, setData] = useState({});
  const formdata = new FormData();
  const departmentNameAndID = (info) => {
    return { label: info.DeptName, value: info.DeptName };
  };
  const branchNameAndCode = (info) => {
    return { label: info.Division, value: info.Division };
  };
  const nondriversInfo = (info) => {
    return { label: info.wname, value: info.wname };
  };
  const adminInfo = (info) => {
    return { label: info.wname, value: info.wname };
  };
  const mapData = (data, mappingFunction) => {
    const lists = [{ label: "", value: "" }];
    if (!Array.isArray(data)) {
      return [];
    }
    return lists.concat(data.map(mappingFunction));
  };

  const { data: nondriversData } = useGetNonDriversQuery();
  const { data: adminsData } = useGetAdminEmployeeQuery();
  const { data: driverData } = useGetDriversQuery();

  const { data: branchData } = useGetBranchQuery();
  const { data: DeptData } = useGetDepartmentQuery();

  const department = mapData(DeptData, departmentNameAndID);
  const branch = mapData(branchData, branchNameAndCode);
  const nondrivers = mapData(nondriversData, nondriversInfo);
  const drivers = mapData(driverData, nondriversInfo);
  const admins = mapData(adminsData, adminInfo);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    for (const element of form.elements) {
      if (!element.name) continue;
      formdata.set(element.name, element.value);
    }

    handlePost(formdata);
  };

  useEffect(() => {
    if (mode == "Edit" && TrNumber != "") {
      const handleDetails = async () => {
        const response = await instance.get("api/trdetails/" + TrNumber);
        if (response.status == 200) setData(response.data);
      };

      handleDetails();
    }
  }, [mode]);

  return (
    <>
      <div className="p-4 mx-4 font-bold text-lg">{mode} Vehicle Request</div>
      <form action="POST" onSubmit={handleSubmit}>
        <div className="grid grid-cols-3 gap-4 py-4 px-8">
          <Input
            label="No"
            readOnly={true}
            className="bg-zinc-200 form-input"
            value={brcode}
            name="brcode"
          />
          <Input
            label="Date"
            type="date"
            name="dateNow"
            defaultValue={data?.dateNow || ""}
          />
          <Datalist
            label="Department"
            choices={department}
            name="department"
            id="department"
            defaultValue={data?.department || ""}
          />
          <div className="col-span-2">
            <Input
              label="Purpose of Trip"
              textarea="true"
              name="purpose"
              defaultValue={data?.purpose || ""}
            />
          </div>
          <Datalist
            label="Destination"
            choices={branch}
            name="destination"
            id="destination"
            defaultValue={data?.destination || ""}
          />
          <Input
            label="Travel date/time"
            type="datetime-local"
            name="trDate"
            defaultValue={data?.trDate || ""}
          />
          <div className="col-span-2">
            <Input
              label="Passengers"
              textarea="true"
              name="passenger"
              defaultValue={data?.passenger || ""}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 items-center px-8 py-2">
          <Datalist
            label="Driver:"
            choices={drivers}
            name="driver"
            id="driver"
            defaultValue={data?.driver || ""}
          />
          <Datalist
            label="Requested by:"
            choices={nondrivers}
            name="requester"
            id="requester"
            defaultValue={data?.requester || ""}
          />
          <Datalist
            label="Department Head:"
            choices={nondrivers}
            name="depthead"
            id="depthead"
            defaultValue={data?.depthead || ""}
          />
          <Datalist
            label="Approved By:"
            choices={admins}
            name="approver"
            id="approver"
            defaultValue={data?.approver || ""}
          />
        </div>
        <button
          type="submit"
          className="bg-green-400 py-2 px-4 text-white hover:bg-green-500 active:bg-green-600 shadow-lg rounded-lg float-right m-4 "
        >
          <SaveIcon />
        </button>
      </form>
    </>
  );
};

export default AddRequest;
