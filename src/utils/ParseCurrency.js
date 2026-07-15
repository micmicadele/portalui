export const ParseCurrency = (str) => {
  return `₱ ${Number(str).toFixed(2)}`;
};
