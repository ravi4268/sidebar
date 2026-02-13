import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const logos = ["AdminPro", "ControlHub", "MyPanel", "SecureAdmin"];

const Navbar = () => {
  const [logo, setLogo] = useState("");

  useEffect(() => {
    const randomLogo = logos[Math.floor(Math.random() * logos.length)];
    setLogo(randomLogo);
  }, []);

  return (
    <nav className="navbar">
      <div className="logo">{logo}</div>

      <ul className="nav-links">
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/users">Users</Link></li>
        <li><Link to="/reports">Reports</Link></li>
        <li><Link to="/settings">Settings</Link></li>
      </ul>

      <div className="admin-name">Admin</div>
    </nav>
  );
};

export default Navbar;