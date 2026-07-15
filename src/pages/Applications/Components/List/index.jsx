import React from "react";
import applications from "@constants/applications";
import Application from "./Application";
const List = () => {
  const data = applications;
  return (
    <>
      {data.map((x) => (
        <Application {...x} key={x.id} />
      ))}
    </>
  );
};

export default List;
