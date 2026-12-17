import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Footer from "@layout/Footer";
import Navbar from "@layout/Navbar";
import PageComponents from "@components/PageComponents";
import Widget from "@components/Widgets";
import Tour from "reactour";
import { getStep } from "./constants/Steps";
import LastButton from "@components/HomeTour/LastButton";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import useTour from "./hooks/useTour";
import { useLocation } from "react-router-dom";
import {
  useGetOnBoardingQuery,
  usePostOnBoardingMutation,
} from "@components/HomeTour/services/OnboardingSlice";
import { NotificationContextProvider } from "./Notification/context/NotificationContext";

const Main = () => {
  const { darkMode } = useSelector((state) => state.ui);
  const { user } = useSelector((state) => state.user);
  const { data, isLoading } = useGetOnBoardingQuery(user?.EmpID, { skip: !user?.EmpID });
  const [updateOnBoarding] = usePostOnBoardingMutation();

  const {
    tourActive,
    handleCloseTour,
    handleOpenTour,
    disableBody,
    enableBody,
  } = useTour();

  const handleFinishedTour = () => {
    const formData = {
      type: "home",
      empid: user?.EmpID,
    };
    updateOnBoarding(formData);
  };

  const location = useLocation();
  const { Steps } = getStep(handleCloseTour);

  useEffect(() => {
    if (!isLoading) {
      if (location.pathname == "/" && data?.home == 0) {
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
        steps={Steps}
        onAfterOpen={disableBody}
        onBeforeClose={enableBody}
        showNavigation={false}
        showCloseButton={false}
        lastStepNextButton={<LastButton onClick={handleFinishedTour} />}
      />
      <div className={`w-full ${darkMode && "dark"}`}>
        <ToastContainer />

        <div className="w-full dark:bg-dark">
          <div className="flex max-w-[1300px] mx-auto w-full text-[#242424] dark:text-dark">
            <NotificationContextProvider>
              <Navbar />
              <div className="flex flex-col min-h-screen max-w-[600px]  border-l border-r border-gray-50 dark:border-dark xl:mr-5">
                <div className="flex-1  sm:w-[598px] dark:bg-dark">
                  <PageComponents />
                </div>
                <Footer />
              </div>
              <div data-tut="widgets">
                <Widget />
              </div>
            </NotificationContextProvider>
          </div>
        </div>
      </div>
    </>
  );
};

export default Main;
