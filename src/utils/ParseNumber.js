export const ParseNumber = (num) => {
  if (
    typeof num === undefined ||
    num === NaN ||
    num === "" ||
    num === undefined ||
    typeof num === NaN
  )
    return `0.00`;

  // let test = +num?.toFixed(2);

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "PHP",
  });

  return formatter.format(num).replace("₱", "").trim();
};
