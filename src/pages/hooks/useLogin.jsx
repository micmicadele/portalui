import { usePostLoginMutation } from "@services/LoginSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { userActions } from "@store/user";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const useLogin = () => {
  const [postLogin] = usePostLoginMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const signInUser = async (formdata) => {
    const response = await postLogin(formdata);
    if ("errors" in response || "error" in response) {
      const { data } = response.errors ?? response.error;
      let message = data?.message;
      if ("empId" in data.errors) message = data.errors.empId[0];
      else if ("password" in data.errors) message = data.errors.password[0];

      return toast.error(message);
    }

    const { data } = response;

    if (data?.status == 401) {
      return toast.error(data?.message);
    }
    if (data?.status == 201) {
      dispatch(userActions.initUser(data));
      navigate("/");
      localStorage.setItem("empId", JSON.stringify(data?.user?.EmpID));
      localStorage.setItem("token", JSON.stringify(data?.token));
    }
  };

  return { signInUser };
};

export default useLogin;
