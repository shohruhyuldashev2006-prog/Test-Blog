import Footer from "../../Layout/Footer";
import NavBar from "../../Layout/NavBar";
import "./Contact.css";

function Contact({ switchTheme }) {
  return (
    <div>
      <div className="navBar">
        <NavBar switchTheme={switchTheme} />
      </div>
      <div className="sub-title">
        <h1>Get In Touch</h1>
        <p className="p">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. <br />{" "}
          Voluptas, temporibus? Repellendus excepturi voluptatibus molestias{" "}
          <br />
          amet perspiciatis deleniti fugit? Voluptatum, laborum.
        </p>
      </div>
      <div className="container-blog">
        <form className="send-message">
          <div>
            <h3>Send us a message</h3>
            <p>Lorem ipsum dolor sit.</p>
          </div>
          <label>
            <h4>Full Name</h4>
            <input
              type="text"
              className="input-"
              placeholder="Enter your full name"
            />
          </label>

          <label className="">
            <h4>Email Address</h4>
            <input
              type="text"
              className="input-"
              placeholder="Enter your email"
            />
          </label>
          <label className="">
            <h4>Phone Number</h4>
            <input
              type="number"
              className="input-"
              placeholder="Enter your full name"
            />
          </label>
          <label
            htmlFor="
          "
            className=""
          >
            <h4>Message</h4>
            <textarea
              className="textarea"
              placeholder="Tell about your project"
            ></textarea>
          </label>
          <input type="submit" className="submit" value={"Send Message"} />
        </form>

        <div className="cards-">
          <div className="card-text">
            <h3>Contact Information</h3>
            <p>Lorem ipsum dolor sit.</p>
          </div>

          <div className="Contact">
            <img
              className="img-contact"
              src="https://cdn-icons-png.flaticon.com/128/9068/9068642.png"
              alt=""
            />
            <div className="text">
              <h3>Email</h3>

              <p>Hello@metablog.com </p>
              <p>we'll respond withing 24 hours</p>
            </div>
          </div>
          <div className="Contact">
            <img
              className="img-contact"
              src="https://cdn-icons-png.flaticon.com/128/724/724664.png"
              alt=""
            />
            <div className="text">
              <h3>Phone</h3>

              <p>+1(555) 123-4567 </p>
              <p>mon-fri 9Am-6Pm EST</p>
            </div>
          </div>
          <div className="Contact">
            <img
              className="img-contact"
              src="https://cdn-icons-png.flaticon.com/128/14035/14035451.png"
              alt=""
            />
            <div className="text">
              <h3>Office</h3>

              <p>123 Blog Street </p>
              <p>New York, NY 10001</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Contact;
