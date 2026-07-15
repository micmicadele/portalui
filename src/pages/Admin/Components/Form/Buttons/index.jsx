const ClearButton = ({ type, onClick, style, icon, className }) => {
  if (style === "") {
    return (
      <>
        <button
          type={type}
          onClick={onClick}
          icon={icon}
          className={className}
        ></button>
      </>
    );
  } else {
    return (
      <>
        <button
          type={type}
          onClick={onClick}
          style={style}
          icon={icon}
        ></button>
      </>
    );
  }
};

export default ClearButton;
