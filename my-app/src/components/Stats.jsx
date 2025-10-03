import "../styles/Stats.css";

function Stats() {
  return (
    <section className="stats-section">
      <div className="stats-container">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-number">156%</div>
            <div className="stat-text">Average Annual Return</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⚡</div>
            <div className="stat-number">&lt;50ms</div>
            <div className="stat-text">Execution Speed</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🛡️</div>
            <div className="stat-number">100%</div>
            <div className="stat-text">Secure Encryption</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🌍</div>
            <div className="stat-number">24/7</div>
            <div className="stat-text">Global Markets</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
