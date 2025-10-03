"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [botActive, setBotActive] = useState(true);
  const [subscriptionActive] = useState(true);

  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <div className="dashboard-nav-content">
          <div className="dashboard-logo" onClick={() => navigate("/")}>
            <div className="logo-icon">M</div>
            <span className="logo-text">MARK MENTORS</span>
          </div>
          <div className="dashboard-nav-actions">
            <button className="nav-btn">Settings</button>
            <button className="nav-btn" onClick={() => navigate("/")}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Trading Dashboard</h1>
            <p className="dashboard-subtitle">
              Monitor your automated trading performance
            </p>
          </div>
          <div className="subscription-badge">
            <span className="badge-dot"></span>
            {subscriptionActive ? "Active Subscription" : "Inactive"}
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card bot-status-card">
            <div className="card-header">
              <h3 className="card-title">Bot Status</h3>
              <div
                className={`status-indicator ${
                  botActive ? "active" : "inactive"
                }`}
              >
                <span className="status-dot"></span>
                {botActive ? "Active" : "Inactive"}
              </div>
            </div>
            <div className="bot-controls">
              <button
                className={`bot-btn ${botActive ? "stop" : "start"}`}
                onClick={() => setBotActive(!botActive)}
              >
                {botActive ? "Stop Bot" : "Start Bot"}
              </button>
              <p className="bot-info">
                {botActive
                  ? "Your bot is actively trading on your MT5 account"
                  : "Activate your bot to start automated trading"}
              </p>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">Account Balance</h3>
            </div>
            <div className="balance-display">
              <div className="balance-amount">$12,847.32</div>
              <div className="balance-change positive">+$1,247.82 (10.7%)</div>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">Today's Profit</h3>
            </div>
            <div className="balance-display">
              <div className="balance-amount">$347.21</div>
              <div className="balance-change positive">+2.8%</div>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">Win Rate</h3>
            </div>
            <div className="balance-display">
              <div className="balance-amount">87.3%</div>
              <div className="balance-change">Last 30 days</div>
            </div>
          </div>
        </div>

        <div className="dashboard-grid-2">
          <div className="dashboard-card chart-card">
            <div className="card-header">
              <h3 className="card-title">Performance Chart</h3>
              <div className="chart-tabs">
                <button className="chart-tab active">1D</button>
                <button className="chart-tab">1W</button>
                <button className="chart-tab">1M</button>
                <button className="chart-tab">1Y</button>
              </div>
            </div>
            <div className="chart-container">
              <div className="chart-line-graph">
                <svg viewBox="0 0 400 200" className="chart-svg">
                  <defs>
                    <linearGradient
                      id="chartGradient"
                      x1="0%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop
                        offset="0%"
                        stopColor="var(--color-primary)"
                        stopOpacity="0.3"
                      />
                      <stop
                        offset="100%"
                        stopColor="var(--color-primary)"
                        stopOpacity="0"
                      />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0 150 L 50 120 L 100 140 L 150 90 L 200 110 L 250 70 L 300 85 L 350 50 L 400 60"
                    fill="none"
                    stroke="var(--color-primary)"
                    strokeWidth="3"
                    className="chart-path"
                  />
                  <path
                    d="M 0 150 L 50 120 L 100 140 L 150 90 L 200 110 L 250 70 L 300 85 L 350 50 L 400 60 L 400 200 L 0 200 Z"
                    fill="url(#chartGradient)"
                    className="chart-area"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">Recent Trades</h3>
            </div>
            <div className="trades-list">
              <div className="trade-item">
                <div className="trade-info">
                  <div className="trade-pair">EUR/USD</div>
                  <div className="trade-time">2 minutes ago</div>
                </div>
                <div className="trade-profit positive">+$24.50</div>
              </div>
              <div className="trade-item">
                <div className="trade-info">
                  <div className="trade-pair">GBP/JPY</div>
                  <div className="trade-time">15 minutes ago</div>
                </div>
                <div className="trade-profit positive">+$18.30</div>
              </div>
              <div className="trade-item">
                <div className="trade-info">
                  <div className="trade-pair">USD/CAD</div>
                  <div className="trade-time">32 minutes ago</div>
                </div>
                <div className="trade-profit negative">-$12.10</div>
              </div>
              <div className="trade-item">
                <div className="trade-info">
                  <div className="trade-pair">AUD/USD</div>
                  <div className="trade-time">1 hour ago</div>
                </div>
                <div className="trade-profit positive">+$31.20</div>
              </div>
              <div className="trade-item">
                <div className="trade-info">
                  <div className="trade-pair">EUR/GBP</div>
                  <div className="trade-time">1 hour ago</div>
                </div>
                <div className="trade-profit positive">+$27.80</div>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-card subscription-card">
          <div className="card-header">
            <h3 className="card-title">Subscription Management</h3>
          </div>
          <div className="subscription-content">
            <div className="subscription-info">
              <div className="subscription-plan">
                <div className="plan-name">Pro Trader Plan</div>
                <div className="plan-price">$100/month</div>
              </div>
              <div className="subscription-details">
                <div className="detail-item">
                  <span className="detail-label">Next billing date:</span>
                  <span className="detail-value">March 15, 2025</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Status:</span>
                  <span className="detail-value success">Active</span>
                </div>
              </div>
            </div>
            <div className="subscription-actions">
              <button className="subscription-btn primary">
                Renew Subscription
              </button>
              <button className="subscription-btn secondary">
                Cancel Subscription
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
