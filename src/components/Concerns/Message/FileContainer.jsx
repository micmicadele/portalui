import { useState } from "react";
import ImageModal from "../Modal/ImageModal";

const FileContainer = ({ style, file }) => {
  const [open, setOpen] = useState(false);
  const getFile = () => {
    if (!file.file_type) {
      return <></>;
    }
    if (file.file_type == "Image") {
      return (
        <>
          <div
            className={style + " cursor-pointer"}
            onClick={() => setOpen(true)}
          >
            <img src={file.file_url} />
          </div>
          {open && (
            <ImageModal open={open} setOpen={setOpen} image={file.file_url} />
          )}
        </>
      );
    }
    if (file.file_type == "Video") {
      return (
        <div className={style}>
          <video controls type="video/mp4" className="w-full">
            <source src={file.file_url} />
          </video>
        </div>
      );
    }
    if (file.file_type == "File") {
      return (
        <div className={style}>
          <a className=" text-blue-900" href={file.file_url} target="_blank">
            {file.file_name}
          </a>
        </div>
      );
    }
  };

  const image = getFile();
  const message = file.msg ? <div className={style}>{file.msg}</div> : <></>;

  return (
    <>
      {message} {image}
    </>
  );
};

export default FileContainer;
