import SnowGlove from "@assets/snow_glove.svg";
import Fireworks from "@assets/fireworks.svg";
import { countdown_holiday } from "@utils/Countdown";

const countdown_info = () => {
  const show_svg = { cmas: SnowGlove, nyear: Fireworks };
  return (
    <div className={countdown_holiday().visibility}>
      <div className="flex justify-center items-center px-4 pt-4 text-ora">
        <div className="flex justify-center items-center mr-2">
          <img
            src={show_svg[countdown_holiday().holiday]}
            alt="snow glove"
            className="w-8 h-8"
          />
        </div>
        <div className="w-full justify-between items-center flex text-sm">
          <p className={countdown_holiday().color}>
            {countdown_holiday().countdown_text}
          </p>
        </div>
      </div>
    </div>
  );
};

export default countdown_info;
