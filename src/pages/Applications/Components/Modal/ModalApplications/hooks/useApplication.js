import { hrApi } from "@lib/hr-axios";

export const useApplication = () => {
  const handleApplication = async (formdata) => {
    try {
      const { data, status } = await hrApi.post(
        `/reports/lvobotwfh-monitoring/save-manual-filing`,
        formdata,
      );

      const message = status == 400 ? data?.error : data?.message;

      return { message: message, status: status, data: data };
    } catch (e) {
      return { message: e?.response?.data?.error, status: 400, data: {} };
    }
  };

  return { handleApplication };
};
