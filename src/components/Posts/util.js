export const reactionValue = (data) => {
  if (data === "2764-fe0f") return "Heart";
  else if (data === "1f44d") return "Like";
  else if (data === "1f606") return "Laugh";
  else if (data === "1f62f") return "Wow";
  else if (data === "1f622") return "Cry";
};

export const convertReactionToEmoji = (data) => {
  if (data === "Heart" || data === "heart") return "2764-fe0f";
  else if (data === "Like" || data === "like") return "1f44d";
  else if (data === "Laugh" || data === "laugh") return "1f606";
  else if (data === "Wow" || data === "wow") return "1f62f";
  else if (data === "Cry" || data === "cry") return "1f622";
};
