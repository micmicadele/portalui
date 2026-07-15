import { useGetSinglePostQuery } from "@components/MyPost/services/postSlice";
import Buttons from "@components/Posts/components/Buttons";
import ImageContainer from "@components/Posts/components/ImageContainer";
import Reactions from "@components/Posts/components/Reactions";
import VideoContainer from "@components/Posts/components/VideoContainer";
import PostSkeleton from "@pages/Home/PostSkeleton";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Caption from "./Caption";
import Comments from "./Comments";
import Details from "./Details";
import Header from "./Header";
import Info from "./Info";

const SinglePost = () => {
  const { post_id } = useParams();
  const { user } = useSelector((state) => state.user);

  const { data, isLoading, isSuccess } = useGetSinglePostQuery(post_id, {
    refetchOnMountOrArgChange: true,
  });

  let content = "";

  if (isLoading) {
    content = <PostSkeleton />;
  } else if (isSuccess) {
    content = (
      <>
        <div className="px-4 pt-4 pb-0  ">
          <Info {...data?.post} />
          <Caption captionData={data?.post?.caption} />
          <ImageContainer images={data?.images} />
          <VideoContainer video={data?.video} />
          <Reactions reactionData={data?.post?.reaction} />
          <Details {...data?.post} />
          <Buttons
            singlePost
            {...data?.post}
            user={user}
            postData={data?.post}
            reactionCount={data?.reactionCount}
            commentCount={data?.commentCount}
          />
        </div>
        <Comments post_id={data?.post?.post_id} />
      </>
    );
  }

  return (
    <>
      <Header />
      {content}
    </>
  );
};

export default SinglePost;
