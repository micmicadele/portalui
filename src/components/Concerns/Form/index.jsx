import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { usePostConvoMutation } from "@pages/HelpDesk/services/helpdeskSlice";
import ChatInput from "@components/ui/ChatInput";

const Form = ({ uid, user }) => {
  const fileRef = useRef(null);
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [postConvo, { data, isSaving }] = usePostConvoMutation();
  const nav = useNavigate();

  const removeFile = () => {
    setFile(null);
    fileRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formdata = new FormData();
    formdata.append("uid", uid);
    formdata.append("empid", user.EmpID);
    formdata.append("message", message);
    if (file && file != null) formdata.append("file", file);

    await postConvo(formdata);
  };

  useEffect(() => {
    if (data?.status === 201) {
      setMessage("");
      removeFile();
      toast.success("Successfully replied!");
      nav("/helpdesk");
    }
  }, [data]);

  return (
    <form onSubmit={handleSubmit}>
      <div className="rounded-md">
        <ChatInput
          fileRef={fileRef}
          file={file}
          setFile={setFile}
          message={message}
          setMessage={setMessage}
          removeFile={removeFile}
        />
      </div>
    </form>
  );
};

export default Form;
