import React, { useEffect, useRef, useState } from "react";
import ImageContainer from "./components/ImageContainer";
import Caption from "./components/Caption";
import Header from "./components/Header";
import Buttons from "./components/Buttons";
import { useSelector } from "react-redux";
import UserIcon from "@components/User/UserIcon";
import Reactions from "./components/Reactions";
import VideoContainer from "./components/VideoContainer";
import { Link, useNavigate, useParams } from "react-router-dom";
import useToggle from "@hooks/useToggle";
import ModalComment from "./components/Buttons/ButtonComments/ModalComment";
import ButtonMenu from "./components/Header/ButtonMenu";

const Post = ({
  post: postData,
  images,
  video,
  reactionCount,
  commentCount,
  type,
  singlePost = false,
  filter,
}) => {
  const { user } = useSelector((state) => state.user);
  const { username } = useParams();
  const [isDelete, setIsDelete] = useState(false);
  const [openComment, setOpenComment] = useToggle(false);
  const isOwned = +user?.EmpID === +postData?.emp_id;

  const navigate = useNavigate();
  const handlePostClick = (e) => {
    if (!isDelete) {
      if (
        type === "comment" ||
        e.target.classList.contains("cta-button") ||
        e.target.classList.contains("epr-emoji-img")
      )
        return;

      if (username != undefined) {
        navigate(`status/${postData?.post_id}`);
      } else {
        navigate(`${postData?.username}/status/${postData?.post_id}`);
      }
    }
  };

  return (
    <div className="relative">
      <div className="absolute right-2 top-1">
        {isOwned && (
          <ButtonMenu
            noSettings={false}
            post_id={postData?.post_id}
            type={type}
          />
        )}
      </div>
      <div
        className={`test p-4 flex flex-col text-[15px] ${
          type != "comment"
            ? "dark:hover:bg-dark-light hover:bg-gray-200 cursor-pointer"
            : ""
        } duration-150 border-b dark:border-dark `}
        onClick={handlePostClick}
      >
        <div className="flex w-full">
          <div className="mr-3 shrink-0">
            <UserIcon employeeId={postData.emp_id} />
          </div>
          <div className="w-full">
            <Header {...postData} type={type} />
            {type === "comment" && ""}
            <Caption captionData={postData.caption} />
            {images.length != 0 && <ImageContainer images={images} />}
            {video.length != 0 && <VideoContainer video={video} />}
            {postData.post_id != "0" && (
              <>
                <Reactions reactionData={postData?.reaction} />
                <Buttons
                  {...postData}
                  postData={postData}
                  reactionCount={reactionCount}
                  commentCount={commentCount}
                  user={user}
                  type={type}
                  handleOpenComment={setOpenComment}
                  singlePost={singlePost}
                />
              </>
            )}
          </div>
        </div>
      </div>

      <ModalComment
        postData={postData}
        openComment={openComment}
        setOpenComment={setOpenComment}
      />
    </div>
  );
};

export default Post;
