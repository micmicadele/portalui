import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const CircularProgress = ({ maxCharacter, currentChar, remainingChar }) => {
  const isExceeded = currentChar > maxCharacter;
  const threeFourths = Math.ceil(maxCharacter * 0.75);

  return (
    <div className={`w-[30px] h-[30px] ${!currentChar && "hidden"}`}>
      <CircularProgressbar
        value={currentChar}
        maxValue={maxCharacter}
        text={currentChar >= threeFourths ? remainingChar : ""}
        styles={buildStyles({
          strokeLinecap: "butt",
          textSize: "37px",
          pathTransitionDuration: 0.5,
          textColor: `${isExceeded ? "red" : "black"} `,
          trailColor: "#d6d6d6",
          backgroundColor: "inherit",
          pathColor: `${isExceeded ? "red" : "#22c55e"}`,
        })}
      />
    </div>
  );
};

export default CircularProgress;
