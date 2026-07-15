import { toast } from "react-toastify";

const useToast = async (func, success, error) => {
  await toast.promise(func, {
    pending: "Please wait...",
    success: success,
    error: error,
  });
};

export default useToast;
