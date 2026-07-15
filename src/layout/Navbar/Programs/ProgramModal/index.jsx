import Header from "./Header";
import ProgramLists from "../ProgramLists";
import { useSelector } from "react-redux";
import { useGetProgramsQuery } from "@pages/Programs/services/programSlice";
import { toast } from "react-toastify";

const ProgramModal = ({ handleCloseModal }) => {
  const { user } = useSelector((state) => state.user);
  const { data, isError, error, isSuccess } = useGetProgramsQuery(user?.EmpID);

  let content = "";
  if (isError) {
    toast.error(error);
  } else if (isSuccess) {
    content = data?.map((post, index) => (
      <ProgramLists empid={user?.EmpID} key={index + 1} {...post} />
    ));
  }
  return (
    <div
      className={`bg-white w-full rounded-xl dark:bg-dark dark:text-dark ${"max-w-[500px]"}`}
    >
      <Header title="Programs" handleCloseModal={handleCloseModal} />
      <div className="px-4 mb-4">{content}</div>
    </div>
  );
};

export default ProgramModal;
