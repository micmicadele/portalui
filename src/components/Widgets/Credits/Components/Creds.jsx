import React from "react";
import CredentialContainers from "./CredentialContainer";

const Creds = ({ creds }) => {
  return (
    <div className="w-full px-3 pb-3 py-1">
      <div
        className="px-3 w-full bg-gray-50 dark:bg-dark-light  rounded-3xl mt-2"
        data-tut="user-leave"
      >
        <h3 className="text-xl font-bold p-2">Available Leave Credits</h3>

        <CredentialContainers cred={creds?.prev} year="2025" />
        <CredentialContainers cred={creds?.current} year="2026" />
      </div>
    </div>
  );
};

export default Creds;
