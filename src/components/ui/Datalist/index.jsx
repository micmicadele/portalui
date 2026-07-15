import React from "react";

const Datalist = React.forwardRef((props, ref) => {
  const { label, id, choices } = props;

  let dropdownChoices = choices.map((choice, index) => (
    <option value={choice.value} key={index}>
      {choice.label}
    </option>
  ));

  return (
    <div className="form-group">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <input
        list={`${id}-datalist`}
        id={id}
        name={id}
        className="form-input"
        {...props}
        ref={ref}
      />
      <datalist id={`${id}-datalist`}>{dropdownChoices}</datalist>
    </div>
  );
});

export default Datalist;
