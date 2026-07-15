import { useRef, useState } from "react";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import IconButton from "@mui/material/IconButton";

export default function ChatInput({
  fileRef,
  file,
  setFile,
  message,
  setMessage,
  removeFile,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const setSingleFile = (newFile) => {
    if (!newFile) return;
    setFile(newFile);
    fileRef.current.value = newFile;
  };
  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handlePaste = (e) => {
    const items = e.clipboardData.items;

    for (let item of items) {
      const pastedFile = item.getAsFile();
      setFile(pastedFile);
      fileRef.current.value = pastedFile;
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const dropped = e.dataTransfer.files[0];
    setSingleFile(dropped);
  };

  return (
    <>
      {file && (
        <div className="relative w-24 h-24 mb-3">
          {file.type.startsWith("image/") ? (
            <img
              src={URL.createObjectURL(file)}
              alt="preview"
              className="w-full h-full object-cover rounded-lg"
            />
          ) : (
            <div className="w-full h-full bg-gray-100 rounded-lg p-2 text-xs break-words flex items-center justify-center text-center">
              {file.name}
            </div>
          )}

          <button
            onClick={removeFile}
            className="absolute -top-2 -right-2 bg-black/60 hover:bg-black text-white rounded-full px-1 transition"
          >
            <CloseIcon sx={{ fontSize: 16 }} />
          </button>
        </div>
      )}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex items-center gap-2 p-2 py-2 rounded-full transition
          ${
            isDragging
              ? "bg-blue-50 border-2 border-dashed border-blue-500"
              : "bg-gray-100"
          }
        `}
      >
        <IconButton onClick={() => fileRef.current.click()}>
          <AttachFileIcon />
        </IconButton>

        <input
          name="file"
          type="file"
          ref={fileRef}
          onChange={handleFileChange}
          hidden
        />

        <input
          name="message"
          type="text"
          placeholder="Type a message, paste, or drop a file..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onPaste={handlePaste}
          className="flex-1 bg-transparent outline-none text-sm"
        />

        <button
          disabled={!message && !file}
          className="text-blue-500 hover:bg-gray-200 rounded-full p-1 cursor-pointer"
          type="submit"
        >
          <SendIcon />
        </button>
      </div>
    </>
  );
}
