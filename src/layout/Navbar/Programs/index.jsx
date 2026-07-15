import FeedOutlinedIcon from "@mui/icons-material/FeedOutlined";

const Programs = ({ handleModalOpen }) => {
  return (
    <div
      className="inline-block p-3 hover:bg-gray-200 dark:hover:bg-dark-light hover:rounded-full duration-150 mt-1 cursor-pointer"
      onClick={handleModalOpen}
      data-tut="Programs"
    >
      <div className="flex items-center">
        <FeedOutlinedIcon className="text-2xl cursor-pointer -mb-[2px]" />
        <p className="hidden xl:block mx-4 text-xl">Programs</p>
      </div>
    </div>
  );
};

export default Programs;
