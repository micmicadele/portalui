import axios from "axios";

export const hrApi = axios.create({
  //   withCredentials: true,
  baseURL: "http://localhost/human-resource-api/api",
});

axios.defaults.headers.post["Authorization"] = `Bearer ${localStorage.getItem(
  "token",
)}`;

axios.defaults.headers.common = {
  "Access-Control-Allow-Origin": "*",
};
