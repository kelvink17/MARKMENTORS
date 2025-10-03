"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";

function SignIn() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle sign in logic here
    navigate("/dashboard");
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="auth-page">
      <div className="auth-background">
        <div className="auth-glow auth-glow-1"></div>
        <div className="auth-glow auth-glow-2"></div>
      </div>

      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo" onClick={() => navigate("/")}>
              <div className="logo-icon">M</div>
              <span className="logo-text">MARK MENTORS</span>
            </div>
            <h1 className="auth-title">Welcome Back</h1>
            <p className="auth-subtitle">
              Sign in to access your trading dashboard
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-input"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#forgot" className="forgot-link">
                Forgot password?
              </a>
            </div>

            <button type="submit" className="auth-btn">
              Sign In
              <span className="btn-arrow">→</span>
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Don't have an account?{" "}
              <a href="/register" className="auth-link">
                Sign up
              </a>
            </p>
          </div>
        </div>

        <div className="auth-visual">
          <div className="visual-card">
            <div className="visual-header">
              <div className="visual-dot"></div>
              <div className="visual-dot"></div>
              <div className="visual-dot"></div>
            </div>
            <div className="visual-content">
              <div className="code-line">
                <span className="code-keyword">const</span>{" "}
                <span className="code-variable">profit</span> ={" "}
                <span className="code-function">calculateReturns</span>();
              </div>
              <div className="code-line">
                <span className="code-keyword">if</span> (profit &gt;{" "}
                <span className="code-number">0</span>) {"{"}
              </div>
              <div className="code-line code-indent">
                <span className="code-function">celebrate</span>();
              </div>
              <div className="code-line">{"}"}</div>
            </div>
            <div className="visual-stats">
              <div className="visual-stat">
                <div className="stat-label">Active Trades</div>
                <div className="stat-value">24</div>
              </div>
              <div className="visual-stat">
                <div className="stat-label">Win Rate</div>
                <div className="stat-value success">94.2%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
