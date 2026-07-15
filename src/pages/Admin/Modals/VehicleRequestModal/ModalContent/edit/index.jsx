import Input from "@components/ui/Input";
import SaveIcon from "@mui/icons-material/Save";
import {
  useGetDepartmentQuery,
  useGetBranchQuery,
} from "@pages/Admin/services/trdetailsSlice";
import {
  useGetNonDriversQuery,
  useGetAdminEmployeeQuery,
  useGetDriversQuery,
} from "@pages/Admin/services/librarySlice";
import Datalist from "@components/ui/Datalist";

const EditRequest = ({ handlePost, formdata }) => {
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

    const formData = new FormData(e.target);
    handlePost(formData);
  };

  return (
    <>
      <div className="p-4 mx-4 font-bold text-lg">Edit Vehicle Request</div>
      <form action="POST" onSubmit={handleSubmit}>
        <div className="grid grid-cols-3 gap-4 py-4 px-8">
          <Input
            label="No"
            readOnly={true}
            className="bg-zinc-200 form-input"
            value={formdata?.brcode}
            name="brcode"
          />
          <Input
            label="Date"
            type="date"
            name="dateNow"
            value={formdata?.dateNow}
          />
          <Input
            label="Department"
            select="true"
            choices={department}
            name="department"
            value={formdata?.department}
          />
          <div className="col-span-2">
            <Input
              label="Purpose of Trip"
              textarea="true"
              name="purpose"
              value={formdata?.purpose}
            />
          </div>
          <Datalist
            label="Destination"
            choices={branch}
            name="destination"
            id="destination"
            value={formdata?.destination}
          />
          <Input
            label="Travel date/time"
            type="datetime-local"
            name="trDate"
            value={formdata?.trDate}
          />
          <div className="col-span-2">
            <Input
              label="Passengers"
              textarea="true"
              name="passenger"
              value={formdata?.passenger}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 items-center px-8 py-2">
          <Input
            label="Driver:"
            select="true"
            choices={drivers}
            name="driver"
            value={formdata?.driver}
          />
          <Input
            label="Requested by:"
            select="true"
            choices={nondrivers}
            name="requester"
            value={formdata?.requester}
          />
          <Input
            label="Department Head:"
            select="true"
            choices={nondrivers}
            name="depthead"
            value={formdata?.depthead}
          />
          <Input
            label="Approved By:"
            select="true"
            choices={admins}
            name="approver"
            value={formdata?.approver}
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

export default EditRequest;
