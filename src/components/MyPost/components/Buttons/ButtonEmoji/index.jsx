import React, { useEffect } from "react";
import PropTypes from "prop-types";
import EmojiPicker from "emoji-picker-react";
import SentimentSatisfiedAltIcon from "@mui/icons-material/SentimentSatisfiedAlt";
import { useRef } from "react";

//https://stackoverflow.com/questions/32553158/detect-click-outside-react-component
const ButtonEmoji = ({ isEmojiOpen, onEmojiClick, toggleEmojiOpen }) => {
  const emojiContainerRef = useRef();
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        emojiContainerRef.current &&
        !emojiContainerRef.current.contains(e.target)
      ) {
        toggleEmojiOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [emojiContainerRef]);

  return (
    <div className="relative">
      <button
        type="button"
        className="text-green-500 px-2 py-2 rounded-full active:bg-accent-light duration-100"
        onClick={() => toggleEmojiOpen()}
      >
        <SentimentSatisfiedAltIcon sx={{ color: "inherit" }} />
      </button>
      <div
        className={`absolute left-3  z-[200] ${
          !isEmojiOpen ? "hidden" : "block"
        }`}
        ref={emojiContainerRef}
      >
        <EmojiPicker
          onEmojiClick={onEmojiClick}
          height={450}
          autoFocusSearch={true}
        />
      </div>
    </div>
  );
};

ButtonEmoji.propTypes = {
  isEmojiOpen: PropTypes.bool,
  onEmojiClick: PropTypes.func,
  toggleEmojiOpen: PropTypes.func,
};

export default ButtonEmoji;
