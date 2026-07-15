import Input from "@components/ui/Input";
import Modal from "@components/ui/Modal";
import CloseModal from "@components/ui/Modal/CloseModal";
import ForwardToInboxIcon from "@mui/icons-material/ForwardToInbox";
import LoadingSpinner from "@components/ui/LoadingSpinner";
import { useEffect, useRef, useState } from "react";
import { usePostConcernMutation } from "@pages/HelpDesk/services/helpdeskSlice";
import { Dropzone, FileMosaic } from "@files-ui/react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const CreateConcern = ({ open, onClose, postConcern, loading }) => {
  const particulars = useRef();
  const [files, setFiles] = useState([]);
  const { user } = useSelector((state) => state.user);

  const updateFiles = (incommingFiles) => {
    setFiles(incommingFiles);
  };
  const removeFile = (id) => {
    setFiles((prevFiles) => prevFiles.filter((file) => file.id !== id));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const request = new FormData();
    request.append("particulars", particulars?.current?.value);
    request.append("encoded_by", user?.EmpID);

    if (files.length != 0) {
      files.forEach((element) => {
        request.append("files[]", element.file);
      });
    }

    await postConcern(request);

    particulars.current.value = "";
  };
  return (
    <>
      <Modal open={open} onClose={onClose} zIndex={5500}>
        <div className="bg-white max-w-[700px] w-full m-10 p-2 rounded-xl dark:bg-dark dark:text-dark">
          <CloseModal close={onClose} title="Create Concern" />
          <div className="p-2 ">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <Input label="Particulars" textarea="true" ref={particulars} />
              </div>
              <Dropzone
                onChange={updateFiles}
                value={files}
                disableRipple={true}
                header={false}
                footer={false}
                maxFileSize={5500000} // 5mb max file
                accept="image/*, .doc, .docx, .pdf, .xlsx, .csv"
              >
                {files.map((file) => (
                  <FileMosaic
                    {...file}
                    preview
                    onDelete={removeFile}
                    progress
                  />
                ))}
              </Dropzone>
              <div className="flex flex-row-reverse mx-1 mt-4">
                <button
                  className="bg-green-500 hover:bg-green-600 active:bg-green-700 text-white p-2 rounded-lg font-bold"
                  type="submit"
                  disabled={loading}
                >
                  {loading && <LoadingSpinner />}
                  SEND <ForwardToInboxIcon />
                </button>
              </div>
            </form>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default CreateConcern;
