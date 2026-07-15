import SentimentVeryDissatisfiedIcon from "@mui/icons-material/SentimentVeryDissatisfied";

let fontSize = {
  fontSize: "100px",
};

const PostNotFound = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="flex flex-col mt-[50px] justify-center items-center">
        <SentimentVeryDissatisfiedIcon
          className="text-gray-300"
          style={fontSize}
        />
        <div className="text-center font-bold text-xl mt-4 text-gray-300">
          This post might not exist or is no longer available
        </div>
        <div className="text-xs text-gray-400">
          This post might have been deleted, or the user searched is not yet
          post a single post.
        </div>
      </div>
    </div>
  );
};

export default PostNotFound;
