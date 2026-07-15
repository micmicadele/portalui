import useToggle from "@hooks/useToggle";
import CreateConcern from "@components/Concerns/Modal/CreateConcern";
import Header from "@pages/HelpDesk/components/Header";
import Content from "./content";
import MyConcerns from "@components/MyConcerns";
import PostSkeletons from "@pages/Home/PostSkeletons";
import { useSelector } from "react-redux";
import { useGetMyConcernsQuery } from "@pages/HelpDesk/services/helpdeskSlice";

const Department = () => {
  const [open, setOpen] = useToggle(false);
  const { user } = useSelector((state) => state.user);
  const { data, isLoading, isSuccess } = useGetMyConcernsQuery(user?.EmpID);
  let content = "";

  if (isLoading) {
    content = <PostSkeletons />;
  } else if (isSuccess) {
    if (data?.length !== 0) {
      content = data?.map((row) => (
        <MyConcerns {...row.concerns} files={row.files} />
      ));
    }
  }
  return (
    <>
      <CreateConcern open={open} onClose={setOpen} />
      <Header setOpen={setOpen} />
      <Content />
      {content}
    </>
  );
};

export default Department;
