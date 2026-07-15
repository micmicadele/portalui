import React from "react";
import Tooltip from "@components/ui/Tooltip";

const Program = ({ logo, link, name, desc }) => {
  return (
    <Tooltip text={desc}>
      <div className="p-2 hover:border-sky-800 hover:border dark:hover:border-none">
        <div className="flex flex-col items-center justify-center">
          {link != "#" ? (
            <a href={link} className="p-2 rounded-md" target="_blank">
              <img
                src={logo}
                alt={name}
                className="object-scale-down h-20 w-20 -mt-1"
              />
            </a>
          ) : (
            <div className="p-2 rounded-md  cursor-not-allowed">
              <img
                src={logo}
                alt={name}
                className="object-scale-down h-20 w-20 -mt-1 "
              />
            </div>
          )}

          {/* <a>
            <h6 className="mb-2 text-xs md:text-sm text-sky-800 font-bold tracking-tight ">
              {link != "#" ? "" : "(Unavailable)"}
            </h6>
          </a> */}
        </div>
      </div>
    </Tooltip>
  );
};

export default Program;
