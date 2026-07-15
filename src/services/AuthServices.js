import { instance } from "../lib/axios";
import requests from "../Requests";
import { userActions } from "../store/user";
import { toast } from "react-toastify";
import { usePostLoginMutation } from "./LoginSlice";

export const signInUser = async (data, dispatch, navigate) => {
  const csrf = await instance.get(requests.requestCsrf);
  const { data: resdata } = await instance.post(requests.requestLogin, data);
  if (resdata.status == 401) {
    toast.error(`Bad Credentials!`);
    console.log(resdata.status);
    return;
  }

  dispatch(userActions.initUser(resdata));
  navigate("/");

  localStorage.setItem("empId", JSON.stringify(resdata?.user?.EmpID));
  localStorage.setItem("token", JSON.stringify(resdata?.token));
};

export const logOutUser = async (token, dispatch, navigate) => {
  const csrf = await instance.get(requests.requestCsrf);
  const response = await instance.post(
    requests.requestLogout,
    {},
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  localStorage.clear();

  dispatch(userActions.userDestroy());
  navigate("/login");
};

export const checkAutoLogin = (dispatch, navigate) => {
  const user = localStorage.getItem("empId");
  const token = localStorage.getItem("token");

  if (!token || !user) {
    dispatch(userActions.userDestroy());
    return;
  }

  confirmedLoggedIn(dispatch, navigate);
};

export const confirmedLoggedIn = async (dispatch, navigate) => {
  const user = localStorage.getItem("empId");
  const token = localStorage.getItem("token");

  const response = await instance.get(`${requests.singleEmployee}/${user}`);
  dispatch(
    userActions.initUser({ user: response.data, token: JSON.parse(token) }),
  );

  const usernameResponse = await instance.get(
    `${requests.requestUsername}/${user}`,
  );
  dispatch(userActions.initUsername({ username: usernameResponse.data }));
};

export const rememberIpAddress = async () => {
  const response = await instance.post(`/api/remember`);
  return response.data;
};

export const fetchUsername = async (id) => {
  const response = await instance.get(`/api/username/${id}`);
  return response.data;
};
