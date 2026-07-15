import eg_logo from "@assets/logo/eg_logo.png";
import moment from "moment/moment";
import { useSelector } from "react-redux";

const Printing = ({ reference, data }) => {
  const { user } = useSelector((state) => state.user);
  document.title = "TIME ADJUSTMENT FORM";
  return (
    <div className="px-[40px] text-xs" ref={reference}>
      <header>
        <div className="flex">
          <div className="w-[10%] bg-gray-400"></div>
          <div className="w-[90%] bg-gray-200 indent-4 py-1">
            <h1 className="font-bold text-md">TIME ADJUSTMENT FORM</h1>
          </div>
        </div>

        <div className="grid grid-cols-12 px-4">
          <div className="w-[200px] col-span-8 -mt-[55px] h-[135px]">
            <img src={eg_logo} className="object-cover" />
          </div>
          <div className="p-5 -mt-[4px] col-span-4 font-bold w-full text-[9px]">
            {user?.Division} <br />{" "}
            <span className="text-[8px] font-light">
              {data?.branch?.braddress}
            </span>
          </div>
        </div>

        <div className="flex px-4">
          <div className="grid grid-cols-5 w-[75%]">
            <div className="col-span-1">NAME</div>
            <div className="col-span-4">: {user?.Wname}</div>
            <div className="col-span-1">DEPARTMENT</div>
            <div className="col-span-4">: {user?.Department}</div>
            <div className="col-span-1">DIVISION</div>
            <div className="col-span-4">: {user?.Division}</div>
          </div>
          <div className="grid grid-cols-5 -mt-[10px] text-[9px] w-[25%] leading-none">
            <div className="col-span-2">Adjustment No</div>
            <div className="col-span-3">: 000{data?.adj?.adjno}</div>
            <div className="col-span-2 -mt-[13px]">Frequency No</div>
            <div className="col-span-3 -mt-[13px]">: 000{data?.freq}</div>
            <div className="col-span-2 -mt-[20px]">Request Date</div>
            <div className="col-span-3 -mt-[20px]">
              : {moment(data?.adj?.trdate).format("MMM DD, YYYY h:mm a")}
            </div>
          </div>
        </div>
      </header>

      <div className="px-6 w-full">
        <div className="bg-gray-300 border border-black font-bold text-center w-1/5 p-2">
          LOG DETAILS
        </div>
        <div className="p-4 border border-black grid grid-cols-4 justify-between">
          <div className="col-span-1">Date</div>
          <div className="col-span-3">
            : {moment(data?.adj?.trdate).format("MMM DD, YYYY")}
            <br />
            <table className="border-b border-black font-bold w-3/5 text-center">
              <td className="border-r border-black">AM IN</td>
              <td className="border-r border-black">AM OUT</td>
              <td className="border-r border-black">PM IN</td>
              <td>PM OUT</td>
            </table>
          </div>
          <div className="col-span-1">Current Log</div>
          <div className="col-span-3">
            :
            <table className="border-b border-black font-bold w-3/5 text-center inline-table">
              <td>{moment(data?.adj?.in1).format("h:mm a")}</td>
              <td>{moment(data?.adj?.out1).format("h:mm a")}</td>
              <td>{moment(data?.adj?.in2).format("h:mm a")}</td>
              <td>{moment(data?.adj?.out2).format("h:mm a")}</td>
            </table>
          </div>
          <div className="col-span-1">Correct Log</div>
          <div className="col-span-3">
            :
            <table className="border-b border-black font-bold w-3/5 text-center inline-table">
              <td>{moment(data?.adj?.edit1in).format("h:mm a")}</td>
              <td>{moment(data?.adj?.edit1out).format("h:mm a")}</td>
              <td>{moment(data?.adj?.edit2in).format("h:mm a")}</td>
              <td>{moment(data?.adj?.edit2out).format("h:mm a")}</td>
            </table>
          </div>
          <div className="col-span-1 mt-2">Reason</div>
          <div className="col-span-3 mt-2">
            <div className="border-b border-black w-full inline-block mr-2">
              :{data?.adj?.reason}
            </div>
          </div>
        </div>
      </div>

      <div className="p-4">
        <table className="w-full border border-black text-center text-[9px]">
          <thead>
            <th className="border border-black w-1/3 bg-gray-200">
              REQUESTED BY
            </th>
            <th className="border border-black w-1/3 bg-gray-200">NOTED BY</th>
            <th className="border border-black w-1/3 bg-gray-200">
              APPROVED BY
            </th>
          </thead>
          <tbody>
            <td className="border border-black align-bottom w-1/3 h-12">
              {user?.Wname}
            </td>
            <td className="border border-black align-bottom w-1/3 h-12">
              {data?.adj?.notedby}
            </td>
            <td className="border border-black align-bottom w-1/3 h-12">
              MOJICA, EVAN ROJALES
            </td>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Printing;
