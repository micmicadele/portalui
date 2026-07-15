import useToggle from "@hooks/useToggle";
import { useEffect, useRef, useState } from "react";
import useAutosizeTextArea from "./useAutosizeTextArea";

const useMyPost = () => {
  const maxCharacter = 5000;

  const initialCharacterState = {
    currentChar: 0,
    remainingChar: maxCharacter,
  };

  const [message, setMessage] = useState("");
  const [formIsValid, setFormIsValid] = useToggle(true);
  const [value, setValue] = useState("");
  const [start, setStart] = useToggle(false);
  const [characterState, setCharacterState] = useState(initialCharacterState);
  const captionRef = useRef();
  useAutosizeTextArea(captionRef.current, value);

  useEffect(() => {
    captionRef.current.focus();
  }, []);

  const checkMaxCharacter = () => {
    const textLength = captionRef.current.value?.length;
    const remainingText = maxCharacter - textLength;

    setCharacterState({
      currentChar: textLength,
      remainingChar: remainingText,
    });

    return maxCharacter < textLength;
  };

  const checkHasText = () => (captionRef.current.value.length ? true : false);

  const handleStart = () => {
    if (checkHasText()) {
      setStart(true);
      setFormIsValid(true);
    } else {
      setStart(false);
      setFormIsValid(false);
    }
  };

  const formValidate = () => {
    // handleStart();
    const text = captionRef.current.value;

    if (checkMaxCharacter() || text?.length <= 0) {
      setFormIsValid(false);
      return;
    }

    setFormIsValid(true);
  };

  const handleKeyUp = (e) => {
    setValue(e.target?.value);
    setMessage(captionRef.current.value);
    formValidate();
  };

  const handleEmojiPicker = (e, q) => {
    const cursor = captionRef.current.selectionStart;
    const postMessage = captionRef.current.value;

    const text =
      postMessage.slice(0, cursor) + e.emoji + postMessage.slice(cursor);
    captionRef.current.value = text;

    captionRef.current.value = text;

    captionRef.current.focus();

    const newCursor = cursor + e.emoji.length;
    captionRef.current.setSelectionRange(newCursor, newCursor);

    setMessage(text);
    formValidate();
  };

  const resetPost = () => {
    captionRef.current.value = "";
    setStart(false);
    setCharacterState(initialCharacterState);
  };

  return {
    formIsValid,
    start,
    message,
    maxCharacter,
    characterState,
    captionRef,
    handleKeyUp,
    handleEmojiPicker,
    resetPost,
  };
};

export default useMyPost;
