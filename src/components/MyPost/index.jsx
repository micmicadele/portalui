import React, { memo } from "react";
import CreateOutlinedIcon from "@mui/icons-material/CreateOutlined";
import useToggle from "@hooks/useToggle";
import useMyPost from "./hooks/useMyPost";
import useUpload from "./hooks/useUpload";
import InputPost from "./components/InputPost/index.jsx";
import Buttons from "./components/Buttons";
import ImageContainer from "./components/ImageContainer";
import { NormalizeText, firstNameOnly } from "@utils/NormalizeText";
import { useSelector } from "react-redux";
import {
  useAddCommentMutation,
  useAddPostMutation,
} from "./services/postSlice";
import { toast } from "react-toastify";
import { useEffect } from "react";
import UserIcon from "@components/User/UserIcon";
import VideoContainer from "./components/VideoContainer";

const MyPost = ({ type = "", post_id = "", onCommentSubmit }) => {
  const [isEmojiOpen, setIsEmojiOpen] = useToggle(false);
  const [addPost, { isLoading, data, isError, error }] = useAddPostMutation();
  const [
    addComment,
    {
      isLoading: isLoadingComment,
      data: commentData,
      isError: commentError,
      error: errorComment,
    },
  ] = useAddCommentMutation();

  const { user } = useSelector((state) => state.user);
  const {
    start,
    captionRef,
    message,
    maxCharacter,
    characterState,
    formIsValid,
    handleKeyUp,
    handleEmojiPicker,
    resetPost,
  } = useMyPost();

  const {
    images,
    video,
    videoFile,
    resetImages,
    handleImageChange,
    handleRemoveImage,
    handleImagePaste,
    handleRemoveVideo,
  } = useUpload();

  useEffect(() => {
    if (data?.status === 201) {
      toast.success("Post Saved Successfully");
      resetImages();
      resetPost();
      setIsEmojiOpen(false);
    }
    if (commentData?.status === 201) {
      toast.success("Successfully Replied");
      resetImages();
      resetPost();
      setIsEmojiOpen(false);
      onCommentSubmit();
    }
  }, [data, commentData]);

  const testObject = {
    uploadProps: {
      images,
      onImageChange: handleImageChange,
    },

    emojiProps: {
      isEmojiOpen,
      onEmojiClick: handleEmojiPicker,
      toggleEmojiOpen: setIsEmojiOpen,
    },

    progressProps: {
      maxCharacter,
      ...characterState,
    },
    isSaving: isLoading,
    formIsValid,
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let data = "";

    const formData = new FormData();

    if (message == "") {
      toast.warning("Caption is needed when posting!");
    } else if (images.length != 0 && message == "") {
      toast.warning("Caption is needed when posting!");
    }

    if (type != "comment") {
      data = {
        images,
        videos: videoFile,
        caption: message,
        posted_by: `${NormalizeText(user?.Fname)} ${NormalizeText(
          user?.Lname
        )}`,
        emp_id: user.EmpID,
      };

      formData.append("caption", data?.caption);
      formData.append("posted_by", data?.posted_by);
    } else {
      data = {
        post_id,
        images,
        videos: videoFile,
        comment: message,
        commented_by: `${firstNameOnly(
          NormalizeText(user?.Fname)
        )} ${NormalizeText(user?.Lname)}`,
        emp_id: user.EmpID,
      };

      formData.append("comment", data?.comment);
      formData.append("commented_by", data?.commented_by);
      formData.append("post_id", data?.post_id);
    }

    data?.images.forEach((image) => {
      formData.append("images[]", image);
    });
    data?.videos.forEach((video) => {
      formData.append("video[]", video);
    });
    formData.append("emp_id", data?.emp_id);

    // for (var pair of formData.entries()) {
    //   console.log(pair[0] + ", " + pair[1]);
    // }

    try {
      if (type != "comment") {
        const response = await addPost(formData);
      } else {
        const response = await addComment(formData);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <>
      <div
        className={`${type != "comment" ? "border-b dark:border-dark" : ""}`}
        data-tut="my-post"
      >
        <div
          className={`px-4 hidden sm:flex pt-4 pb-2 max-w-full`}
          onPaste={handleImagePaste}
        >
          <div className="mr-3 shrink-0">
            <UserIcon employeeId={user.EmpID} />
          </div>
          <form className="w-full" onSubmit={handleSubmit}>
            <InputPost
              start={start}
              captionRef={captionRef}
              onKeyUp={handleKeyUp}
              type={type}
            />
            <ImageContainer
              images={images}
              onRemoveClick={handleRemoveImage}
              type={type}
            />
            {video.length != 0 && (
              <VideoContainer video={video} onRemoveClick={handleRemoveVideo} />
            )}
            <Buttons {...testObject} type={type} />
          </form>
        </div>
        <button className="btn-primary  fixed bottom-20 right-5 p-3.5 z-index sm:hidden">
          <CreateOutlinedIcon sx={{ color: "white", fontSize: 30 }} />
        </button>
      </div>
    </>
  );
};

export default MyPost;
