import React, { useState, useEffect } from "react";
import Post from "@components/Posts";
import { useGetPostQuery } from "@components/MyPost/services/postSlice";
import PostSkeletons from "./PostSkeletons";
import PostNotFound from "./PostNotFound";
import { toast } from "react-toastify";
import { Events } from "@layout/Navbar/Events";
import Header from "@pages/Home/Header";
import MyPost from "@components/MyPost";
import HealthDeclaration from "@components/HealthDeclaration";
import Quote from "./Quote";
// import Pusher from "pusher-js";
import { usePusher } from "@hooks/usePusher";

const Home = () => {
  const { data, isLoading, isError, error, isSuccess, refetch } =
    useGetPostQuery();
  const postChannel = usePusher();

  const [incomingPosts, setIncomingPosts] = useState([]);

  useEffect(() => {
    postChannel.subscribe("post-channel", "new-post");
  }, []);

  useEffect(() => {
    if (postChannel.data) {
      console.log("Received new post event:", postChannel.data);

      // Skip if it's the current user's post
      if (postChannel.data.post?.post?.emp_id == localStorage.getItem("empId"))
        return;

      const normalizedPost = {
        ...postChannel.data.post,
        reactionCount: postChannel.data.reactionCount ?? 0,
        commentCount: postChannel.data.commentCount ?? 0,
      };

      setIncomingPosts((prev) => [normalizedPost, ...prev]);
    }
  }, [postChannel.data]);

  const [filter, setFilter] = useState("");

  let content = "";

  if (isLoading) {
    content = <PostSkeletons />;
  } else if (isError) {
    toast.error(error);
  } else if (isSuccess) {
    const allPosts = [...incomingPosts, ...(data || [])];

    // Remove duplicates based on post ID
    const uniquePosts = allPosts.filter((post, index, self) => {
      // Safety check: ensure post structure exists
      if (!post?.post?.post_id) {
        return true; // Keep post if it doesn't have ID (safer)
      }
      return (
        index === self.findIndex((p) => p?.post?.post_id === post.post.post_id)
      );
    });

    let newData = [];
    if (filter != "") {
      newData = uniquePosts?.reduce((array, element) => {
        if (
          element.post.caption.toLowerCase().includes(filter) ||
          element.post.posted_by.toLowerCase().includes(filter)
        ) {
          array.push(element);
        }
        return array;
      }, []);
    } else {
      newData = uniquePosts;
    }

    if (newData.length != 0) {
      content = newData?.map((post) => (
        <Post key={post.post.post_id} {...post} filter={filter} />
      ));
    } else {
      content = <PostNotFound />;
    }
  }

  return (
    <>
      <HealthDeclaration />
      <Events />
      <Header setFilter={setFilter} />
      <MyPost />
      <Quote />
      <div className="mb-[53px]">{content}</div>
    </>
  );
};

export default Home;
