import React from 'react';
import { motion } from 'framer-motion';
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub,
  FaFigma, FaNodeJs
} from 'react-icons/fa';
import { SiFirebase, SiTailwindcss, SiExpo } from 'react-icons/si';

const techStack = [
  { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
  { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
  { name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
  { name: 'React.js', icon: FaReact, color: '#61DAFB' },
  { name: 'Git/GitHub', icon: FaGitAlt, color: '#F05032' },
  { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
  { name: 'REST APIs', icon: FaNodeJs, color: '#68A063' },
  { name: 'Figma', icon: FaFigma, color: '#F24E1E' },
  { name: 'Expo', icon: SiExpo, color: '#000020' },
  { name: 'React Native', icon: FaReact, color: '#06B6D4' }
];

const TechStack = () => {
  return (
    <section id="techstack" className="techstack-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>Tech Stack</h2>
          <div className="underline"></div>
          <p>Technologies I work with</p>
        </motion.div>

        <div className="tech-grid">
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="tech-card"
            >
              <tech.icon className="tech-icon" style={{ color: tech.color }} />
              <h3>{tech.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;