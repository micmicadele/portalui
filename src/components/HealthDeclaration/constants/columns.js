import moment from "moment/moment";

export const choices = [
  { value: "Cough", label: "Cough" },
  { value: "Colds", label: "Colds" },
  { value: "SoreThroat", label: "Sore Throat" },
  { value: "ShortnessofBreath", label: "Shortness of Breath" },
  { value: "Diarrhea", label: "Diarrhea" },
  { value: "LossofSmell", label: "Loss of Smell" },
  { value: "LossofTaste", label: "Loss of Taste" },
  { value: "Chills", label: "Chills" },
];

export const intial_data = {
  Empid: localStorage.getItem("empId"),
  TrDate: moment().format("YYYY-MM-DD"),
  Cough: 0,
  Colds: 0,
  SoreThroat: 0,
  ShortnessofBreath: 0,
  Diarrhea: 0,
  LossofSmell: 0,
  LossofTaste: 0,
  Chills: 0,
  Temperature: 0,
  ConfirmedCorrect: 1,
};
