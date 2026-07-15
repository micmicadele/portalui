// import ventures from "src/assets/logo/ventures_logo.png";

import ventures from "@assets/logo/ventures_logo.png";
import kia from "@assets/logo/kia.png";
import ecc from "@assets/logo/ECC.png";
import chapels from "@assets/logo/Mortuary.png";
import egcdc from "@assets/logo/logo.jpg";
import paw from "@assets/logo/pet_crem.png";

const Quote = () => {
  const companies = [egcdc, chapels, ecc, paw, kia, ventures];
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="p-4 flex justify-evenly items-center gap-4 lg:gap-12">
        {companies.map((element, index) => {
          return (
            <img
              key={index}
              index={index}
              src={element}
              className="rounded-full aspect-auto max-w-[50px] lg:max-w-[80px] md:max-w-[80px]"
            />
          );
        })}
      </div>
      <div className="quote p-4 italic font-serif text-justify">
        <p className="mb-12 text-sm md:text-base max-w-[40rem] min-w-[10rem]">
          The first rule of any technology used in a business is that automation
          applied to an efficient operation will magnify the efficiency. The
          second is that automation applied to an inefficient operation will
          magnify the inefficiency.
        </p>
        <p className="text-sm md:text-base">— Bill Gates</p>
      </div>
    </div>
  );
};

export default Quote;
