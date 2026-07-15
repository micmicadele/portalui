import React, { memo } from "react";
import CloseIcon from "@mui/icons-material/Close";
import useQuote from "./hooks/useQuote";

const Quote = () => {
  const { open, setOpen, quote } = useQuote();

  if (!open) return;
  return (
    <div className="border-b dark:border-dark p-4 bg-gradient-to-br from-green-100 dark:border-none dark:from-green-500 dark:text-dark relative overflow-hidden">
      <div className="flex justify-between">
        <div></div>
        <button
          className="btn hover:bg-black/10 duration-100"
          onClick={() => setOpen(false)}
        >
          <CloseIcon sx={{ fontSize: 16 }} />
        </button>
      </div>

      <div className="text-xl font-bold text-justify tracking-wide p-10 dark:text-dark after:content-['\201C'] after:absolute after:top-0 after:left-3  after:text-[150px] after:translate-y-20 after:opacity-5 after:dark:text-dark after:dark:opacity-70">
        <p className="z-100">{quote?.qtext}</p>
      </div>

      <div className="h-[200px] w-[200px] bg-gray-200 rounded-full absolute right-0 top-60 opacity-30"></div>
      <div className="h-[200px] w-[200px] bg-gray-200 rounded-full absolute -right-10 top-45 opacity-30"></div>
      <div className="ml-10 h-1 w-[30px] bg-black "></div>
      <div className="w-full  mb-10">
        <p className="ml-10 tracking-wider font-thin"> {quote?.qauthor}</p>
      </div>
    </div>
  );
};

export default memo(Quote);
