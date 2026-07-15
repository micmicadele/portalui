import { convertReactionToEmoji } from "@components/Posts/util";
import { Emoji } from "emoji-picker-react";
import React from "react";

const Reactions = ({ reactionData }) => {
  if (reactionData === undefined) return;
  const reactions = {
    heart: 0,
    like: 0,
    laugh: 0,
    cry: 0,
    wow: 0,
  };
  reactionData.forEach((reaction) => {
    if (reaction.type === "Heart") reactions.heart++;
    else if (reaction.type === "Like") reactions.like++;
    else if (reaction.type === "Laugh") reactions.laugh++;
    else if (reaction.type === "Cry") reactions.cry++;
    else if (reaction.type === "Wow") reactions.wow++;
  });
  const arrayReactions = Object.entries(reactions).sort((x, z) => z[1] - x[1]);

  const reactionContent = arrayReactions.map(
    (x, index) =>
      index <= 2 &&
      x[1] != 0 && (
        <Emoji unified={convertReactionToEmoji(x[0])} size="15" key={index} />
      )
  );

  let reactedContent = "";
  if (reactionData.length === 1) {
    reactedContent = <span>{reactionData[0].reacted_by}</span>;
  } else if (reactionData.length === 2) {
    reactedContent = (
      <span>
        {reactionData[0].reacted_by} and {reactionData[1].reacted_by}
      </span>
    );
  } else {
    reactedContent = (
      <span>
        {reactionData[0].reacted_by}, {reactionData[1].reacted_by}, and{" "}
        {reactionData.length - 2} others
      </span>
    );
  }

  return (
    <>
      <div className="mt-2 flex gap-2 items-center">
        <div className="flex items-center">{reactionContent}</div>
        <div>
          <div className="text-gray-500 text-[11px] hover:underline">
            {reactedContent}
          </div>
        </div>
      </div>
    </>
  );
};

export default Reactions;
