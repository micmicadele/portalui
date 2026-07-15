import { useLazyGetTokenQuery } from "@pages/Programs/services/programSlice";

const ProgramLists = ({
  empid,
  ProgramId,
  ProgramName,
  ProgramUrl,
  UserCount,
}) => {
  const [getToken] = useLazyGetTokenQuery();

  const handleViewCount = async () => {
    // const formdata = { empid: empid, url: ProgramUrl };
    // const response = await getToken(formdata);
    // const { url } = response.data;
    window.open(ProgramUrl, "_blank");
  };
  return (
    <div
      className="w-full font-semibold hover:text-lg rounded-lg px-2 py-1 duration-700 my-1 cursor-pointer"
      onClick={handleViewCount}
    >
      <div className="mb-2 font-bold tracking-tight text-gray-900 dark:text-white flex justify-between">
        {ProgramName}
      </div>
    </div>
  );
};

export default ProgramLists;
