import moment from "moment/moment";
import Modal from "@components/ui/Modal";
import useToggle from "@hooks/useToggle";
import First from "@assets/anniversary/1worksarry.jpg";
import Second from "@assets/anniversary/10worksarry.jpg";
import Third from "@assets/anniversary/20worksarry.jpg";
import Fourth from "@assets/anniversary/30worksarry.jpg";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";

export const Events = () => {
  const { user } = useSelector((state) => state.user);
  const [open, setOpen] = useToggle(false);
  const [index, setIndex] = useState(0);
  const images = [First, Second, Third, Fourth];

  useEffect(() => {
    const now = moment().format("MM-DD");
    const currentyear = moment().format("YYYY");
    const datehired = moment(user.dHired).format("MM-DD");
    const hiredyear = moment(user.dHired).format("YYYY");

    if (datehired == now) {
      const diffyear = currentyear - hiredyear;
      if ([1, 10, 20, 30].includes(diffyear)) setOpen(true);
      if (diffyear == 1) setIndex(0);
      if (diffyear == 10) setIndex(1);
      if (diffyear == 20) setIndex(2);
      if (diffyear == 30) setIndex(3);
    }
  }, []);

  return (
    <Modal open={open} onClose={() => setOpen(false)}>
      <div className="py-4 bg-white rounded-md w-2/3">
        <img className="m-auto " style={{ width: "80%" }} src={images[index]} />
      </div>
    </Modal>
  );
};
