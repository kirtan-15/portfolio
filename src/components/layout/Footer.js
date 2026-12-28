import React from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../../Data/profile';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const findMe = [
    { name: 'GitHub', url: profile.github },
    { name: 'LinkedIn', url: profile.linkedin },
    { name: 'Resume', url: profile.resume }
  ].filter((link) => link.url);

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Section */}
            <div className="footer-brand">
              <Link to="/" className="footer-logo">
                <span className="logo-text">KS</span>
                <span className="logo-dot">.</span>
              </Link>
              <p className="footer-tagline">
                Software developer building Android and web apps, most interested in AI engineering.
              </p>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h3 className="footer-title">Quick Links</h3>
              <ul className="footer-links">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="footer-link">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Find Me */}
            <div className="footer-section">
              <h3 className="footer-title">Find Me</h3>
              <ul className="footer-links">
                {findMe.map((link) => (
                  <li key={link.name}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="footer-link">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-section">
              <h3 className="footer-title">Get In Touch</h3>
              <ul className="footer-links">
                <li>
                  <a href={`mailto:${profile.email}`} className="footer-link">
                    {profile.email}
                  </a>
                </li>
                <li>
                  <span className="footer-text">📍 Gujarat, India</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom">
            <p className="copyright">
              © {currentYear} Kirtan Soni. All rights reserved.
            </p>
            <p className="footer-credit">
              Built with React
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
