import logo from "@assets/logo/logo.jpg";
import Row from "./Row";
import moment from "moment";
const PrintPage = ({ reference, data }) => {
  const currentDate = moment().format("MMMM DD, Y");
  if (data.length != 0) {
    return (
      <>
        <div ref={reference} className="px-[40px] text-xs mt-5">
          <div className="flex">
            <div className="w-[10%]">
              <div>&nbsp;</div>
            </div>
            <div className="w-[90%] indent-4 py-1">
              <div className="text-lg font-bold">{data.other.BusName}</div>
              <div className="text-2xs">{data.other.BrAddress}</div>
            </div>
          </div>
          <div className="flex">
            <div className="w-[10%] bg-gray-400">
              <div>&nbsp;</div>
            </div>
            <div className="w-[90%] indent-4 py-1 bg-gray-200 font-bold">
              EMPLOYEE'S LOAN LEDGER
            </div>
          </div>

          <div className="absolute top-7 left-14 border-black w-16 h-20">
            &nbsp;
            <img src={logo} alt="Logo" />
          </div>

          <div className="flex flex-row-reverse">
            <div className="flex text-right flex-col w-[60%]">
              <div className="text-2xl font-bold">
                Record No.&nbsp;{data.other.LoanID}
              </div>
              <div className="text-xs">As of {currentDate}</div>
            </div>
          </div>

          <div className="font-bold">EMPLOYEE INFORMATION</div>
          <div>{".".repeat(232)}</div>

          <table>
            <tr>
              <td className="w-24">Name</td>
              <td>:&nbsp;</td>
              <td>{data.other.empname}</td>
            </tr>
            <tr>
              <td className="w-24">ID#</td>
              <td>:&nbsp;</td>
              <td>{data.other.empid}</td>
            </tr>
            <tr>
              <td className="w-24">Pay Freq.</td>
              <td>:&nbsp;</td>
              <td>{data.other.payfreq}</td>
            </tr>
          </table>

          <div className="font-bold mt-4">LOAN DETAILS</div>
          <div>{".".repeat(232)}</div>

          <table className="text-2xs">
            <tr>
              <td className="w-40">Description</td>
              <td>:&nbsp;</td>
              <td className="w-72">{data.other.Descript}</td>
              <td className="w-48">Term</td>
              <td>:&nbsp;</td>
              <td className="w-56">{data.other.Terms}&nbsp;Months</td>
            </tr>
            <tr>
              <td className="w-40">Date</td>
              <td>:&nbsp;</td>
              <td className="w-72">{data.other.LDate}</td>
              <td className="w-48">Monthly Installment Amount</td>
              <td>:&nbsp;</td>
              <td className="w-56">{data.other.LoanDue}</td>
            </tr>
            <tr>
              <td className="w-40">Loan Amount</td>
              <td>:&nbsp;</td>
              <td className="w-72">{data.other.totalln}</td>
              <td className="w-48">Reference</td>
              <td>:&nbsp;</td>
              <td className="w-56">{data.other.RefNo}</td>
            </tr>
            <tr>
              <td className="w-40">Interest / Other Charges</td>
              <td>:&nbsp;</td>
              <td className="w-72">{data.other.interest}</td>
            </tr>
          </table>

          <table className="border border-black text-2xs border-collapse w-full table-auto mt-2">
            <thead>
              <tr>
                <th
                  colSpan="6"
                  className="h-10 text-center bg-gray-200 w-full border-2 border-black"
                >
                  PAYMENT DETAILS
                </th>
              </tr>
              <tr className="bg-gray-200 h-8">
                <th width="108" className="border-2 border-black">
                  Date
                </th>
                <th width="230" className="border-2 border-black">
                  Reference
                </th>
                <th width="100" className="border-2 border-black">
                  Amount
                </th>
                <th width="100" className="border-2 border-black">
                  Principal
                </th>
                <th width="100" className="border-2 border-black">
                  Interest
                </th>
                <th width="100" className="border-2 border-black">
                  Balance
                </th>
              </tr>
            </thead>
          </table>
          <table>
            <tbody className="text-2xs px-2">
              {data?.list?.map((x, index) => (
                <Row {...x} key={index} />
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  }
};

export default PrintPage;
