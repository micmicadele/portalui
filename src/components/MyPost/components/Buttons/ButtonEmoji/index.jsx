import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import PropTypes from "prop-types";
import EmojiPicker from "emoji-picker-react";
import SentimentSatisfiedAltIcon from "@mui/icons-material/SentimentSatisfiedAlt";

const PICKER_HEIGHT = 450;
const PICKER_WIDTH = 350;

//https://stackoverflow.com/questions/32553158/detect-click-outside-react-component
const ButtonEmoji = ({ isEmojiOpen, onEmojiClick, toggleEmojiOpen }) => {
  const emojiContainerRef = useRef();
  const buttonRef = useRef();
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        emojiContainerRef.current &&
        !emojiContainerRef.current.contains(e.target) &&
        !buttonRef.current?.contains(e.target)
      ) {
        toggleEmojiOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [emojiContainerRef]);

  // Float the picker next to the button, on top of everything else
  useLayoutEffect(() => {
    if (!isEmojiOpen || !buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const top =
      spaceBelow >= PICKER_HEIGHT + 16
        ? rect.bottom + 8
        : Math.max(8, rect.top - PICKER_HEIGHT - 8);
    const left = Math.min(
      Math.max(8, rect.left),
      Math.max(8, window.innerWidth - PICKER_WIDTH - 8)
    );

    setPosition({ top, left });
  }, [isEmojiOpen]);

  return (
    <div className="relative">
      <button
        type="button"
        ref={buttonRef}
        className="text-green-500 px-2 py-2 rounded-full active:bg-accent-light duration-100"
        onClick={() => toggleEmojiOpen()}
      >
        <SentimentSatisfiedAltIcon sx={{ color: "inherit" }} />
      </button>
      {isEmojiOpen &&
        createPortal(
          <div
            style={{
              position: "fixed",
              top: position.top,
              left: position.left,
              zIndex: 9999,
            }}
            ref={emojiContainerRef}
          >
            <EmojiPicker
              onEmojiClick={onEmojiClick}
              height={PICKER_HEIGHT}
              width={PICKER_WIDTH}
              autoFocusSearch={true}
            />
          </div>,
          document.body
        )}
    </div>
  );
};

ButtonEmoji.propTypes = {
  isEmojiOpen: PropTypes.bool,
  onEmojiClick: PropTypes.func,
  toggleEmojiOpen: PropTypes.func,
};

export default ButtonEmoji;
