const Skeleton = () => {
  return (
    <div className="p-4">
      <table className="w-full text-center rounded-md">
        <thead>
          <tr className=" font-semibold text-gray-700">
            <th className="bg-gray-200 border-white border-2 p-1 w-28">
              Date Filed
            </th>
            <th className="bg-gray-200 border-white border-2 p-1">Employee</th>
            <th className="bg-gray-200 border-white border-2 p-1">Status</th>
            <th className="bg-gray-200 border-white border-2 p-1">View</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border-white border-2 p-1 bg-gray-200 mx-2 h-8 animate-pulse"></td>
            <td className="border-white border-2 p-1 bg-gray-200 mx-2 h-8 animate-pulse"></td>
            <td className="border-white border-2 p-1 bg-gray-200 mx-2 h-8 animate-pulse"></td>
            <td className="border-white border-2 p-1 bg-gray-200 mx-2 h-8 animate-pulse"></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Skeleton;
