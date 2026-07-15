const Tooltip = ({ text, children }) => {
  return (
    <div className="relative group inline-block">
      {children}

      <div
        className="absolute top-full z-50 left-1/2 mb-2 hidden -translate-x-1/2
                      rounded bg-gray-700 px-2 py-1 text-xs text-white
                      group-hover:block"
      >
        {text}
      </div>
    </div>
  );
};

export default Tooltip;
