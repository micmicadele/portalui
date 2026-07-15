import Gardens from "@assets/logo/Gardens1.png";
import Crematory from "@assets/logo/Crematory1.png";
import Chapels from "@assets/logo/Chapels1.png";
import Ventures from "@assets/logo/batven.jpg";
import Kia from "@assets/logo/kia_logo.png";
import moment from "moment";
import { DateFormatter, TimeFormatter } from "@utils/DateFormatter";

const PrintSolo = ({ reference, data }) => {
  const logo = {
    CREMATORY: Crematory,
    EGMPC: Gardens,
    KIA: Kia,
    MORTUARY: Chapels,
    VENTURES: Ventures,
  };

  const signatory_count = data?.signatory?.length;
  const signatory_table_style = { 3: "w-1/3", 4: "w-1/4", 5: "w-1/5" };
  const signatory_class = `${signatory_table_style[signatory_count]} border border-black border-collapse`;

  const signatory_header = (
    <tr className="text-center  bg-neutral-300">
      <th className={signatory_class}>REQUESTED BY</th>
      {signatory_count >= 3 && <th className={signatory_class}>NOTED BY</th>}
      {signatory_count >= 4 && (
        <th className={signatory_class}>RECOMMENDING APPROVAL</th>
      )}
      <th className={signatory_class}>APPROVED BY</th>
    </tr>
  );

  return (
    <div className="px-[40px] text-xs mt-10" ref={reference}>
      {/* UPPER LAYOUT */}
      <div className="flex">
        <div className="w-[6%] bg-neutral-400"></div>
        <div className="w-[3px]"></div>
        <div className="w-[93%] bg-neutral-200 indent-4 py-1">
          <h1 className="font-bold text-[18px]">
            CHANGE OF DAY REST APPLICATION FORM
          </h1>
        </div>
      </div>

      <div className="px-4">
        <div className="flex justify-between mt-[10px]">
          <div className="w-[200px]">
            <img
              src={logo[data?.branch?.Company.trim()]}
              className="object-cover"
            />
          </div>
          <div className="leading-none w-1/3">
            <div className="font-bold">
              {data?.branch?.BrLoc.trim().toUpperCase()}
            </div>
            <div className="text-2xs">{data?.branch?.BrAddress.trim()}</div>
          </div>
        </div>

        <div className="flex mt-3 text-sm">
          <div className="w-2/3 font-semibold leading-5">
            <div className="flex">
              <div className="w-1/5">NAME</div>
              <div className="w-4/5">
                : {data?.signatory[0]?.signname?.trim()}
              </div>
            </div>
            <div className="flex">
              <div className="w-1/5">DEPARTMENT</div>
              <div className="w-4/5">
                : {data?.signatory[0]?.department?.trim()}
              </div>
            </div>
            <div className="flex">
              <div className="w-1/5">DIVISION</div>
              <div className="w-4/5">: {data?.branch?.BrLoc.trim()}</div>
            </div>
          </div>
          <div className="w-1/3 -mt-2 flex flex-col leading-4">
            <span>DATE & TIME FILED</span>
            <span className="font-medium">
              {DateFormatter(data?.cdr.DateFiled)}
              {" - "}
              {TimeFormatter(data?.cdr.DateFiled)}
            </span>
          </div>
        </div>

        <div className="bg-neutral-300 border py-2 px-6 w-1/6 text-center border-black mt-2">
          DETAILS
        </div>

        <div className="border border-black py-4 px-14 leading-4 mt-1">
          <div className="flex">
            <div className="w-[78px] font-semibold">From</div>
            <div className="w-5/6">: {DateFormatter(data?.cdr?.Date1)}</div>
          </div>
          <div className="flex">
            <div className="w-[78px] font-semibold">To</div>
            <div className="w-5/6">: {DateFormatter(data?.cdr?.Date2)}</div>
          </div>
          <div className="flex items-center">
            <div className="w-[78px] font-semibold">Number of Days</div>
            <div className="w-5/6">: {parseInt(data?.cdr?.numdays)}</div>
          </div>
          <div className="flex">
            <div className="w-[78px] font-semibold">Reason</div>
            <div className="w-5/6">: {data?.cdr?.Reason.trim()}</div>
          </div>
        </div>

        <div className="mt-2 text-2xs">
          <table className="w-full border border-collapse">
            <thead>{signatory_header}</thead>
            <tbody>
              <tr className="h-14 py-0">
                {data?.signatory?.map((sign, index) => (
                  <>
                    <td
                      key={index}
                      className="text-center w-1/4 align-bottom border border-black border-collapse"
                    >
                      {sign.signname} <br /> {sign.position.trim()}
                    </td>
                  </>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* LOWER LAYOUT */}
      <div className="flex mt-[2rem]">
        <div className="w-[6%] bg-neutral-400"></div>
        <div className="w-[3px]"></div>
        <div className="w-[93%] bg-neutral-200 indent-4 py-1">
          <h1 className="font-bold text-[18px]">
            CHANGE OF DAY REST APPLICATION FORM
          </h1>
        </div>
      </div>

      <div className="px-4">
        <div className="flex justify-between mt-[10px]">
          <div className="w-[200px]">
            <img
              src={logo[data?.branch?.Company.trim()]}
              className="object-cover"
            />
          </div>
          <div className="leading-none w-1/3">
            <div className="font-bold">
              {data?.branch?.BrLoc.trim().toUpperCase()}
            </div>
            <div className="text-2xs">{data?.branch?.BrAddress.trim()}</div>
          </div>
        </div>

        <div className="flex mt-3 text-sm">
          <div className="w-2/3 font-semibold leading-5">
            <div className="flex">
              <div className="w-1/5">NAME</div>
              <div className="w-4/5">
                : {data?.signatory[0]?.signname?.trim()}
              </div>
            </div>
            <div className="flex">
              <div className="w-1/5">DEPARTMENT</div>
              <div className="w-4/5">
                : {data?.signatory[0]?.department?.trim()}
              </div>
            </div>
            <div className="flex">
              <div className="w-1/5">DIVISION</div>
              <div className="w-4/5">: {data?.branch?.BrLoc.trim()}</div>
            </div>
          </div>
          <div className="w-1/3 -mt-2 flex flex-col leading-4">
            <span>DATE & TIME FILED</span>
            <span className="font-medium">
              {DateFormatter(data?.cdr.DateFiled)}
              {" - "}
              {TimeFormatter(data?.cdr.DateFiled)}
            </span>
          </div>
        </div>

        <div className="border bg-neutral-300 py-2 px-6 w-1/6 text-center border-black mt-2">
          DETAILS
        </div>

        <div className="border border-black py-4 px-14 leading-4 mt-1">
          <div className="flex">
            <div className="w-[78px] font-semibold">From</div>
            <div className="w-5/6">: {DateFormatter(data?.cdr?.Date1)}</div>
          </div>
          <div className="flex">
            <div className="w-[78px] font-semibold">To</div>
            <div className="w-5/6">: {DateFormatter(data?.cdr?.Date2)}</div>
          </div>
          <div className="flex items-center">
            <div className="w-[78px] font-semibold">Number of Days</div>
            <div className="w-5/6">: {parseInt(data?.cdr?.numdays)}</div>
          </div>
          <div className="flex">
            <div className="w-[78px] font-semibold">Reason</div>
            <div className="w-5/6">: {data?.cdr?.Reason.trim()}</div>
          </div>
        </div>

        <div className="mt-2 text-2xs">
          <table className="w-full border border-collapse">
            <thead>{signatory_header}</thead>
            <tbody>
              <tr className="h-14 py-0">
                {data?.signatory?.map((sign, index) => (
                  <>
                    <td
                      key={index}
                      className="text-center w-1/4 align-bottom border border-black border-collapse"
                    >
                      {sign.signname} <br /> {sign.position.trim()}
                    </td>
                  </>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PrintSolo;
