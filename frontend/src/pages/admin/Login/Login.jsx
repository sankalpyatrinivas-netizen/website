import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAdmin } from "../../../api/authService"; // can rename to loginUser if unified
import { setToken } from "../../../utils/auth"; // or setStaffToken
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await loginAdmin(email, password); // unified API endpoint for staff/admin
      setToken(data.token); // store token
      navigate("/admin/dashboard"); // redirect to common dashboard
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <img src='../../../assets/images/logo.png' alt="Sankalp Yatri Nivas" className="login-logo" />
        <h2 className="login-title">Sankalp Yatri Nivas Login</h2>

        {error && <p className="login-error">{error}</p>}

        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
            className="login-input"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
            className="login-input"
          />
          <button type="submit" className="login-button">Login</button>
        </form>

        <p className="login-footer">&copy; 2025 Sankalp Yatri Nivas</p>
      </div>
    </div>
  );
};

export default Login;
