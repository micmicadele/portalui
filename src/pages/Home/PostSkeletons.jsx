import React from "react";
import PostSkeleton from "./PostSkeleton";

const PostSkeletons = () => {
  const renderSkeletonPost = 10;

  return (
    <>
      {Array.from(Array(renderSkeletonPost)).map((_, i) => (
        <PostSkeleton key={i} />
      ))}
    </>
  );
};

export default PostSkeletons;
