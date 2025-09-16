import { useParams } from "react-router-dom";
import Footer from "../../Layout/Footer";
import NavBar from "../../Layout/NavBar";
import "./Blog.css";

function About({ posts, switchTheme }) {
  const { id } = useParams();
  const post = posts.find((p) => String(p.id) === id);

  console.log(post);

  if (!posts.length) {
    console.log("error");

    return <h2>Loading</h2>;
  }

  if (!post) {
    return <h2>Post not found</h2>;
  }

  const {
    type,
    imgUrl,
    title,
    author,
    date,
    imgAuthor,
    blogImgUrl,
    text1,
    text2,
    subtitle1,
    subtitle1text1,
    subtitle1text2,
    subtitle2,
    subtitle2text1,
    subtitle2text2,
    quote,
    subtitle3,
    subtitle3text,
    subtitle4,
    subtitle4text,
    subtitle5,
    subtitle5text,
    subtitle6,
    subtitle6text,
    subtitle7,
    subtitle7text,
  } = post;

  return (
    <div>
      <nav>
        <NavBar switchTheme={switchTheme} />
      </nav>
      <div className="main-cotainer">
        <a className="main-button">{type}</a>
        <div className="blog-info">
          <h1 className="title">{title}</h1>
          <span>
            <div className="author">
              <img src={imgAuthor} alt="" /> <p>{author} </p>
            </div>{" "}
            {date}
          </span>
        </div>
        <div>
          <img className="image" src={imgUrl} alt="" />
        </div>
        <div className="main-para">
          <div className="para">
            <p>{text1}</p>
            <p>{text2}</p>
          </div>
          <h2>{subtitle1}</h2>
          <div className="para">
            <p>{subtitle1text1}</p>
            <p>{subtitle1text2}</p>
          </div>
          <h2>{subtitle2}</h2>
          <div className="para">
            <p className="para-p">{subtitle2text1}</p>
            <p className="para-p">{subtitle2text2}</p>
          </div>
        </div>
        <div className="quote">
          <p>“ {quote}”</p>
        </div>
        <div>
          <img src={blogImgUrl} alt="" />
        </div>
        <div className="Smartly">
          <h2>{subtitle3}</h2>
          <p>{subtitle3text}</p>
        </div>
        <div className="stay-safe">
          <h2>{subtitle4}</h2>
          <p>{subtitle4text}</p>
        </div>
        <div className="immerse">
          <h2>{subtitle5}</h2>
          <p>{subtitle5text}</p>
        </div>
        <div className="capture-memories">
          <h2>{subtitle6}</h2>
          <p>{subtitle6text}</p>
        </div>
        <div className="conclusion">
          <h2>{subtitle7}</h2>
          <p>{subtitle7text}</p>
        </div>
      </div>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default About;
