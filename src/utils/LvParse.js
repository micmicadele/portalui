export const LvParse = (type) => {
  switch (type.trim()) {
    case "SL":
      return "Sick Leave";
    case "VL":
      return "Vacation Leave";
    case "EL":
      return "Emergency Leave";
    case "BL":
      return "Bereavement Leave";
    case "ML":
      return "Maternity Leave";
    case "PL":
      return "Paternity Leave";
    case "MCL":
      return "Magna Carta Leave";
    case "SPL":
      return "Solo Parent Leave";
  }
};
