import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';
import myImage from '../assets/images/myImage.png';

const Hero = () => {
  const [text, setText] = useState('');
  const roles = ['Frontend Developer'];

  useEffect(() => {
    let currentRoleIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;

    const type = () => {
      const currentRole = roles[currentRoleIndex];
      
      if (isDeleting) {
        setText(currentRole.substring(0, currentCharIndex - 1));
        currentCharIndex--;
      } else {
        setText(currentRole.substring(0, currentCharIndex + 1));
        currentCharIndex++;
      }

      if (!isDeleting && currentCharIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(type, 2000);
        return;
      }

      if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentRoleIndex = (currentRoleIndex + 1) % roles.length;
      }

      setTimeout(type, isDeleting ? 100 : 150);
    };

    type();
  }, []);

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Gloria_Sanyu_CV.pdf';
    link.download = 'Gloria_Sanyu_CV.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-new">
      <div className="hero-new-container">
        <motion.div 
          className="hero-new-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="hero-new-greeting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Hello, It's Me
          </motion.div>

          <motion.h1 
            className="hero-new-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Sanyu Gloria
          </motion.h1>

          <motion.div 
            className="hero-new-role"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            I'm a <span className="gradient-text-new">{text}</span>
            <span className="cursor-new">|</span>
          </motion.div>

          <motion.p 
            className="hero-new-description"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Passionate frontend developer focused on building responsive, user-friendly, 
            and interactive applications. I love solving problems, creating clean interfaces, 
            and continuously learning modern technologies.
          </motion.p>

          <motion.div 
            className="hero-new-buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <button className="btn-new-primary" onClick={handleDownloadCV}>
              <FaDownload /> Download CV
            </button>
          </motion.div>

          <motion.div 
            className="hero-new-social"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            {/* GitHub - opens in new tab */}
            <a 
              href="https://github.com/Sanyu-Gloria22" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            
            {/* LinkedIn - opens in new tab */}
            <a 
              href="https://linkedin.com/in/sanyu-gloria" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            
            {/* Email - opens default email client */}
            <a 
              href="mailto:sanyu@gloria243@gmail.com"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          className="hero-new-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="hero-image-wrapper">
            <img 
              src={myImage} 
              alt="Sanyu Gloria" 
              className="hero-new-photo"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;