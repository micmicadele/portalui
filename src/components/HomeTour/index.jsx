const HomeTour = ({ children, handleCloseTour, lastpage }) => {
  return (
    <div className=" mt-3 px-2 text-justify">
      {children}
      {lastpage != "true" ? (
        <div className="flex justify-end">
          <button
            className="bg-sky-600 hover:bg-sky-700 rounded-md p-2 text-white"
            onClick={handleCloseTour}
          >
            Skip
          </button>
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

export default HomeTour;
