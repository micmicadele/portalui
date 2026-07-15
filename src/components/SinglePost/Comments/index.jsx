import {
  useGetSingleCommentQuery,
  useGetSinglePostQuery,
} from "@components/MyPost/services/postSlice";
import Post from "@components/Posts";
import React from "react";

const Comments = ({ post_id }) => {
  const { data, isLoading, isError } = useGetSingleCommentQuery(post_id);
  return (
    <div className="">
      {data?.map((post, index) => (
        <Post {...post} type="comment" key={index} />
      ))}
    </div>
  );
};

export default Comments;
