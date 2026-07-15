import useToggle from "@hooks/useToggle";
import React, { useRef } from "react";
import { useEffect } from "react";
import MoreHorizOutlinedIcon from "@mui/icons-material/MoreHorizOutlined";
import {
  useDeleteCommentMutation,
  useDeletePostMutation,
} from "@components/MyPost/services/postSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ButtonMenu = ({ noSettings, post_id, type }) => {
  const [openSettings, setOpenSettings] = useToggle(false);
  const dropDownSetting = useRef();
  const [deletePost, { isLoading, error, isError, isSuccess, data: post }] =
    useDeletePostMutation();
  const [deleteComment, { data: comment }] = useDeleteCommentMutation();

  const navigate = useNavigate();

  useEffect(() => {
    if (post === 1) {
      toast.success("Post has been deleted");
      navigate("/");
    }
    if (comment == 1) {
      toast.success("Comment has been deleted");
    }
  }, [post, comment]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropDownSetting.current &&
        !dropDownSetting.current.contains(e.target)
      ) {
        setOpenSettings(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropDownSetting]);

  const handleDeletePost = (e) => {
    e.preventDefault();
    if (type == "comment") {
      deleteComment(post_id);
    } else {
      deletePost(post_id);
    }
  };

  return (
    <>
      <button
        className={`cta-button ml-auto ${
          noSettings ? "hidden" : ""
        } hover:bg-dark-light duration-200 btn`}
        onClick={() => setOpenSettings(true)}
      >
        <MoreHorizOutlinedIcon className="text-gray-400 cta-button " />
      </button>

      <div
        id="dropdownDivider"
        className={`z-10 absolute bg-white divide-y divide-gray-100 rounded shadow w-44 dark:bg-gray-700 dark:divide-gray-600 ${
          openSettings ? "block" : "hidden"
        } -ml-40 rounded-xl dropdownSettings`}
        ref={dropDownSetting}
      >
        <ul
          className="py-1 text-sm text-gray-700 dark:text-gray-200"
          aria-labelledby="dropdownDividerButton"
        >
          <li>
            <button
              className="px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white w-full"
              onClick={handleDeletePost}
            >
              Delete Post
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default ButtonMenu;
