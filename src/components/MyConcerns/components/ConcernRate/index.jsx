import StarIcon from "@mui/icons-material/Star";

const ConcernRate = ({ rate }) => {
  return (
    <span className="flex gap-1">
      {Array.from({ length: parseInt(rate) }, (_, i) => (
        <StarIcon key={i} className="w-[20px] text-yellow-400" />
      ))}
    </span>
  );
};

export default ConcernRate;
