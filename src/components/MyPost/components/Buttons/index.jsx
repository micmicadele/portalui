import React from "react";
import ButtonUpload from "./ButtonUpload";
import ButtonEmoji from "./ButtonEmoji";
// import ButtonSchedule from "./ButtonSchedule";
import ButtonPost from "./ButtonPost";
import CircularProgress from "./CircularProgress";

const Buttons = ({
  uploadProps,
  emojiProps,
  scheduleProps,
  progressProps,
  formIsValid,
  isSaving,
  type,
}) => {
  return (
    <div className="flex justify-between items-center">
      <div className="flex justify-around items-center">
        <ButtonUpload {...uploadProps} />
        <ButtonEmoji {...emojiProps} />
        {/* <ButtonSchedule {...scheduleProps} /> */}
      </div>

      <div className="flex items-center gap-2">
        <CircularProgress {...progressProps} />
        <ButtonPost formIsValid={formIsValid} isSaving={isSaving} type={type} />
      </div>
    </div>
  );
};

export default Buttons;
