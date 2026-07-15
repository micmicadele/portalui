import React, { memo } from "react";
import PropTypes from "prop-types";

const ButtonPost = ({ formIsValid, isSaving, type }) => {
  return (
    <button
      className="btn-primary px-5 py-1"
      type="submit"
      disabled={!formIsValid || isSaving}
    >
      {type != "comment" ? "STICK IT" : "Reply"}
    </button>
  );
};

ButtonPost.propTypes = {
  formIsValid: PropTypes.bool,
};

export default memo(ButtonPost);
