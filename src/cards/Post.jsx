import "./post.css";
import { useNavigate } from "react-router-dom";

const Post = ({ id, imgUrl, type, title, author, date, imgAuthor }) => {
  const navigate = useNavigate();
  const handleClick = () => {
    console.log("navigate ishladi", id);

    navigate(`/${id}`);
  };

  return (
    <div onClick={handleClick} className="post-container">
      <div className="cards">
        <img className="img" src={imgUrl} />
        <div className="technology">
          <a onClick={(e) => e.preventDefault()} href={"#"}>
            {type}
          </a>
        </div>
        <div className="Title">
          <p>{title}</p>
        </div>

        <div className="Short_Info">
          <img className="author-img" src={imgAuthor} alt="" />
          <p>{author}</p>
          <p>{date}</p>
        </div>
      </div>
    </div>
  );
};

export default Post;
