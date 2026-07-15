import { useGetProfileInfoQuery } from "@components/MyPost/services/postSlice";
import useToggle from "@hooks/useToggle";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const useProfile = () => {
  const user = useSelector((state) => state.user);
  const { username } = useParams();
  const { data, isLoading, isError, isSuccess, error } =
    useGetProfileInfoQuery(username);
  const sameUser = user?.username === data?.username;

  return { isLoading, isSuccess, isError, error, data, sameUser };
};

export default useProfile;
