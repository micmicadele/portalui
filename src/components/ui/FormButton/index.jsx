import LoadingSpinner from "@components/ui/LoadingSpinner";
const FormButton = ({ isLoading, title }) => {
  return (
    <div className="mt-3 text-right">
      <button
        className="btn-primary px-4 py-2"
        type="submit"
        disabled={isLoading}
      >
        {isLoading && <LoadingSpinner />}
        {title}
      </button>
    </div>
  );
};

export default FormButton;
