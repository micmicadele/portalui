import React, { useEffect } from "react";
import Row from "./Row";
import PrintingIndex from "../Header/PrintingIndex";
import FooterPrinting from "@components/Printing/Footer";

const Printing = React.forwardRef((props, ref) => {
  const { data } = props;

  return (
    <div ref={ref} className="px-[40px] text-sm -my-10">
      <div className="printable-content">
        {data?.data?.map((x, index) => {
          if (index % 26 === 0) {
            return (
              <>
                <PrintingIndex data={data} />
                <table className="w-full mt-5">
                  <thead>
                    <tr className="uppercase text-center border border-gray-300 bg-gray-200">
                      <th className="border-r border-gray-300 w-[120px]">
                        Day
                      </th>
                      <th className="border-r border-gray-300 w-[120px]">In</th>
                      <th className="border-r border-gray-300 w-[120px]">
                        Out
                      </th>
                      <th className="border-r border-gray-300 w-[120px]">In</th>
                      <th className="border-r border-gray-300 w-[120px]">
                        Out
                      </th>
                      <th className="w-[120px]">Particulars</th>
                    </tr>
                  </thead>
                  <tbody>
                    <Row {...x} key={index} />
                  </tbody>
                </table>
              </>
            );
          } else {
            return (
              <table className="w-full">
                <tbody>
                  <Row {...x} key={index} />
                </tbody>
              </table>
            );
          }
        })}
        <FooterPrinting
          report_title="Time Log"
          date_from={data?.from}
          date_to={data?.to}
          curr_page={1}
        />
      </div>
    </div>
  );
});

export default Printing;
