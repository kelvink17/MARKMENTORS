import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon">M</div>
              <span className="logo-text">MARK MENTORS</span>
            </div>
            <p className="footer-tagline">
              Elite trading automation for the modern investor
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4 className="footer-title">Product</h4>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="#about">About</a>
            </div>

            <div className="footer-column">
              <h4 className="footer-title">Support</h4>
              <a href="#help">Help Center</a>
              <a href="#docs">Documentation</a>
              <a href="#contact">Contact</a>
            </div>

            <div className="footer-column">
              <h4 className="footer-title">Legal</h4>
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#disclaimer">Risk Disclaimer</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2025 MARK MENTORS. All rights reserved.
          </p>
          <div className="footer-social">
            <a href="#twitter" className="social-link">
              Twitter
            </a>
            <a href="#linkedin" className="social-link">
              LinkedIn
            </a>
            <a href="#discord" className="social-link">
              Discord
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
