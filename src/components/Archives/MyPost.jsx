import React, { useEffect, useRef, useState } from "react";
import meImg from "../../assets/me.png";
import MoreHorizOutlinedIcon from "@mui/icons-material/MoreHorizOutlined";
import ModeCommentOutlinedIcon from "@mui/icons-material/ModeCommentOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import IosShareOutlinedIcon from "@mui/icons-material/IosShareOutlined";
import EmojiPicker from "emoji-picker-react";
import SentimentSatisfiedAltIcon from "@mui/icons-material/SentimentSatisfiedAlt";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import CreateOutlinedIcon from "@mui/icons-material/CreateOutlined";
import useToggle from "@hooks/useToggle";

const MyPost = () => {
  const [start, setStart] = useToggle(false);
  const [openEmoji, setOpenEmoji] = useToggle(false);
  const captionRef = useRef();

  const maxCharacter = 10;

  const checkMaxCharacter = () => {
    const textLength = captionRef.current.innerText?.length;
    // console.log(`remaining character: ${maxCharacter - textLength}`);
    return maxCharacter <= textLength;
  };

  const checkHasText = () => {
    return captionRef.current.innerText.length ? true : false;
  };

  const handleStart = () => {
    if (checkHasText()) {
      setStart(true);
    } else {
      setStart(false);
    }
  };

  const formValidate = () => {
    handleStart();
    const text = captionRef.current.innerText;

    if (checkMaxCharacter()) {
      const exceededText = text.substring(maxCharacter);
      alert("Exceeded Text");
    }
  };

  const handleKeyDown = (e) => {
    formValidate();
  };

  const handleEmojiPicker = (e, q) => {
    // captionRef.current.focus();
    captionRef.current.innerText = captionRef.current.innerText + e.emoji;
    formValidate();
  };

  return (
    <>
      <div className="px-4 hidden sm:flex pt-4 pb-2">
        <div className="mr-3 shrink-0">
          <img src={meImg} className="h-[50px] w-[50px] rounded-full" />
        </div>
        <div className="w-full">
          <div className="pb-10 relative">
            <div className={`text-gray-400 ${start && "hidden"} `}>
              What's in your mind?
            </div>

            <div
              className="bg-transparent  absolute top-0 w-full  outline-none"
              contentEditable
              suppressContentEditableWarning={true}
              onKeyUp={handleKeyDown}
              ref={captionRef}
            ></div>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex justify-around items-center">
              <button className="text-green-500 px-2 py-2 rounded-full active:bg-accent-light duration-100">
                <ImageOutlinedIcon sx={{ color: "inherit" }} />
              </button>
              <div className="relative">
                <button
                  className="text-green-500 px-2 py-2 rounded-full active:bg-accent-light duration-100"
                  onClick={() => setOpenEmoji()}
                >
                  <SentimentSatisfiedAltIcon sx={{ color: "inherit" }} />
                </button>
                <div
                  className={`absolute left-3 ${
                    !openEmoji ? "hidden" : "block"
                  }`}
                >
                  <EmojiPicker
                    onEmojiClick={handleEmojiPicker}
                    height={450}
                    autoFocusSearch={true}
                  />
                </div>
              </div>

              <button className="text-green-500 px-2 py-2 rounded-full active:bg-accent-light duration-100">
                <CalendarMonthIcon sx={{ color: "inherit" }} />
              </button>
            </div>
            <button className="btn-primary px-5 py-1">Post</button>
          </div>
        </div>
      </div>
      <button className="btn-primary  fixed bottom-20 right-5 p-3.5  z-index sm:hidden">
        <CreateOutlinedIcon sx={{ color: "white", fontSize: 30 }} />
      </button>
    </>
  );
};

export default MyPost;
