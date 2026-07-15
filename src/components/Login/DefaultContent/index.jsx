import { Link } from "react-router-dom";
const DefaultContent = ({
  logo,
  handleEmpIdChange,
  handlePasswordChange,
  handleSubmit,
}) => {
  return (
    <>
      <form
        className="flex flex-col justify-center gap-5 w-full h-full max-w-[250px]"
        onSubmit={handleSubmit}
      >
        <div className="flex items-center self-start justify-center w-full">
          <img src={logo} className="max-w-[150px]" />
        </div>

        <input
          type="text"
          className=" p-3 border-gray-300 border-solid border rounded-md"
          placeholder="Employee Number"
          onChange={handleEmpIdChange}
        />
        <input
          type="password"
          className=" p-3 border-gray-300 border-solid border rounded-md"
          placeholder="Password"
          onChange={handlePasswordChange}
        />
        <button className="p-2 bg-gradient-to-tr text-white from-blue-600 to-green-500 rounded-lg font-bold">
          Log In
        </button>
        <p className="text-gray-400 text-sm mt-3">
          Don't have an account? Contact our MIS Teams.
        </p>
      </form>
    </>
  );
};

export default DefaultContent;
