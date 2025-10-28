import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart, FaDownload } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    { icon: <FaEnvelope />, href: 'mailto:kodalishalem@gmail.com', label: 'Email' },
    { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/shalemkodali/', label: 'LinkedIn' },
    { icon: <FaGithub />, href: 'https://github.com/Shalemkodali', label: 'GitHub' }
  ];

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3 className="footer-logo">
              <span className="logo-highlight">Shalem</span> Kodali
            </h3>
            <p className="footer-tagline">
              Building innovative solutions through data, code, and creativity.
            </p>
            <div className="footer-social">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="footer-social-link"
                  aria-label={link.label}
                  target={link.href.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-links">
            <h4 className="footer-links-title">Quick Links</h4>
            <ul className="footer-links-list">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="footer-link">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact">
            <h4 className="footer-contact-title">Let's Connect</h4>
            <p className="footer-contact-text">
              I'm always open to discussing new opportunities, 
              innovative projects, or potential collaborations.
            </p>
            <div className="footer-cta-group">
              <a href="#contact" className="footer-cta">
                Get In Touch
              </a>
              <a 
                href="https://docs.google.com/document/d/1CDHBCZz0E2CnvN-zRvTyZMd9ulI1uDaW/view" 
                target="_blank"
                rel="noopener noreferrer"
                className="footer-cta footer-cta-secondary"
              >
                <FaDownload /> Resume
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} Shalem Kodali. All rights reserved.
          </p>
          <p className="footer-made-with">
            Made with <FaHeart className="heart-icon" /> and React
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


