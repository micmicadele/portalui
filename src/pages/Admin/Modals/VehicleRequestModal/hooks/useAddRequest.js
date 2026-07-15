import { useState } from "react";
const useAddRequest = () => {
  const [mode, setMode] = useState("");
  //   const [openMode, setOpenMode] = useToggle(false);
  const handleCloseModal = () => {
    onClose();
  };

  const useNewButton = () => {
    setMode("new");
  };

  const useEditButton = () => {
    setMode("edit");
  };

  return { mode, setMode, handleCloseModal };
};

export default useAddRequest;
