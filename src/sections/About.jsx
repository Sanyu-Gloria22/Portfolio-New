import React from 'react';
import { motion } from 'framer-motion';
import myImage from '../assets/images/No Background pic of me.png';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>About Me</h2>
          <div className="underline"></div>
        </motion.div>

        <div className="about-content">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="about-image"
          >
            <img 
              src={myImage} 
              alt="Sanyu Gloria" 
              className="profile-image"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="about-text"
          >
            <h3>My Journey & Passion</h3>
            <p>
              I started my coding journey with a passion for creating beautiful, functional web experiences. 
              Over the past year, I've worked on various projects that challenged me to grow as a developer.
            </p>
            <p>
              What drives me is the ability to turn ideas into reality through code. I believe that great 
              websites should be accessible, performant, and enjoyable to use.
            </p>
            <p>
              When I'm not coding, I enjoy learning new technologies, contributing to open source, 
              and staying updated with the latest web development trends.
            </p>
            
            <div className="about-stats">
              <div className="stat">
                <h3>3+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat">
                <h3>1+</h3>
                <p>Years Experience</p>
              </div>
              {/* <div className="stat">
                <h3>20+</h3>
                <p>Happy Clients</p>
              </div> */}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;