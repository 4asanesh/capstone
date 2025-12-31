import React from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";
import ChatIcon from '@mui/icons-material/Chat';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ThreePIcon from '@mui/icons-material/ThreeP';
import PersonIcon from '@mui/icons-material/Person';

const navItems = [
  { to: "/browse", label: "Browse Coaches", icon: "user" },
  { to: "/requests", label: "My Requests", icon: "requests" },
  { to: "/messages", label: "Messages", icon: "messages" },
  { to: "/profile", label: "Profile", icon: "profile" },
];

function Icon({ name }) {
  switch (name) {
    case "user":
      return (
          <PersonIcon/>
      );
    case "requests":
          return (
              <ThreePIcon/>
      );
    case "messages":
          return (
              <ChatIcon/>
      );
    case "profile":
          return (
              <AccountCircleIcon/> 
      );
    default:
      return null;
  }
}

export default function Header() {
  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="logo-wrap" role="img" aria-label="Logo">
          Logo
        </div>

        <nav className="nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <span className="nav-icon">
                <Icon name={item.icon} />
              </span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
