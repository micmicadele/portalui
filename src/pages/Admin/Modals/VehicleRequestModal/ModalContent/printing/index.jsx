import eg_logo from "@assets/logo/eg_logo.png";
import eg_crem from "@assets/logo/ecrem_logo.png";
import ec_logo from "@assets/logo/ec_logo.png";
import React from "react";

const Print = React.forwardRef((props, ref) => {
  const { data } = props;
  const logo = { EGMPC: eg_logo, CREMATORY: eg_crem, MORTUARY: ec_logo };
  return (
    <>
      <div className="px-[40px] text-xs" ref={ref}>
        <div className="flex">
          <div className="w-[10%] bg-gray-400"></div>
          <div className="w-[90%] bg-gray-200 indent-4 py-1">
            <h1 className="font-bold text-md">TRAVEL REQUEST</h1>
          </div>
        </div>

        {/* First half */}
        <div className="flex justify-between px-4">
          <div className="w-[200px] -mt-[55px]">
            <img
              src={logo[data?.Company?.trim()]}
              alt=""
              className="object-cover"
            />
          </div>
          <div className="p-5 -mt-[4px]">
            <p>{data?.BrLoc}</p>
            <div className="text-[8px]">{data?.BrAddress}</div>

            <div className="flex flex-col items-end my-2">
              <div className="flex gap-2">
                <div className="border bg-black text-white p-1 w-[50px] text-center">
                  No:
                </div>
                <div className="border  p-1 w-[120px] text-center">
                  {data?.TRid}
                </div>
              </div>
              <div className="flex gap-2">
                <div className="border bg-black text-white p-1 w-[50px] text-center">
                  Date:
                </div>
                <div className="border  p-1 w-[120px] text-center">
                  {data?.trdate}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-4 -mt-[20px]">
          <div className="flex my-1">
            <div className="w-[25%]">Purpose</div>
            <div className="w-[75%]">: {data?.purpose}</div>
          </div>
          <div className="flex my-1">
            <div className="w-[25%]">Destination</div>
            <div className="w-[75%]">: {data?.destination}</div>
          </div>
          <div className="flex my-1">
            <div className="w-[25%]">Authorized Passenger(s)</div>
            <div className="w-[75%]">: {data?.passenger}</div>
          </div>

          <table className="table border w-full text-center my-4">
            <thead className=" bg-gray-200">
              <td>DEPARTMENT</td>
              <td>DEPARTURE</td>
            </thead>
            <tbody>
              <td>{data?.department}</td>
              <td>{data?.traveldate}</td>
            </tbody>
          </table>

          <div className="flex justify-between text-center my-2">
            <div>
              <div className="p-4 font-bold">Requested By</div>
              <div className="font-bold">{data?.reqBy}</div>
              <div className="text-xs">position</div>
            </div>
            <div>
              <div className="p-4 font-bold">Department Head</div>
              <div className="font-bold">{data?.deptHead}</div>
              <div className="text-xs">position</div>
            </div>
            <div>
              <div className="p-4 font-bold">Approved By</div>
              <div className="font-bold">{data?.receivedBy}</div>
              <div className="text-xs">position</div>
            </div>
          </div>

          <div className="w-full my-4">
            <div className="bg-gray-200 text-center">
              ADMINISTRATION ACTION/REMARKS
            </div>
            <div className="grid grid-cols-3 gap-2 my-2">
              <div>
                <input type="checkbox" name="color-coding" id="" />
                <label htmlFor="color-coding">
                  Unit under color/plate coding
                </label>
              </div>
              <div>
                <input type="checkbox" name="approve-sched-trip" id="" />
                <label htmlFor="approve-sched-trip">
                  Unit under approved scheduled trip
                </label>
              </div>
              <div>
                <input type="checkbox" name="preventive-maintenance" id="" />
                <label htmlFor="preventive-maintenance">
                  Unit under preventive maintenance
                </label>
              </div>
              <div>
                <input type="checkbox" name="repair" id="" />
                <label htmlFor="repair">Unit under repair</label>
              </div>
              <div>
                <input type="checkbox" name="no-driver" id="" />
                <label htmlFor="no-driver">
                  No Available Driver (Sl, VL, OB)
                </label>
              </div>
              <div>
                <input type="checkbox" name="others" id="" />
                <label htmlFor="others">Others</label>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-dashed border-b-black w-full my-4" />

        {/* Second half */}

        <div className="flex">
          <div className="w-[10%] bg-gray-400"></div>
          <div className="w-[90%] bg-gray-200 indent-4 py-1">
            <h1 className="font-bold text-md">TRAVEL REQUEST</h1>
          </div>
        </div>

        <div className="flex justify-between px-4">
          <div className="w-[200px] -mt-[55px]">
            <img
              src={logo[data?.Company?.trim()]}
              alt=""
              className="object-cover"
            />
          </div>
          <div className="p-5 -mt-[4px]">
            <p>{data?.BrLoc}</p>
            <div className="text-[8px]">{data?.BrAddress}</div>

            <div className="flex flex-col items-end my-2">
              <div className="flex gap-2">
                <div className="border bg-black text-white p-1 w-[50px] text-center">
                  No:
                </div>
                <div className="border  p-1 w-[120px] text-center">
                  {data?.TRid}
                </div>
              </div>
              <div className="flex gap-2">
                <div className="border bg-black text-white p-1 w-[50px] text-center">
                  Date:
                </div>
                <div className="border  p-1 w-[120px] text-center">
                  {data?.trdate}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-4 -mt-[20px]">
          <div className="flex my-1">
            <div className="w-[25%]">Purpose</div>
            <div className="w-[75%]">: {data?.purpose}</div>
          </div>
          <div className="flex my-1">
            <div className="w-[25%]">Destination</div>
            <div className="w-[75%]">: {data?.destination}</div>
          </div>
          <div className="flex my-1">
            <div className="w-[25%]">Authorized Passenger(s)</div>
            <div className="w-[75%]">: {data?.passenger}</div>
          </div>

          <table className="table border w-full text-center my-4">
            <thead className=" bg-gray-200">
              <td>DEPARTMENT</td>
              <td>DEPARTURE</td>
            </thead>
            <tbody>
              <td>{data?.department}</td>
              <td>{data?.traveldate}</td>
            </tbody>
          </table>

          <div className="flex justify-between text-center my-2">
            <div>
              <div className="p-4 font-bold">Requested By</div>
              <div className="font-bold">{data?.reqBy}</div>
              <div className="text-xs">position</div>
            </div>
            <div>
              <div className="p-4 font-bold">Department Head</div>
              <div className="font-bold">{data?.deptHead}</div>
              <div className="text-xs">position</div>
            </div>
            <div>
              <div className="p-4 font-bold">Approved By</div>
              <div className="font-bold">{data?.receivedBy}</div>
              <div className="text-xs">position</div>
            </div>
          </div>

          <div className="w-full my-4">
            <div className="bg-gray-200 text-center">
              ADMINISTRATION ACTION/REMARKS
            </div>
            <div className="grid grid-cols-3 gap-2 my-2">
              <div>
                <input type="checkbox" name="color-coding" id="" />
                <label htmlFor="color-coding">
                  Unit under color/plate coding
                </label>
              </div>
              <div>
                <input type="checkbox" name="approve-sched-trip" id="" />
                <label htmlFor="approve-sched-trip">
                  Unit under approved scheduled trip
                </label>
              </div>
              <div>
                <input type="checkbox" name="preventive-maintenance" id="" />
                <label htmlFor="preventive-maintenance">
                  Unit under preventive maintenance
                </label>
              </div>
              <div>
                <input type="checkbox" name="repair" id="" />
                <label htmlFor="repair">Unit under repair</label>
              </div>
              <div>
                <input type="checkbox" name="no-driver" id="" />
                <label htmlFor="no-driver">
                  No Available Driver (Sl, VL, OB)
                </label>
              </div>
              <div>
                <input type="checkbox" name="others" id="" />
                <label htmlFor="others">Others</label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
});

export default Print;
