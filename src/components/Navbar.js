import React from "react";
import { NavLink } from "react-router-dom";
import "./css/Navbar.css";

export default function Navbar() {
  const role = localStorage.getItem("role"); // Admin or Staff

  // Define all nav items
  const allNavItems = [
    { name: "Dashboard", icon: "📊", path: "/" },
    { name: "Staff", icon: "👨‍🏫", path: "/staff" },
    { name: "Students", icon: "🎓", path: "/students" },
    { name: "Fees", icon: "💰", path: "/fees" },
    { name: "Attendance", icon: "📝", path: "/attendance" },
    { name: "Timetable", icon: "📅", path: "/timetable" },
    { name: "Exams", icon: "🧾", path: "/exams" },
    { name: "Library", icon: "📚", path: "/library" },
    { name: "Staff Attendance", icon: "🧑", path: "/staff-attendance" },
    { name: "Staff Fees", icon: "💵", path: "/staff-fees" },
  ];

  // Staff sees only student-related pages
  const staffNavItems = [
    { name: "Dashboard", icon: "📊", path: "/" },
    { name: "Students", icon: "🎓", path: "/students" },
    { name: "Attendance", icon: "📝", path: "/attendance" },
    { name: "Timetable", icon: "📅", path: "/timetable" },
    { name: "Exams", icon: "🧾", path: "/exams" },
    { name: "Library", icon: "📚", path: "/library" },
  ];

  const navItems = role === "Admin" ? allNavItems : staffNavItems;

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  return (
    <div className="sidebar">
      <h2>🏫 School Admin</h2>
      <ul>
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {item.icon} {item.name}
            </NavLink>
          </li>
        ))}
        <li>
          <button className="logout-btn" onClick={handleLogout}>
            🔓 Logout
          </button>
        </li>
      </ul>
    </div>
  );
}
