import React from "react";
import ModeCommentOutlinedIcon from "@mui/icons-material/ModeCommentOutlined";
import useToggle from "@hooks/useToggle";
import ModalComment from "./ModalComment";

const ButtonComments = ({ count, postData, handleOpenComment, singlePost }) => {
  const [openComment, setOpenComment] = useToggle(false);

  return (
    <>
      <div
        className="cta-button flex items-center text-xs gap-2 cursor-pointer active:text-green-400 duration-250 group z-50"
        onClick={() => {
          if (singlePost) setOpenComment(true);
          else handleOpenComment();
        }}
      >
        <div className="cta-button group-hover:text-green-600 group-hover:bg-gray-200 duration-100 btn">
          <ModeCommentOutlinedIcon className="cta-button" fontSize="15" />
        </div>

        <p className="cta-button group-hover:text-green-600">{count}</p>
      </div>

      <ModalComment
        postData={postData}
        openComment={openComment}
        setOpenComment={setOpenComment}
      />
    </>
  );
};

export default ButtonComments;
