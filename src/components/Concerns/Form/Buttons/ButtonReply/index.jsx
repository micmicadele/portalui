import React from "react";
import ForwardToInboxIcon from "@mui/icons-material/ForwardToInbox";

const ButtonReply = ({ isSaving }) => {
  return (
    <button
      className="btn-primary px-4 rounded-lg"
      type="submit"
      disabled={isSaving}
    >
      <ForwardToInboxIcon style={{ color: "inherit" }} />
    </button>
  );
};

export default ButtonReply;
