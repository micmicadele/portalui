import React from "react";

const Input = React.forwardRef((props, ref) => {
  const { label, id, textarea, select, choices, error } = props;

  let content = "";

  if (textarea) {
    content = (
      <textarea
        cols="20"
        rows="3"
        className="form-input"
        {...props}
        ref={ref}
      ></textarea>
    );
  } else if (select) {
    content = (
      <select className="form-input" {...props} ref={ref}>
        {choices.map((choice, index) => (
          <option value={choice.value} key={index}>
            {choice.label}
          </option>
        ))}
      </select>
    );
  } else {
    content = (
      <input
        className={`form-input ${error ? "form-input-error" : ""}`}
        {...props}
        ref={ref}
      />
    );
  }

  return (
    <div className="form-group">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      {content}
    </div>
  );
});

export default Input;
