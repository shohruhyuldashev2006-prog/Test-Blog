import vector from "/img/vector.png";
import Logo from "/img/Logo.svg";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container-footer">
        <div className="info">
          <div className="about">
            <h2>About:</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam
            </p>
          </div>
          <div className="email">
            <p>
              <strong> Email </strong>: info@jstemplate.net
            </p>
            <p>
              <span> Phone </span> : 880 123 456 789
            </p>
          </div>
        </div>

        <div className="link">
          <div className="quick-list">
            <h2>Quick Link</h2>
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Blog</a>
            <a href="#">Archived</a>
            <a href="#">Author</a>
            <a href="#">Contact</a>
          </div>

          <div className="category-link">
            <h2>Category</h2>
            <a href="#">Lifestyle</a>
            <a href="#">Technology</a>
            <a href="#">Travel</a>
            <a href="#">Business</a>
            <a href="#">Economy</a>
            <a href="#">Sports</a>
          </div>
        </div>
        <div className="m-newsletter">
          <h2 className="title">Weekly Newsletter</h2>
          <p>Get blog articles and offers via email</p>

          <div className="input-wrapper">
            <img src={vector} className="vector" alt="" />
            <input type="text" className="input" placeholder="Your Email" />
          </div>
          <button className="button">subscribe</button>
        </div>
      </div>

      <div className="Copyright">
        <div className="Copyright-Info">
          <img className="logo" src={Logo} alt="" />
          <p>© JS Template 2023. All Rights Reserved</p>
        </div>
        <div className="link2">
          <a href="#">Terms of Use</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
