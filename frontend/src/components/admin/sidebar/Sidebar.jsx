import React from "react";
import { Link, useLocation } from "react-router-dom";
import { removeToken } from "../../../utils/auth";
import "./Sidebar.css";

// React Icons
import { FaTachometerAlt, FaUsers, FaUserFriends, FaBook, FaFileInvoiceDollar, FaMoneyCheckAlt, FaSignOutAlt } from "react-icons/fa";

const Sidebar = () => {
  const location = useLocation();

  const handleLogout = () => {
    removeToken();
    window.location.href = "/admin/login";
  };

  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt />, path: "/admin/dashboard" },
{ name: "Staff", icon: <FaUsers />, path: "/admin/staff" },
    { name: "Guest", icon: <FaUserFriends />, path: "/admin/guest" },
    { name: "Bookings", icon: <FaBook />, path: "/admin/bookings" },
    { name: "Invoice", icon: <FaFileInvoiceDollar />, path: "/admin/invoice" },
    { name: "Expenses", icon: <FaMoneyCheckAlt />, path: "/admin/expenses" },
  ];

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Sankalp Yatri Nivas</h2>
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.name} className={location.pathname === item.path ? "active" : ""}>
            <Link to={item.path}>
              <span className="icon">{item.icon}</span>
              <span className="text">{item.name}</span>
            </Link>
          </li>
        ))}
        <li className="logout" onClick={handleLogout}>
          <FaSignOutAlt className="icon" />
          <span className="text">Logout</span>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
