import Post from "@components/Posts";
import PostSkeleton from "@pages/Home/PostSkeleton";
import { DateFormatter, MonthYearDisplay } from "@utils/DateFormatter";
import { firstNameOnly, NormalizeText } from "@utils/NormalizeText";
import React from "react";
import Header from "./Components/Header";
import Info from "./Components/Info";
import PostMissing from "./Components/Prompt/PostMissing";
import UserMissing from "./Components/Prompt/UserMissing";
import useProfile from "./Hooks/useProfile";

const Profile = () => {
  const { isLoading, isSuccess, isError, error, data, sameUser } = useProfile();

  let content = "";
  if (isLoading) {
    content = <PostSkeleton />;
  } else if (isSuccess) {
    const info = {
      username: data?.username,
      emp_id: data?.emp_id,
      bio: data?.bio,
      name:
        NormalizeText(data?.firstName) + " " + NormalizeText(data?.lastName),
      position: NormalizeText(data?.position),
      department: data?.department,
      division: data?.division,
      dob: MonthYearDisplay(data?.date_of_birth, "short"),
      dateHired: DateFormatter(data?.date_hired, "short"),
      coverPhoto: data?.cover_photo,
      contactNo: data?.contact_number,
      email: data?.email,
    };

    let postContent = "";
    if (data?.posts.length) {
      postContent = data?.posts.map((post, index) => (
        <Post key={index + 1} {...post} />
      ));
    } else {
      postContent = <PostMissing />;
    }

    content = (
      <>
        <Info sameUser={sameUser} userInfo={info} />
        {postContent}
      </>
    );
  } else if (isError) {
    console.error(error);
    content = <UserMissing />;
  }
  return (
    <>
      <Header />
      {content}
    </>
  );
};

export default Profile;
