import React from "react";
import { Link, Outlet } from "react-router-dom";
import "./Layout.css";

const AdminLayout = () => {
  return (
    <div className="admin-container">
      
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">AdminPro</div>
      </nav>

      <div className="content-area">
        
        {/* Sidebar */}
        <div className="sidebar">
          <ul>
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/users">Users</Link></li>
            <li>Plans</li>
            <li>Subscription</li>
            <li>User Details</li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="main-content">
          <Outlet />
        </div>

      </div>
    </div>
  );
};

export default AdminLayout;