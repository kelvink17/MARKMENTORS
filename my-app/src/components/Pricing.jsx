"use client";
import { useNavigate } from "react-router-dom";
import "../styles/Pricing.css";

function Pricing() {
  const navigate = useNavigate();

  return (
    <section id="pricing" className="pricing-section">
      <div className="pricing-container">
        <div className="pricing-header">
          <div className="section-badge">Pricing</div>
          <h2 className="section-title">
            Simple, Transparent
            <span className="gradient-text"> Pricing</span>
          </h2>
          <p className="section-description">
            Start trading with our elite bot for just $100/month. Cancel
            anytime.
          </p>
        </div>

        <div className="pricing-card-wrapper">
          <div className="pricing-card featured">
            <div className="pricing-badge">Most Popular</div>
            <div className="pricing-header-content">
              <h3 className="pricing-plan">Pro Trader</h3>
              <div className="pricing-amount">
                <span className="currency">$</span>
                <span className="price">100</span>
                <span className="period">/month</span>
              </div>
              <p className="pricing-subtitle">Everything you need to succeed</p>
            </div>

            <ul className="pricing-features">
              <li className="feature-item">
                <span className="check-icon">✓</span>
                <span>24/7 Automated Trading</span>
              </li>
              <li className="feature-item">
                <span className="check-icon">✓</span>
                <span>MT5 Integration</span>
              </li>
              <li className="feature-item">
                <span className="check-icon">✓</span>
                <span>Real-Time Analytics Dashboard</span>
              </li>
              <li className="feature-item">
                <span className="check-icon">✓</span>
                <span>Advanced AI Algorithms</span>
              </li>
              <li className="feature-item">
                <span className="check-icon">✓</span>
                <span>Risk Management Tools</span>
              </li>
              <li className="feature-item">
                <span className="check-icon">✓</span>
                <span>Priority Support</span>
              </li>
              <li className="feature-item">
                <span className="check-icon">✓</span>
                <span>Mobile Access</span>
              </li>
              <li className="feature-item">
                <span className="check-icon">✓</span>
                <span>Unlimited Trades</span>
              </li>
            </ul>

            <button
              className="pricing-btn"
              onClick={() => navigate("/register")}
            >
              Get Started Now
              <span className="btn-arrow">→</span>
            </button>

            <div className="pricing-note">
              <span className="note-icon">🔒</span>
              Cancel anytime. No hidden fees.
            </div>
          </div>
        </div>

        <div className="pricing-faq">
          <h3 className="faq-title">How it works</h3>
          <div className="faq-grid">
            <div className="faq-item">
              <div className="faq-number">1</div>
              <div className="faq-content">
                <h4>Sign Up</h4>
                <p>Create your account in less than 2 minutes</p>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-number">2</div>
              <div className="faq-content">
                <h4>Connect MT5</h4>
                <p>Link your MetaTrader 5 account securely</p>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-number">3</div>
              <div className="faq-content">
                <h4>Start Trading</h4>
                <p>Activate your bot and watch it trade 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
