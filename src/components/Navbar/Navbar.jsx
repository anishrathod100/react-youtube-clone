import React from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import menu_logo from "../../assets/menu.png";
import search from "../../assets/search.png";
import upload from "../../assets/upload.png";
import user from "../../assets/user_profile.jpg";
import notify from "../../assets/notification.png";
import more from "../../assets/more.png";
import { useData } from "../../context/DataContext";
import { Link } from "react-router-dom";
const Navbar = () => {
  const { setSidebar, setSearch } = useData();
  return (
    <nav className="navbar">
      <div className="logo">
        <img
          src={menu_logo}
          alt=""
          className="menu"
          onClick={() => setSidebar((prev) => (prev === false ? true : false))}
        />
        <Link to="/">
          <img src={logo} alt="" className="logo_img" />
        </Link>
      </div>

      <div className="search">
        <div className="box">
          <input
            type="search"
            placeholder="search here..."
            onChange={(e) => setSearch(e.target.value.toLowerCase())}
          />
          <img src={search} alt="" />
        </div>
      </div>

      <div className="icons">
        <img src={upload} alt="" />
        <img src={more} alt="" />
        <img src={notify} alt="" />
        <img src={user} alt="" className="userIcon" />
      </div>
    </nav>
  );
};

export default Navbar;
