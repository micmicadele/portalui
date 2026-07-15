const Button = ({ approve, disapprove }) => {
  return (
    <div className="flex justify-end gap-4 px-4 py-2">
      <button
        className="rounded-lg bg-rose-600 text-white p-2"
        onClick={() => disapprove()}
      >
        Disapprove
      </button>
      <button
        className="rounded-lg bg-sky-600 text-white p-2"
        onClick={() => approve()}
      >
        Approve
      </button>
    </div>
  );
};

export default Button;
