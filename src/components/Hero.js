import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaFileDownload } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-shape shape-1"></div>
        <div className="hero-shape shape-2"></div>
        <div className="hero-shape shape-3"></div>
      </div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-greeting">
            <span className="wave">👋</span> Hello, I'm
          </div>
          
          <h1 className="hero-title">
            Shalem Kodali
          </h1>
          
          <div className="hero-subtitle">
            <span className="typing-text">Information Systems Graduate Student</span>
          </div>
          
          <p className="hero-description">
            Specializing in <span className="highlight">Data Analytics</span>, 
            <span className="highlight"> Software Development</span>, and 
            <span className="highlight"> Project Management</span>
          </p>
          
          <div className="hero-location">
            📍 Saint Louis, MO
          </div>
          
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">
              Get In Touch
            </a>
            <a 
              href="https://docs.google.com/document/d/1CDHBCZz0E2CnvN-zRvTyZMd9ulI1uDaW/view" 
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <FaDownload /> View Resume
            </a>
          </div>
          
          <div className="hero-social">
            <a 
              href="mailto:kodalishalem@gmail.com" 
              className="social-link"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
            <a 
              href="https://www.linkedin.com/in/shalemkodali/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-link"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a 
              href="https://github.com/Shalemkodali" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-link"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
          </div>
        </div>
        
        <div className="hero-image">
          <div className="image-placeholder">
            <div className="profile-card">
              <div className="card-glow"></div>
              <div className="avatar-placeholder">
                <img 
                  src="/profile.jpg" 
                  alt="Shalem Kodali" 
                  className="profile-photo"
                />
              </div>
              <div className="status-badge">
                <span className="status-dot"></span>
                Available for opportunities
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <p>Scroll Down</p>
      </div>
    </section>
  );
};

export default Hero;


