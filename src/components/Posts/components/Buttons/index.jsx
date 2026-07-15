import React from "react";
import ButtonReactions from "./ButtonReactions";
import ButtonComments from "./ButtonComments";

const Buttons = ({
  post_id,
  reaction,
  id: comment_id,
  user,
  reactionCount,
  commentCount,
  postData,
  singlePost,
  type,
  handleOpenComment,
}) => {
  return (
    <>
      <div
        className={`flex justify-around items-center mt-3 ${
          singlePost && "border-y py-1 dark:border-dark"
        }`}
      >
        {type != "comment" && (
          <ButtonComments
            count={commentCount}
            postData={postData}
            handleOpenComment={handleOpenComment}
            singlePost={singlePost}
          />
        )}

        <ButtonReactions
          count={reactionCount}
          reactionInfo={reaction}
          post_id={post_id}
          comment_id={comment_id}
          user={user}
          type={type}
        />
      </div>
    </>
  );
};

export default Buttons;
