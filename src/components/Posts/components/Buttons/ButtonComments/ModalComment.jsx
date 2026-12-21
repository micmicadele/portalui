import React, { useState } from "react";
import CloseModal from "@components/ui/Modal/CloseModal";
import Modal from "@components/ui/Modal";
import UserIcon from "@components/User/UserIcon";
import Header from "../../Header";
import Caption from "../../Caption";
import MyPost from "@components/MyPost";
import { useParams } from "react-router-dom";
const ModalComment = ({ postData, openComment, setOpenComment }) => {
  if (!openComment) return;
  const { username } = useParams();
  return (
    <Modal open={openComment} onClose={setOpenComment}>
      <div className="bg-white max-w-[600px] w-full max-h-[90vh] overflow-y-auto rounded-xl dark:bg-dark dark:text-dark ">
        <CloseModal close={() => setOpenComment(false)} />
        <div className="py-2 px-8">
          <div className="flex w-full">
            <div className="mr-3 shrink-0">
              <UserIcon employeeId={postData.emp_id} />
            </div>
            <div className="w-full">
              <Header {...postData} noSettings />
              <Caption captionData={postData.caption} />
            </div>
          </div>
        </div>
        {/* <div className="px-8">
          <div className="flex items-center">
            <div className="w-[60px]">
              <div className="w-[2px] bg-gray-200 h-10 ml-6"></div>
            </div>
            <div className="text-sm dark:text-dark ">
              <span className="dark:text-dark">Replying to </span>
              <span className="text-accent cursor-pointer">@{username}</span>
            </div>
          </div>
        </div> */}
        <div className="py-2 px-4 -mt-2">
          <MyPost
            type="comment"
            post_id={postData.post_id}
            onCommentSubmit={setOpenComment}
          />
        </div>
      </div>
    </Modal>
  );
};

export default ModalComment;
