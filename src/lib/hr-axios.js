import axios from "axios";

export const hrApi = axios.create({
  //   withCredentials: true,
  baseURL: "http://10.128.0.177:9000/hr-rest-api/api",
});

axios.defaults.headers.post["Authorization"] = `Bearer ${localStorage.getItem(
  "token",
)}`;

axios.defaults.headers.common = {
  "Access-Control-Allow-Origin": "*",
};
