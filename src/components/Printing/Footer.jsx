import moment from "moment/moment";
import { DateFormatSlash } from "@pages/Applications/Components/Modal/ModalTimeLogs/utils";

const rundate = moment().format("LLL");

const FooterPrinting = ({ report_title, date_from, date_to, curr_page }) => {
  const page_info = <span>Page: {curr_page}</span>;
  let report_info = (
    <span>
      Web console | Rundate: {rundate} | {report_title}
    </span>
  );
  if (date_from != "") {
    const from = moment(date_from).format("LL");
    const to = moment(date_to).format("LL");
    report_info = (
      <span>
        Web console | Rundate: {rundate} | {report_title} |{" "}
        {DateFormatSlash(from)} to {to}
      </span>
    );
  }
  return (
    <div className="flex flex-1 justify-between bottom-0 fixed -h-2 text-[9px]">
      {report_info} {page_info}
    </div>
  );
};

export default FooterPrinting;
