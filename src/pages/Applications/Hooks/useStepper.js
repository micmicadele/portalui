import React, { useState } from "react";

const useStepper = () => {
  const [mode, setMode] = useState("");

  const handleBack = () => {
    setMode("");
  };

  const handleExtractButton = () => {
    setMode("Extract");
  };

  const props = {
    mode,
    handleBack,
    handleExtractButton,
  };
  return {
    mode,
    handleBack,
    handleExtractButton,
    props,
  };
};

export default useStepper;
