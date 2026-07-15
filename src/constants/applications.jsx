import ContentPasteIcon from "@mui/icons-material/ContentPaste";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import RunningWithErrorsIcon from "@mui/icons-material/RunningWithErrors";
import TimeToLeaveIcon from "@mui/icons-material/TimeToLeave";
import VideocamIcon from "@mui/icons-material/Videocam";
import RequestQuoteIcon from "@mui/icons-material/RequestQuote";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
const applications = [
  {
    id: 1,
    name: "HR Filing Request",
    icon: <ContentPasteIcon />,
  },
  {
    id: 2,
    name: "Time Logs",
    icon: <PendingActionsIcon />,
  },
  {
    id: 3,
    name: "Time Adjustment",
    icon: <RunningWithErrorsIcon />,
  },
  {
    id: 4,
    name: "Payroll Adjustment",
    icon: <RequestQuoteIcon />,
  },
  {
    id: 5,
    name: "Payslip",
    icon: <ReceiptLongIcon />,
  },
  {
    id: 6,
    name: "Loans Ledger",
    icon: <ContentCopyIcon />,
  },
  {
    id: 7,
    name: "Advances",
    icon: <ContentCopyIcon />,
  },
  {
    id: 8,
    name: "Travel Request",
    icon: <TimeToLeaveIcon />,
  },
  {
    id: 9,
    name: "CCTV Footage Request",
    icon: <VideocamIcon />,
  },
  {
    id: 10,
    name: "Scheduled Leave",
  },
  {
    id: 11,
    name: "Certificate Of Employment",
  },
];

export default applications;
