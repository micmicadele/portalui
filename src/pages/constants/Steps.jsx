import HomeTour from "@components/HomeTour";
import { usePostOnBoardingMutation } from "@components/HomeTour/services/OnboardingSlice";
import { useSelector } from "react-redux";

export const getStep = (close) => {
  const [updateOnBoarding] = usePostOnBoardingMutation();
  const { user } = useSelector((state) => state.user);
  const handleCloseTour = () => {
    const data = {
      type: "home",
      empid: user?.EmpID,
    };
    updateOnBoarding(data);
    close();
  };

  const Steps = [
    {
      selector: '[data-tut="Navigations"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This is the menu that used to go to different pages.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="Notifications"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This allows users to view notification regardings certain actions
          within the system.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="Profile"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This allows user to view and edit user;s profile details.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="Applications"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This features is for filing different applications.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="Programs"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This feature allowed user to access other installed web application.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="server-time"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This shows the current time used by our server.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="user-log"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This show the logs that the user have for today.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="user-leave"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This show the available leave that the user have.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="celebrants"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This show the upcoming, current and lastest celebrants.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="my-post"]',
      content: (
        <HomeTour lastpage="true">
          This allows user to post messages that will be visible to other users.
        </HomeTour>
      ),
    },
  ];

  return { Steps };
};
