import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from '../assets/farm-bg.jpg';
import "../app.css";

export default function Login({ setIsAuthenticated }) {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsAuthenticated(true);
    navigate("/dashboard");
  };

  return (
    <div
      className="centered-content"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        minHeight: "100vh"
      }}
    >
      <div className="form-glass">
        <div className="form-title">{isLogin ? "Login" : "Register"}</div>
        {isLogin ? (
          <form style={{ width: "100%" }} onSubmit={handleLogin}>
            <div className="input-list">
              <input className="input-main" type="text" placeholder="Name" required />
              <input className="input-main" type="text" placeholder="Email" required />
              <input className="input-main" type="password" placeholder="Password" required />
            </div>
            <button type="submit" className="action-btn">Login</button>
            <div className="switch-text">
              Don’t have an account?{" "}
              <span onClick={() => setIsLogin(false)} className="switch-link">
                Register
              </span>
            </div>
          </form>
        ) : (
          <form style={{ width: "100%" }}>
            <div className="input-list">
              <input className="input-main" type="text" placeholder="Name" required />
              <input className="input-main" type="text" placeholder="E-mail" required />
              <input className="input-main" type="text" placeholder="Mobile Number" required />
              <input className="input-main" type="password" placeholder="Password" required />
              <input className="input-main" type="password" placeholder="Confirm Password" required />
            </div>
            <div className="radio-group">
              <label>
                <input type="radio" name="role" value="farmer" required /> Farmer
              </label>
              <label>
                <input type="radio" name="role" value="retailer" /> Retailer
              </label>
              <label>
                <input type="radio" name="role" value="consumer" /> Consumer
              </label>
              <label>
                <input type="radio" name="role" value="wholesaler" /> Wholesaler
              </label>
            </div>
            <button type="submit" className="action-btn">Register</button>
            <div className="switch-text">
              Already have an account?{" "}
              <span onClick={() => setIsLogin(true)} className="switch-link">
                Login
              </span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
