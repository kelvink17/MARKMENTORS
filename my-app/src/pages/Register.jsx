"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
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
            <h1 className="auth-title">Start Trading Today</h1>
            <p className="auth-subtitle">
              Create your account and join elite traders worldwide
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="fullName"
                className="form-input"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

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

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-input"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input type="checkbox" required />
                <span>I agree to the Terms of Service and Privacy Policy</span>
              </label>
            </div>

            <button type="submit" className="auth-btn">
              Create Account
              <span className="btn-arrow">→</span>
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Already have an account?{" "}
              <a href="/signin" className="auth-link">
                Sign in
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
                <span className="code-keyword">async function</span>{" "}
                <span className="code-function">startTrading</span>
                () {"{"}
              </div>
              <div className="code-line code-indent">
                <span className="code-keyword">const</span>{" "}
                <span className="code-variable">bot</span> ={" "}
                <span className="code-keyword">await</span>{" "}
                <span className="code-function">initializeBot</span>();
              </div>
              <div className="code-line code-indent">
                <span className="code-variable">bot</span>.
                <span className="code-function">connect</span>(
                <span className="code-string">'MT5'</span>);
              </div>
              <div className="code-line code-indent">
                <span className="code-variable">bot</span>.
                <span className="code-function">trade</span>();
              </div>
              <div className="code-line">{"}"}</div>
            </div>
            <div className="visual-stats">
              <div className="visual-stat">
                <div className="stat-label">New Users Today</div>
                <div className="stat-value">127</div>
              </div>
              <div className="visual-stat">
                <div className="stat-label">Total Profit</div>
                <div className="stat-value success">$2.4M</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
