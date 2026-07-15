import Input from "@components/ui/Input";
import SaveIcon from "@mui/icons-material/Save";
import { choices } from "../../Constants/choices.js";
import { toast } from "react-toastify";
import { usePostCertificateMutation } from "../../Services/coeSlice.js";
import { useEffect } from "react";

const FormInsert = () => {
  const [postCertificate, { isLoading, data, isError, error }] =
    usePostCertificateMutation();

  const userID = localStorage.getItem("empId");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    await postCertificate(formData);
  };

  useEffect(() => {
    if (data?.status === 201) {
      toast.success(`${data.message}`);
    }
  });
  return (
    <>
      <form action="POST" onSubmit={handleSubmit}>
        <div className="flex justify-center gap-4 p-2">
          <input hidden name="empid" value={userID} />
          <Input
            label="Type"
            className="bg-zinc-200 form-input"
            name="type"
            select="true"
            choices={choices}
          />
          <Input
            label="Purpose"
            className="bg-zinc-200 form-input"
            name="purpose"
          />
        </div>
        <div className="p-2">
          <button
            type="submit"
            className="bg-blue-500 py-2 px-4 rounded-lg text-white hover:bg-blue-600 active:bg-blue-700 float-right"
          >
            Save <SaveIcon />
          </button>
        </div>
      </form>
    </>
  );
};

export default FormInsert;
