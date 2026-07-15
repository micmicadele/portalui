import Input from "@components/ui/Input";
import Datalist from "@components/ui/Datalist";
import SaveIcon from "@mui/icons-material/Save";
import { usePostCctvMutation } from "@pages/Admin/services/cctvformSlice";
import {
  useGetNonDriversQuery,
  useGetAdminEmployeeQuery,
} from "@pages/Admin/services/librarySlice";
import { useEffect } from "react";
import { toast } from "react-toastify";

const AddRequest = () => {
  const [postCctv, { isLoading, data, isError, error }] = usePostCctvMutation();
  const { data: nondriversData } = useGetNonDriversQuery();
  const { data: adminsData } = useGetAdminEmployeeQuery();

  const nondriversInfo = (info) => {
    return { label: info.wname, value: info.wname };
  };

  const adminInfo = (info) => {
    return { label: info.wname, value: info.wname };
  };

  const mapData = (data, mappingFunction) => {
    if (!Array.isArray(data)) {
      return [];
    }

    return data.map(mappingFunction);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    await postCctv(formData);
  };

  const nondrivers = mapData(nondriversData, nondriversInfo);
  const admins = mapData(adminsData, adminInfo);

  const printCCTV = async (cctv) => {
    await window.open(
      `${import.meta.env.VITE_API_URL_DEVELOPMENT}api/cctv/print/${cctv}`,
      "CCTV Request Form",
      "width=1200,height=800,status=1,toolbar=1,menubar=1",
    );
  };

  useEffect(() => {
    if (data && data.status == 201) {
      toast.success(`${data.message}`);
      printCCTV(data.cctvreqID);
    }

    if (isError) {
      toast.error(`${error}`);
    }
  }, [data]);

  return (
    <>
      <div className="px-4 pt-4 mx-4 font-bold text-lg">Add CCTV Request</div>
      <form action="POST" onSubmit={handleSubmit}>
        <div className="grid grid-cols-4 gap-4 py-4 px-8">
          <div className="col-span-3">
            <Input label="Requestor Name" name="requestorName" />
          </div>
          <Input
            className="bg-zinc-200 form-input"
            type="date"
            name="requestDate"
            label="Date of Request"
          />
          <div className="col-span-4">
            <Input label="Address" name="requestorAddress" />
          </div>
          <div className="col-span-2">
            <Input label="E-mail (Optional)" name="email" />
          </div>
          <div className="col-span-2">
            <Input label="Contact Number" name="contactnumber" />
          </div>
          <div className="col-span-2">
            <Input label="ID PRESENTED" name="IDName" />
          </div>
          <div className="col-span-2">
            <Input label="ID NUMBER" name="IDNumber" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 px-8 ">
          <div className=" font-semibold col-span-3">
            Details of the Incident
          </div>
          <div className="col-span-3 grid grid-cols-2 gap-4">
            <Input
              type="datetime-local"
              className="bg-zinc-200 form-input"
              label="Date and time of incident"
              name="incident"
            />
            <Input
              type="text"
              label="Location of the Incident"
              name="incidentLocation"
            />
          </div>
          {/* Request Type */}
          <div className="col-span-1">
            Request :
            <div className="flex gap-2 items-center my-2">
              <input
                type="radio"
                name="requestType"
                className="form-input"
                id="copy"
                value="Copy of Footage"
              />
              <label htmlFor="copy">Copy of Footage</label>
            </div>
            <div className="flex gap-2 items-center my-2">
              <input
                type="radio"
                name="requestType"
                id="footageOnly"
                className="form-input"
                value="Footage Review Only"
              />
              <label htmlFor="footageOnly">Footage Review Only</label>
            </div>
          </div>
          {/* ATTACHMENT */}
          <div className="col-span-1">
            Attachment :
            <div className="flex gap-2 items-center my-2">
              <input
                type="radio"
                name="attachmentType"
                className="form-input"
                id="blotter"
                value="Blotter"
              />
              <label htmlFor="blotter">Blotter</label>
            </div>
            <div className="flex gap-2 items-center my-2">
              <input
                type="radio"
                name="attachmentType"
                id="pnpRequest"
                className="form-input"
                value="PHP Request"
              />
              <label htmlFor="pnpRequest">PHP Request</label>
              <div className="flex gap-2 items-center my-2">
                <input
                  type="radio"
                  name="attachmentType"
                  id="other"
                  className="test"
                  value="Others"
                />
                <label htmlFor="other">Others</label>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 items-center  px-8 py-4">
          <div className=" font-semibold col-span-3">Signatories</div>
          <Datalist
            label="Prepared by:"
            choices={nondrivers}
            name="preparedBy"
          />
          <Datalist label="Noted By:" choices={nondrivers} name="notedBy" />
          <Datalist label="Approved By:" choices={admins} name="approvedBy" />
        </div>
        <button
          type="submit"
          className="bg-green-400 py-2 px-4 text-white hover:bg-green-500 active:bg-green-600 shadow-lg rounded-lg float-right m-4"
        >
          <SaveIcon />
        </button>
      </form>
    </>
  );
};

export default AddRequest;
