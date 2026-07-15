import { instance } from "@lib/axios";
import { DateFormatter } from "@utils/DateFormatter";
import React, { useEffect, useState } from "react";
import Row from "./Row";

const ExtractCCTV = ({ startDate, endDate, handleCloseModal, emp_id }) => {
  const [data, setData] = useState([]);

  console.log(data);
  useEffect(() => {
    const getExtractOb = async () => {
      const response = await instance.post("/api/extractOb", {
        startDate,
        endDate,
        emp_id,
      });

      if (response?.status === 200) {
        setData([...response?.data]);
      }
    };

    getExtractOb();
  }, []);

  return (
    <div className=" bg-white dark:bg-dark max-w-[1100px] rounded-md">
      <div className="flex  mb-4 gap-2 items-center">
        <h2 className="text-sm text-gray-800 dark:text-gray">
          Extraction Date Range:
        </h2>
        <h2 className="text-sm text-gray-800 dark:text-gray">
          {DateFormatter(startDate)} - {DateFormatter(endDate)}
        </h2>
      </div>

      <div className="relative overflow-x-auto  sm:rounded-lg ">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400 ">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-4 py-3">
                Record #
              </th>
              <th scope="col" className="px-4 py-3">
                Date Filed
              </th>
              <th scope="col" className="px-4 py-3">
                Origin
              </th>
              <th scope="col" className="px-4 py-3">
                Destination
              </th>
              <th scope="col" className="px-4 py-3 ">
                No. of Days
              </th>
              <th scope="col" className="px-4 py-3">
                Purpose
              </th>
              <th scope="col" className="px-4 py-3">
                OB Date and Time
              </th>
              <th scope="col" className="px-4 py-3">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {data?.map((x, index) => (
              <Row {...x} key={index} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExtractCCTV;
