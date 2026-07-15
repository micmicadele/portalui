import React, { useEffect, useState, useRef } from "react";
import Modal from "@components/ui/Modal";
import CameraAltOutlinedIcon from "@mui/icons-material/CameraAltOutlined";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import useUpload from "@components/MyPost/hooks/useUpload";
import { useUpdateUserProfileMutation } from "@components/MyPost/services/postSlice";
import { toast } from "react-toastify";

const EditProfileModal = ({
  open,
  setOpen,
  coverPhoto,
  bio,
  username,
  emp_id,
}) => {
  const { images, resetImages, handleImageChange } = useUpload("single");
  const [currentImage, setCurrentImage] = useState(coverPhoto);
  const [updateProfile, { isLoading, error, data, isError }] =
    useUpdateUserProfileMutation();

  useEffect(() => {
    if (data?.status === 201) {
      toast.success(`${data?.message}`);
      setOpen(false);
      resetImages();
    }
    if (isError) {
      toast.error(`${error?.message}`);
    }
  }, [error, data, isError]);

  const textAreaRef = useRef();

  useEffect(() => {
    if (images.length === 1) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentImage(reader.result);
      };
      reader.readAsDataURL(images[0]);
    }
  }, [images]);

  const handleChangeCover = (e) => {
    resetImages();
    handleImageChange(e);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("bio", textAreaRef.current?.value);
    formData.append("emp_id", emp_id);

    if (images.length > 0) formData.append("image[]", images[0]);

    updateProfile(formData);
  };

  return (
    <Modal open={open} onClose={setOpen}>
      <input
        type="file"
        id="coverPhoto"
        className="hidden"
        accept="image/*"
        onChange={handleChangeCover}
      />
      <div className="bg-white max-w-[520px] w-full rounded-xl dark:bg-dark dark:text-dark ">
        <div className="py-5 rounded-xl flex justify-between mx-4">
          <div className="flex gap-7 items-center">
            <div className=" cursor-pointer" onClick={() => setOpen(false)}>
              x
            </div>
            <h2 className="font-bold">Edit Profile</h2>
          </div>
          <button
            className="btn  duration-100 px-[32px] btn-primary"
            onClick={handleSubmit}
          >
            Save
          </button>
        </div>
        <div className="px-4 pb-7">
          <div className="flex flex-col">
            <label
              htmlFor=""
              className="text-black/60 dark:text-dark dark:text-opacity-50 mb-1"
            >
              Cover Photo
            </label>
            <div className="w-full h-[200px] bg-gray-300 relative ">
              {currentImage && (
                <img
                  src={currentImage}
                  alt=""
                  className="w-full h-full object-cover object-center"
                />
              )}

              <div className="absolute top-0 left-0 w-full h-full z-100 duration-100 bg-black/40 "></div>
              <div className="absolute top-0 left-0 w-full h-full">
                <div className="w-full h-full flex justify-center items-center gap-2">
                  <label
                    className="btn bg-black/70 p-5 hover:opacity-70 duration-100 cursor-pointer"
                    htmlFor="coverPhoto"
                  >
                    <CameraAltOutlinedIcon
                      sx={{ color: "white", fontSize: 18 }}
                    />
                  </label>
                  <button className="btn bg-black/70 p-5 hover:opacity-70 duration-100 hidden">
                    <CloseOutlinedIcon sx={{ color: "white", fontSize: 18 }} />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col mt-3">
            <label
              htmlFor=""
              className="text-black/60 dark:text-dark dark:text-opacity-50 mb-1"
            >
              Bio
            </label>
            <textarea
              cols="30"
              rows="4"
              className="border dark:bg-dark outline-none dark:border-dark p-2 rounded-md"
              defaultValue={bio}
              ref={textAreaRef}
              style={{ whiteSpace: "pre-line" }}
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default EditProfileModal;
