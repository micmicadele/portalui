const Badge = ({ no }) => {
  return (
    <span className="absolute rounded-full bg-rose-500 dark:bg-sky-500 font-bold text-xs text-center min-w-[20px] aspect-auto py-[2px] px-[3px] text-white top-1 left-6">
      {no}
    </span>
  );
};

export default Badge;
