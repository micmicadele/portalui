import { blue } from "@mui/material/colors";
import VisibilityIcon from "@mui/icons-material/Visibility";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import { usePostSchedLeaveMutation } from "@pages/Applications/Components/Modal/ModalScheduledLeave/Services/leaveSlice";
import AddIcon from "@mui/icons-material/Add";
import { useSelector } from "react-redux";

const Title = ({ mode, setMode, setData }) => {
  const { user } = useSelector((state) => state.user);
  let buttons = "";

  const objectToFormData = (obj) => {
    const formData = new FormData();

    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        formData.append(key, obj[key]);
      }
    }
    return formData;
  };

  const [postSchedLeave] = usePostSchedLeaveMutation();
  const changeToView = async () => {
    const data = {
      empid: user?.EmpID,
      type: 1,
    };
    const formData = objectToFormData(data);
    let response = await postSchedLeave(formData);
    await setData(response.data);
    setMode("view");
  };
  const changeToInsert = () => {
    setMode("");
  };
  const changeToHidden = () => {
    setMode("FAQs");
  };

  if (mode == "" || mode == "edit") {
    buttons = (
      <>
        <button
          className="p-1 border border-green-400 hover:border-green-500 active:border-green-600"
          title="View Scheduled Vacation Leave"
          onClick={changeToView}
        >
          <VisibilityIcon color="success" />
        </button>

        <button
          className="p-1 border border-blue-400"
          title="FAQs"
          onClick={changeToHidden}
        >
          <QuestionMarkIcon sx={{ color: blue[400] }} />
        </button>
      </>
    );
  } else if (mode == "view") {
    buttons = (
      <>
        <button
          className="p-1 border border-green-400 hover:border-green-500 active:border-green-600"
          title="Insert Scheduled Vcation Leave"
          onClick={changeToInsert}
        >
          <AddIcon color="success" />
        </button>

        <button
          className="p-1 border border-blue-400"
          title="FAQs"
          onClick={changeToHidden}
        >
          <QuestionMarkIcon sx={{ color: blue[400] }} />
        </button>
      </>
    );
  } else if (mode == "FAQs") {
    buttons = (
      <>
        <button
          className="p-1 border border-green-400 hover:border-green-500 active:border-green-600"
          title="View Scheduled Vacation Leave"
          onClick={changeToView}
        >
          <VisibilityIcon color="success" />
        </button>
        <button
          className="p-1 border border-green-400 hover:border-green-500 active:border-green-600"
          title="Insert Scheduled Vcation Leave"
          onClick={changeToInsert}
        >
          <AddIcon color="success" />
        </button>
      </>
    );
  }
  return (
    <>
      <div>Restday: </div>
      <div className="flex gap-2">{buttons}</div>
    </>
  );
};

export default Title;
