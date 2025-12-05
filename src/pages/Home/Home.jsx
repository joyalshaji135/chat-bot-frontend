import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaComments, 
  FaDatabase, 
  FaChartLine, 
  FaUserFriends,
  FaRocket,
  FaShieldAlt,
  FaLightbulb
} from 'react-icons/fa';
import './Home.css';

const HomePage = () => {
  const features = [
    {
      icon: <FaComments />,
      title: 'Smart Chat Interface',
      description: 'AI-powered conversations with instant responses',
      color: '#4361ee'
    },
    {
      icon: <FaDatabase />,
      title: 'Knowledge Base',
      description: 'Access to comprehensive company information',
      color: '#7209b7'
    },
    {
      icon: <FaChartLine />,
      title: 'Advanced Analytics',
      description: 'Track queries and improve responses',
      color: '#4cc9f0'
    },
    {
      icon: <FaUserFriends />,
      title: 'Human Escalation',
      description: 'Seamless handoff to human agents',
      color: '#f8961e'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Secure & Private',
      description: 'Enterprise-grade security and privacy',
      color: '#4ade80'
    },
    {
      icon: <FaLightbulb />,
      title: 'Continuous Learning',
      description: 'Improves with every interaction',
      color: '#f72585'
    }
  ];

  const stats = [
    { label: 'Questions Answered', value: '10,234+' },
    { label: 'Success Rate', value: '94.5%' },
    { label: 'Response Time', value: '<2s' },
    { label: 'Active Users', value: '2,150+' }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="gradient-text">Company Assistant</span>
          </h1>
          <p className="hero-description">
            Your intelligent AI-powered chatbot for instant answers about products, 
            services, policies, and support. Available 24/7 to help your team.
          </p>
          <div className="hero-actions">
            <Link to="/chat" className="btn btn-primary btn-lg">
              <FaRocket /> Start Chatting
            </Link>
            <Link to="/knowledge-base" className="btn btn-secondary btn-lg">
              <FaDatabase /> Explore Knowledge
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="chat-bubble-preview">
            <div className="bubble user">How can I reset my password?</div>
            <div className="bubble bot">
              You can reset your password by visiting the login page and clicking 
              "Forgot Password". You'll receive an email with reset instructions.
            </div>
            <div className="bubble user">What are your business hours?</div>
            <div className="bubble bot typing">
              <div className="typing-dots">
                <div className="dot"></div>
                <div className="dot"></div>
                <div className="dot"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">Powerful Features</h2>
          <p className="section-subtitle">
            Everything you need for seamless customer and employee support
          </p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div 
                className="feature-icon" 
                style={{ backgroundColor: `${feature.color}15`, color: feature.color }}
              >
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Transform Your Support?</h2>
          <p className="cta-description">
            Join hundreds of companies using our AI assistant to improve 
            customer satisfaction and reduce support costs.
          </p>
          <div className="cta-actions">
            <Link to="/chat" className="btn btn-primary btn-xl">
              <FaComments /> Try Free Demo
            </Link>
            <Link to="/admin" className="btn btn-outline btn-xl">
              <FaChartLine /> View Dashboard
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;