import React from 'react';
import { FaHeart, FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="footer-logo">CompanyBot</h3>
            <p className="footer-tagline">
              Your intelligent AI assistant for company enquiries
            </p>
          </div>
          
          <div className="footer-links">
            <div className="link-column">
              <h4 className="links-title">Product</h4>
              <a href="/chat" className="footer-link">Chat Interface</a>
              <a href="/knowledge-base" className="footer-link">Knowledge Base</a>
              <a href="/admin" className="footer-link">Admin Dashboard</a>
            </div>
            
            <div className="link-column">
              <h4 className="links-title">Company</h4>
              <a href="/about" className="footer-link">About Us</a>
              <a href="/contact" className="footer-link">Contact</a>
              <a href="/privacy" className="footer-link">Privacy Policy</a>
              <a href="/terms" className="footer-link">Terms of Service</a>
            </div>
            
            <div className="link-column">
              <h4 className="links-title">Connect</h4>
              <a href="https://github.com" className="footer-link">
                <FaGithub /> GitHub
              </a>
              <a href="https://twitter.com" className="footer-link">
                <FaTwitter /> Twitter
              </a>
              <a href="https://linkedin.com" className="footer-link">
                <FaLinkedin /> LinkedIn
              </a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="copyright">
            © {currentYear} CompanyBot. Made with <FaHeart className="heart-icon" /> by Your Company.
          </p>
          <p className="version">Version 1.0.0</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;