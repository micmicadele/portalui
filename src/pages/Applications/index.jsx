import React, { useEffect } from "react";
import Header from "./Components/Header";
import List from "./Components/List";
import Tour from "reactour";
import { getStep } from "@pages/constants/applicationSteps";
import useTour from "@pages/hooks/useTour";
import LastButton from "@components/HomeTour/LastButton";
import {
  useGetOnBoardingQuery,
  usePostOnBoardingMutation,
} from "@components/HomeTour/services/OnboardingSlice";
import { useSelector } from "react-redux";

const Applications = () => {
  const {
    tourActive,
    handleCloseTour,
    handleOpenTour,
    disableBody,
    enableBody,
  } = useTour();
  const { applicationSteps } = getStep(handleCloseTour);
  const { user } = useSelector((state) => state.user);
  const { data, isLoading } = useGetOnBoardingQuery(user?.EmpID, { skip: !user?.EmpID });
  const [updateOnBoarding] = usePostOnBoardingMutation();
  const handleFinishedTour = () => {
    const formData = {
      type: "application",
      empid: user?.EmpID,
    };
    updateOnBoarding(formData);
  };
  useEffect(() => {
    if (!isLoading) {
      if (data?.application == 0) {
        handleOpenTour();
      }
    }
  }, [data]);
  return (
    <>
      <Tour
        isOpen={tourActive}
        badgeContent={(curr, tot) => `${curr} of ${tot}`}
        closeWithMask={false}
        onRequestClose={handleCloseTour}
        rounded={5}
        className="helper"
        accentColor="#5cb7b7"
        steps={applicationSteps}
        onAfterOpen={disableBody}
        onBeforeClose={enableBody}
        showNavigation={false}
        showCloseButton={false}
        lastStepNextButton={<LastButton onClick={handleFinishedTour} />}
      />

      <Header />
      <List />
    </>
  );
};

export default Applications;
