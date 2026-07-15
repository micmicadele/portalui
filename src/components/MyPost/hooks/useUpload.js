import { useState } from "react";
import { toast } from "react-toastify";
const maximumImages = 8;

const useUpload = () => {
  const [images, setImages] = useState([]);
  const [video, setVideo] = useState("");
  const [videoFile, setVideoFile] = useState([]);

  const handleImagePaste = (e) => {
    const clipboardItems = e.clipboardData.items;
    const items = [].slice.call(clipboardItems).filter(function (item) {
      return /^image\//.test(item.type);
    });
    if (items.length === 0) {
      return;
    }
    const item = items[0];
    const blob = item.getAsFile();

    if (images.length + 1 > maximumImages) {
      toast.error(`Maximum of ${maximumImages} Images only`);
      return;
    }

    setImages((prevState) => [...prevState, blob]);
  };

  const handleImageChange = (e) => {
    const uploadedFile = e.target.files;

    if (
      uploadedFile[0]?.type === "image/jpeg" ||
      uploadedFile[0]?.type === "image/png" ||
      uploadedFile[0]?.type === "image/gif"
    ) {
      setVideo("");
      setVideoFile([]);

      if (
        uploadedFile.length > maximumImages ||
        images.length + uploadedFile.length > maximumImages
      ) {
        toast.error(`Maximum of ${maximumImages} Images only`);
        return;
      }

      setImages((prevState) => [...prevState, ...uploadedFile]);
    } else if (uploadedFile[0]?.type === "video/mp4") {
      setImages([]);
      if (uploadedFile.length > 1) {
        toast.error(`Maximum of 1 video only`);
        return;
      }

      if (uploadedFile[0].size > 500_000_000) {
        toast.error(`Maximum of 500 mb only`);
        return;
      }

      const videoFile = uploadedFile[0];
      const url = URL.createObjectURL(videoFile);
      setVideo(url);
      setVideoFile([...uploadedFile]);
    }
  };

  const handleRemoveImage = (id) => {
    const newImages = [...images];
    const indexToRemove = newImages.findIndex((obj) => obj.lastModified === id);
    newImages.splice(indexToRemove, 1);

    setImages([...newImages]);
  };

  const handleRemoveVideo = () => {
    setVideo("");
  };

  const resetImages = () => {
    setImages([]);
    setVideo("");
    setVideoFile([]);
  };

  return {
    images,
    video,
    videoFile,
    resetImages,
    handleImageChange,
    handleRemoveImage,
    handleImagePaste,
    handleRemoveVideo,
  };
};

export default useUpload;
