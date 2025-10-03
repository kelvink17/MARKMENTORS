"use client";

import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Hero.css";

function Hero() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 100;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 215, 0, 0.5)";
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      // Draw connections
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(255, 215, 0, ${
              0.2 * (1 - distance / 150)
            })`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />

      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          AI-Powered Trading Excellence
        </div>

        <h1 className="hero-title">
          <span className="title-line">Automated Trading</span>
          <span className="title-line gradient-text">That Never Sleeps</span>
        </h1>

        <p className="hero-description">
          Connect your MT5 account to our elite trading bot and watch your
          portfolio grow 24/7. Advanced algorithms, real-time execution, and
          professional-grade strategies at your fingertips.
        </p>

        <div className="hero-actions">
          <button
            className="hero-btn-primary"
            onClick={() => navigate("/register")}
          >
            Start Trading Now
            <span className="btn-arrow">→</span>
          </button>
          <button className="hero-btn-secondary">
            <span className="play-icon">▶</span>
            Watch Demo
          </button>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-value">$2.4M+</div>
            <div className="stat-label">Trading Volume</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-value">98.7%</div>
            <div className="stat-label">Success Rate</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-value">24/7</div>
            <div className="stat-label">Active Trading</div>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="trading-card">
          <div className="card-header">
            <div className="card-title">Live Trading</div>
            <div className="status-badge">
              <span className="status-dot"></span>
              Active
            </div>
          </div>
          <div className="card-chart">
            <div className="chart-line"></div>
            <div className="chart-bars">
              <div className="bar" style={{ height: "60%" }}></div>
              <div className="bar" style={{ height: "80%" }}></div>
              <div className="bar" style={{ height: "45%" }}></div>
              <div className="bar" style={{ height: "90%" }}></div>
              <div className="bar" style={{ height: "70%" }}></div>
              <div className="bar" style={{ height: "95%" }}></div>
              <div className="bar" style={{ height: "75%" }}></div>
            </div>
          </div>
          <div className="card-stats">
            <div className="card-stat">
              <div className="card-stat-label">Profit Today</div>
              <div className="card-stat-value positive">+$1,247.82</div>
            </div>
            <div className="card-stat">
              <div className="card-stat-label">Win Rate</div>
              <div className="card-stat-value">87.3%</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
