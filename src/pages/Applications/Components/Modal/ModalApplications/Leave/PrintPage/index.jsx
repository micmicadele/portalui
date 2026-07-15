import eg_logo from "@assets/logo/eg_logo.png";
import Row from "./Row";
import { DateFormatter } from "@utils/DateFormatter";

const PrintPage = ({ reference, data, formData }) => {
  return (
    <div className="px-[40px] text-xs mt-10" ref={reference}>
      <header>
        <div className="flex">
          <div className="w-[10%] bg-gray-400"></div>
          <div className="w-[90%] bg-gray-200 indent-4 py-1">
            <h1 className="font-bold text-md">LEAVE DETAILS</h1>
          </div>
        </div>

        <div className="flex justify-between px-4">
          <div className="w-[200px] -mt-[55px] h-[135px]">
            <img src={eg_logo} alt="" className="object-cover" />
          </div>
          <div className="p-5 -mt-[4px] font-bold">
            ETERNAL GARDENS - HEAD OFFICE
          </div>
        </div>

        <div className="flex gap-2 items-center w-[80%] text-2xs">
          <h2 className="text-gray-800 dark:text-gray">
            Extraction Date Range:
          </h2>
          <h2 className="text-gray-800 dark:text-gray">
            {DateFormatter(formData?.startDate)} -{" "}
            {DateFormatter(formData?.endDate)}
          </h2>
        </div>

        <table className="border border-black text-2xs border-collapse w-full table-auto mt-2">
          <thead>
            <tr className="bg-gray-200 h-8">
              <th width="70" className="border-2 border-black">
                Record#
              </th>
              <th width="90" className="border-2 border-black">
                Date Filed
              </th>
              <th width="60" className="border-2 border-black">
                Type
              </th>
              <th width="80" className="border-2 border-black">
                From
              </th>
              <th width="80" className="border-2 border-black">
                To
              </th>
              <th width="90" className="border-2 border-black text-center">
                No of <br /> Days
              </th>
              <th width="220" className="border-2 border-black">
                Purpose/Reason
              </th>
              <th width="200" className="border-2 border-black">
                Status
              </th>
            </tr>
          </thead>
        </table>
      </header>
      <table className="text-2xs">
        <tbody>
          {data?.map((x, index) => (
            <Row {...x} key={index} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PrintPage;
