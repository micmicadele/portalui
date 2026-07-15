import { useState } from "react";
import { toast } from "react-toastify";
const maximumImages = 4;

const useUpload = () => {
  const [message, setMessage] = useState("");
  const [images, setImages] = useState([]);
  const [file, setFiles] = useState([]);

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

  const resetFiles = () => {
    setImages([]);
    setFiles([]);
    setMessage("");
  };

  const handleMessageChange = (e) => {
    setMessage(e.target.value);
  };

  const handleImageChange = (e) => {
    setImages([]);
    setFiles([]);
    const uploadedFile = e.target.files;

    if (uploadedFile[0]?.type.includes("image/")) {
      setImages((prevState) => [...prevState, ...uploadedFile]);
    }

    if (uploadedFile[0]?.type.includes("application/")) {
      setFiles((prevState) => [...prevState, ...uploadedFile]);
    }
  };

  const handleRemoveImage = (id) => {
    const newImages = [...images];
    const indexToRemove = newImages.findIndex((obj) => obj.lastModified === id);
    newImages.splice(indexToRemove, 1);

    setImages([...newImages]);
  };

  return {
    images,
    file,
    message,
    resetFiles,
    handleMessageChange,
    handleImageChange,
    handleRemoveImage,
    handleImagePaste,
  };
};

export default useUpload;
