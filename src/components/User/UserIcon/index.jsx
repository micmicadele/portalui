import { Avatar } from "@components/ui/Avatar";
import React, { useEffect, useState } from "react";
import defaultIcon from "@assets/defaultUser.png";

const UserIcon = ({ employeeId, size = "", onClick }) => {
  const [userImageSrc, setUserImageSrc] = useState("");
  const image_type = ["png", "jpeg", "jpg"];

  const employeeApi = "http://10.128.0.177:9000/photo";

  useEffect(() => {
    const checkImage = () => {
      image_type.forEach((type) => {
        let imageSrc = `${employeeApi}/${employeeId}.${type}`;
        let img = new Image();
        img.src = imageSrc;
        img.onload = () => {
          setUserImageSrc(imageSrc);
        };
        img.onerror = () => {};
      });
    };

    if (`${employeeId}` != "undefined") {
    } else {
      setUserImageSrc(defaultIcon);
    }

    if (employeeId && employeeId !== "undefined") checkImage();

    return () => {};
  }, [employeeId]);

  return (
    <Avatar
      src={userImageSrc}
      onClick={onClick}
      size={size}
      alt={`${employeeId} Profile Picture`}
    />
  );
};

export default UserIcon;
