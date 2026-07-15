import React from "react";
import IosShareOutlinedIcon from "@mui/icons-material/IosShareOutlined";

const ButtonShare = () => {
  return (
    <div className="cta-button flex items-center text-xs gap-2 cursor-pointer">
      <div className="cta-button hover:text-green-600 hover:bg-gray-200 duration-100 btn">
        <IosShareOutlinedIcon
          className="cta-button"
          sx={{ fontSize: "15px" }}
        />
      </div>
    </div>
  );
};

export default ButtonShare;
