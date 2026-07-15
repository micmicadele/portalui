import HomeTour from "@components/HomeTour";
import { usePostOnBoardingMutation } from "@components/HomeTour/services/OnboardingSlice";
import { useSelector } from "react-redux";

export const getStep = (close) => {
  const [updateOnBoarding] = usePostOnBoardingMutation();
  const { user } = useSelector((state) => state.user);
  const handleCloseTour = () => {
    const data = {
      type: "application",
      empid: user?.EmpID,
    };
    updateOnBoarding(data);
    close();
  };
  const applicationSteps = [
    {
      selector: '[data-tut="HR Filing Request"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This is allows user to file leaves, offical business trips and lunch,
          overtime and work from home.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="Time Logs"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This is allows user to check user's time log.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="Time Adjustment"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This is allows user to file for time adjusments.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="Payroll Adjustment"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This is allows user to file for payroll adjusments.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="Payslip"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This is allows user to check the user's payslip.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="Loans Ledger"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This is allows user to file and check user's loans.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="Advances"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This is allows user to file and check user's advances.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="Scheduled Leave"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This is allows user to file and check user's scheduled leave.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="Certificate Of Employment"]',
      content: (
        <HomeTour lastpage="true">
          This is allows user to file and check user's certificate Of
          employment.
        </HomeTour>
      ),
    },
  ];

  return { applicationSteps };
};
