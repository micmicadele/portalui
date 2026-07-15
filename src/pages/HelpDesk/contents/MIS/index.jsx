import PostSkeleton from "@pages/Home/PostSkeleton";
import CreateConcern from "@components/Concerns/Modal/CreateConcern";
import Header from "@pages/HelpDesk/components/Header";
import Pending from "@pages/HelpDesk/components/Status/Pending";
import Viewed from "@pages/HelpDesk/components/Status/Viewed";
import Checking from "@pages/HelpDesk/components/Status/Checking";
import Recommendations from "@pages/HelpDesk/components/Status/Recommendations";
import Filter from "@pages/HelpDesk/components/Filter";
import Empty from "@pages/HelpDesk/components/Empty";
import { useGetConcernsQuery } from "@pages/HelpDesk/services/helpdeskSlice";
import { useEffect, useState } from "react";
import moment from "moment";
import OnProgress from "@pages/HelpDesk/components/Status/OnProgress";
import { getStep } from "@pages/constants/helpdeskSteps";
import Tour from "reactour";
import LastButton from "@components/HomeTour/LastButton";
import useTour from "@pages/hooks/useTour";
import useToggle from "@hooks/useToggle";

const MIS = ({ user }) => {
  const [open, setOpen] = useToggle(false);
  const [type, setType] = useState("pending");
  const [start, setStart] = useState(moment().format("YYYY-MM-DD"));
  const [end, setEnd] = useState(moment().format("YYYY-MM-DD"));

  const { data, isLoading, isSuccess } = useGetConcernsQuery(user?.EmpID);

  const {
    tourActive,
    handleCloseTour,
    handleOpenTour,
    disableBody,
    enableBody,
  } = useTour();

  const { helpdeskSlice } = getStep(handleCloseTour);

  let content = "";

  if (isLoading) {
    content = <PostSkeleton />;
  } else if (isSuccess) {
    if (type === "pending") {
      const rows = data?.filter((element) => {
        return element.posted == "0";
      });
      if (rows?.length != 0) {
        content = rows?.map((concern, index) => (
          <Pending key={index + 1} {...concern} />
        ));
      } else {
        content = <Empty status={type} />;
      }
    } else if (type === "viewed") {
      const rows = data?.filter((element) => {
        return element.posted == "1" && element.recommendation == "";
      });
      if (rows?.length != 0) {
        content = rows?.map((concern, index) => (
          <Viewed key={index + 1} {...concern} />
        ));
      } else {
        content = <Empty status={type} />;
      }
    } else if (type === "progress") {
      const rows = data?.filter((element) => {
        return element.posted == "2" && element.recommendation == "";
      });
      if (rows?.length != 0) {
        content = rows?.map((concern, index) => (
          <OnProgress key={index + 1} {...concern} />
        ));
      } else {
        content = <Empty status={type} />;
      }
    } else if (type === "checking") {
      const rows = data?.filter((element) => {
        return element.posted == "3" && element.recommendation == "";
      });
      if (rows?.length != 0) {
        content = rows?.map((concern, index) => (
          <Checking key={index + 1} {...concern} />
        ));
      } else {
        content = <Empty status={type} />;
      }
    } else if (type === "done") {
      const rows = data?.filter((element) => {
        return element.posted == "4" && element.recommendation == "";
      });
      if (rows?.length != 0) {
        content = rows?.map((concern, index) => (
          <Checking key={index + 1} {...concern} />
        ));
      } else {
        content = <Empty status={type} />;
      }
    } else if (type === "recommendations") {
      const rows = data?.filter((element) => {
        return element.recommendation != "";
      });
      if (rows?.length != 0) {
        content = rows?.map((concern, index) => (
          <Recommendations key={index + 1} {...concern} />
        ));
      } else {
        content = <Empty status={type} />;
      }
    }
  }

  useEffect(() => {
    if (isSuccess) {
      handleOpenTour();
    }
  }, [data]);
  return (
    <>
      <Tour
        isOpen={false}
        badgeContent={(curr, tot) => `${curr} of ${tot}`}
        closeWithMask={false}
        onRequestClose={handleCloseTour}
        rounded={5}
        className="helper"
        accentColor="#5cb7b7"
        steps={helpdeskSlice}
        onAfterOpen={disableBody}
        onBeforeClose={enableBody}
        showNavigation={false}
        showCloseButton={false}
        lastStepNextButton={<LastButton />}
      />
      <CreateConcern open={open} onClose={setOpen} />
      <Header user={user} setOpen={setOpen} />
      <Filter
        setType={setType}
        start={start}
        setStart={setStart}
        end={end}
        setEnd={setEnd}
      />
      {content}
    </>
  );
};

export default MIS;
