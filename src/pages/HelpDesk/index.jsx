import MIS from "./contents/MIS";
import Department from "./contents/Department";
import { useSelector } from "react-redux";
import { useEffect } from "react";

const HelpDesk = () => {
  const { user } = useSelector((state) => state.user);
  let content = "";

  if (user?.Department == null) {
    // loading
  } else if (user?.Department?.trim() == "MIS") {
    content = <MIS user={user} />;
  } else if (user?.Department?.trim() != "MIS") {
    content = <Department />;
  }
  return <>{content}</>;
};

export default HelpDesk;
