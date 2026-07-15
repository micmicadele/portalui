//   if ($status==0){ $Done = "For BM APPROVAL";}
//   if ($status==1){ $Done = "For H.R APPROVAL";	}
//   if ($status==2){ $Done = "For ERM APPROVAL";	}
//   if ($status==3){ $Done = "For RSD APPROVAL";	}
//   if ($status==6){ $Done = "FINALIZED DTR ALREADY";	}
//   if ($status==7){ $Done = "DISAPPROVED";	}
//   if ($status==8){ $Done = "LATE APPROVAL";	}
export const PayrollStatus = (status) => {
  switch (+status) {
    case 0:
      return "For BM APPROVAL";
    case 1:
      return "For H.R APPROVAL";
    case 2:
      return "For ERM APPROVAL";
    case 3:
      return "For RSD APPROVAL";
    case 6:
      return "FINALIZED DTR ALREADY";
    case 7:
      return "DISAPPROVED";
    case 8:
      return "LATE APPROVAL";
  }
};
