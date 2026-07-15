import { instance } from "@lib/axios";
import { DateFormatter } from "@utils/DateFormatter";
import React, { useEffect } from "react";
import { useState } from "react";
import Row from "./Row";

const ExtractTimeAdjustment = () => {
  const [data, setData] = useState([]);

  // useEffect(() => {
  //   const getExtractWfh = async () => {
  //     const response = await instance.post("/api/extractWfh", {
  //       startDate,
  //       endDate,
  //       emp_id,
  //     });

  //     if (response?.status === 200) {
  //       setData([...response?.data]);
  //     }
  //   };

  //   getExtractWfh();
  // }, []);

  return (
    <div className=" bg-white dark:bg-dark max-w-[1100px] rounded-md">
      <div className="relative overflow-x-auto  sm:rounded-lg ">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400 ">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-4 py-3">
                In 1
              </th>
              <th scope="col" className="px-4 py-3 ">
                Out 1
              </th>
              <th scope="col" className="px-4 py-3">
                In 2
              </th>
              <th scope="col" className="px-4 py-3">
                Out 2
              </th>
            </tr>
          </thead>
          <tbody>
            {/* {data?.map((x, index) => (
              <Row {...x} key={index} />
            ))} */}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExtractTimeAdjustment;
