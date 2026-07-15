import HomeTour from "@components/HomeTour";
import { usePostOnBoardingMutation } from "@components/HomeTour/services/OnboardingSlice";
import { useSelector } from "react-redux";

export const getStep = (close) => {
  const [updateOnBoarding] = usePostOnBoardingMutation();
  const { user } = useSelector((state) => state.user);
  const handleCloseTour = () => {
    const data = {
      type: "admin",
      empid: user?.EmpID,
    };
    updateOnBoarding(data);
    close();
  };
  const adminSteps = [
    {
      selector: '[data-tut="Vehicle Request"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This is allows user to view and file vehicle request.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="CCTV Request Form"]',
      content: (
        <HomeTour lastpage="true">
          This is allows user to file CCTV Request.
        </HomeTour>
      ),
    },
  ];
  return { adminSteps };
};
