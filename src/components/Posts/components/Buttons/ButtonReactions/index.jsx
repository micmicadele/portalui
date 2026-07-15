import React, { useState } from "react";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import { Emoji } from "emoji-picker-react";
import { firstNameOnly, NormalizeText } from "@utils/NormalizeText";
import {
  useAddReactionMutation,
  useDeleteReactionMutation,
} from "@components/MyPost/services/postSlice";
import { useEffect } from "react";
import { convertReactionToEmoji, reactionValue } from "../../../util";

const ButtonReactions = ({ post_id, user, count, reactionInfo, type = "" }) => {
  const [reaction, setReaction] = useState("2764-fe0f");
  const [isChosen, setIsChosen] = useState(false);
  const [isHover, setIsHover] = useState(false);
  const [reactionId, setReactionId] = useState("");
  const emp_id = user?.EmpID;
  const [addReaction, { data: addReactionData }] = useAddReactionMutation();
  const [deleteReaction, { data: deleteReactionData, error }] =
    useDeleteReactionMutation();

  useEffect(() => {
    if (reactionInfo?.length > 0) {
      const [isMeReacted] = reactionInfo.filter((x) => +x.emp_id === +emp_id);
      if (isMeReacted) {
        setIsChosen(true);
        setReaction(convertReactionToEmoji(isMeReacted.type));
        setReactionId(isMeReacted.id);
      } else {
        setIsChosen(false);
        setReaction("2764-fe0f");
      }
    } else {
      setIsChosen(false);
      setReaction("2764-fe0f");
    }
  }, [reactionInfo]);

  const renderReaction = (emoji) => {
    setReaction(emoji);
    setIsChosen(true);
    const data = {
      post_id,
      reaction: reactionValue(emoji),
      reacted_by: `${firstNameOnly(NormalizeText(user?.Fname))} ${NormalizeText(
        user?.Lname,
      )}`,
      emp_id,
      type,
    };

    if (type === "comment") {
      delete data.post_id;
      data.comment_id = post_id;
    }

    addReaction(data);
  };
  const handleReactionChange = async (e) => {
    const emojiValue = e.target.parentNode.getAttribute("value");
    setIsHover(false);
    renderReaction(emojiValue);
  };

  const handleResetReaction = () => {
    if (isChosen) deleteReaction(reactionId);
    else renderReaction("2764-fe0f");
  };

  return (
    <>
      <div className="relative group">
        <div
          className="cta-button flex items-center text-xs gap-2 cursor-pointer  active:text-red-400 hover:text-red-400 hover:bg-gray-300 p-1 duration-250 rounded-full group-hover:bg-gray-300"
          onClick={handleResetReaction}
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
        >
          {!isChosen && (
            <FavoriteBorderOutlinedIcon
              sx={{ fontSize: "15px" }}
              className="cta-button"
            />
          )}
          {isChosen && (
            <Emoji
              unified={reaction}
              size="17"
              value="1f44d"
              className="cta-button"
            />
          )}
          <p className={`${isChosen && "text-red-400 font-bold"} cta-button`}>
            {count}
          </p>
        </div>

        <div
          className={`cta-button absolute ${
            !isHover ? "hidden" : "flex"
          }  bg-gray-200 items-center justify-around -top-[33px] rounded-full w-[200px] py-1`}
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
        >
          <div
            className="hover:scale-150 duration-200"
            value="2764-fe0f"
            onClick={handleReactionChange}
          >
            <Emoji unified="2764-fe0f" size="25" />
          </div>
          <div
            className="hover:scale-[1.15] duration-200"
            value="1f44d"
            onClick={handleReactionChange}
          >
            <Emoji unified="1f44d" size="25" value="1f44d" />
          </div>

          <div
            className="hover:scale-150 duration-200"
            value="1f606"
            onClick={handleReactionChange}
          >
            <Emoji unified="1f606" size="25" />
          </div>
          <div
            className="hover:scale-150 duration-200"
            value="1f62f"
            onClick={handleReactionChange}
          >
            <Emoji unified="1f62f" size="25" />
          </div>
          <div
            className="hover:scale-150 duration-200"
            value="1f622"
            onClick={handleReactionChange}
          >
            <Emoji unified="1f622" size="25" />
          </div>
        </div>
      </div>
    </>
  );
};

export default ButtonReactions;
