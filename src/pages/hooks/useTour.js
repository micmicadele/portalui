import { useRef, useState } from "react";
import { disableBodyScroll, enableBodyScroll } from "body-scroll-lock";

const useTour = () => {
  const [step, setStep] = useState(1);
  const [tourActive, setTourActive] = useState(false);
  const [showingMore, setShowingMore] = useState(true);

  const disableBody = (target) => disableBodyScroll(target);
  const enableBody = (target) => enableBodyScroll(target);

  const handleOpenTour = () => {
    setTourActive(true);
  };

  const handleSetStep = (next) => {
    setStep(next);
  };

  const handleCloseTour = () => {
    setTourActive(false);
  };

  const handleShowingMore = () => {
    setShowingMore(false);
  };

  return {
    step,
    tourActive,
    showingMore,
    handleSetStep,
    handleOpenTour,
    handleCloseTour,
    handleShowingMore,
    disableBody,
    enableBody,
  };
};

export default useTour;
