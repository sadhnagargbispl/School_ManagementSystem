import React, { useState } from "react";
import "./css/Login.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "Admin", // Admin or Staff
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { username, password, role } = form;
    if (!username || !password) {
      alert("⚠️ Please fill all fields!");
      return;
    }

    if (role === "Admin" && username === "admin" && password === "admin123") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "Admin");
      navigate("/"); // dashboard
    } else if (role === "Staff" && username === "staff" && password === "staff123") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "Staff");
      navigate("/"); // dashboard
    } else {
      alert("❌ Invalid credentials!");
    }
  };

  return (
    <div className="login-container">
      <h1>🏫 School Management Login</h1>
      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        <select name="role" value={form.role} onChange={handleChange}>
          <option>Admin</option>
          <option>Staff</option>
        </select>
        <button type="submit">🔑 Login</button>
      </form>
    </div>
  );
}
