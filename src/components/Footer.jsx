import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
          
          <div className="footer-social">
            <a href="https://github.com/Sanyu-Gloria22" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="mailto:sanyugloria@email.com">
              <FaEnvelope />
            </a>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2026 Sanyu Gloria. All rights reserved.</p>
            <p>Built with <FaHeart style={{ color: '#ff6b6b' }} /> React.js</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;