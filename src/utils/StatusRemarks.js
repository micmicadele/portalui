export const StatusRemarks = (status, remarks) => {
  let output = "";
  if (status == 0) {
    output = "Waiting for Approval";
  } else if (status == 1 || status == 2) {
    output = remarks;
  }

  return output;
};
