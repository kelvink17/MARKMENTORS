import "../styles/Features.css";

function Features() {
  const features = [
    {
      icon: "🤖",
      title: "AI-Powered Algorithms",
      description:
        "Advanced machine learning models analyze market patterns and execute trades with precision.",
    },
    {
      icon: "🔗",
      title: "MT5 Integration",
      description:
        "Seamlessly connect your MetaTrader 5 account and start trading in minutes.",
    },
    {
      icon: "📊",
      title: "Real-Time Analytics",
      description:
        "Monitor your portfolio performance with live charts and comprehensive trading insights.",
    },
    {
      icon: "🔒",
      title: "Bank-Level Security",
      description:
        "Your data and funds are protected with military-grade encryption and security protocols.",
    },
    {
      icon: "⚙️",
      title: "Customizable Strategies",
      description:
        "Adjust risk levels, trading pairs, and strategies to match your investment goals.",
    },
    {
      icon: "📱",
      title: "Mobile Dashboard",
      description:
        "Track your trades and manage your bot from anywhere with our responsive platform.",
    },
  ];

  return (
    <section id="features" className="features-section">
      <div className="features-container">
        <div className="features-header">
          <div className="section-badge">Features</div>
          <h2 className="section-title">
            Everything You Need to
            <span className="gradient-text"> Dominate the Markets</span>
          </h2>
          <p className="section-description">
            Professional-grade trading tools designed for both beginners and
            experienced traders
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <div className="feature-arrow">→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
