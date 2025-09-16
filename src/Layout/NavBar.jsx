import "./NavBar.css";
import Logo from "/img/Logo.svg";
import Search from "/img/Search.svg";

// import hamburger from "/img/hamburger.png";

import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

function NavBar({ switchTheme, search, setSearch }) {
  const [isopen, setIsOpen] = useState(false);

  const [isChecked, setIsChecked] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsChecked(true);
    }
  }, []);

  const handleChange = (e) => {
    setIsChecked(e.target.checked);
    switchTheme(e);
  };

  useEffect(() => {
    if (isopen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isopen]);
  return (
    <div className="container-nav">
      <nav className="nav">
        <div className="logo">
          <Link to={"/"}>
            <img src={Logo} alt="" />
          </Link>
        </div>
        <ul className={isopen ? "nav-links active" : "nav-links"}>
          <li>
            {" "}
            <NavLink to={"/"}>Home</NavLink>
          </li>
          <li>
            <NavLink to={"/about"}>About</NavLink>
          </li>
          <li>
            <NavLink to={"/contact"}>Contact</NavLink>
          </li>

          <div className="nav-input">
            <input
              type="text"
              className="input1"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <img src={Search} alt="" />
          </div>
        </ul>

        <div className="nav-icons">
          <div className="wrapper">
            <label className="switch">
              <input
                type="checkbox"
                onChange={handleChange}
                checked={isChecked}
              />
              <span className="slider round"></span>
            </label>
          </div>
        </div>
        <div onClick={() => setIsOpen(!isopen)} className="burger">
          <div className="line1"></div>
          <div className="line2"></div>
          <div className="line3"></div>
        </div>
      </nav>
    </div>
  );
}

export default NavBar;
