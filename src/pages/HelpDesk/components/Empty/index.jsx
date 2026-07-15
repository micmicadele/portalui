const Empty = ({ status }) => {
  return (
    <div className="p-4 text-center text-lg">
      No available {status} concern this moment.
    </div>
  );
};

export default Empty;
