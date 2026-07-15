import React from "react";
import admins from "../../constants/admin";
import Admin from "./Admin";

const List = () => {
  const data = admins;
  return (
    <>
      {data.map((x) => (
        <Admin {...x} key={x.id} />
      ))}
    </>
  );
};

export default List;
