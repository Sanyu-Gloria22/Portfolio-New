import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaMobile, FaUsers, FaGitAlt, FaRocket } from 'react-icons/fa';

const experiences = [
  {
    icon: FaCode,
    title: 'Frontend Development',
    description: 'Building responsive and interactive web applications using modern frameworks like React.js'
  },
  {
    icon: FaMobile,
    title: 'Responsive UI Design',
    description: 'Creating mobile-first designs that work seamlessly across all devices'
  },
  {
    icon: FaUsers,
    title: 'Team Collaboration',
    description: 'Working effectively in teams using Agile methodologies and code reviews'
  },
  {
    icon: FaGitAlt,
    title: 'Version Control',
    description: 'Proficient with Git & GitHub for source code management and collaboration'
  },
  {
    icon: FaRocket,
    title: 'API Integration',
    description: 'Integrating RESTful APIs and managing asynchronous data flow'
  }
];

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>Experience</h2>
          <div className="underline"></div>
          <p>What I bring to the table</p>
        </motion.div>

        <div className="experience-grid">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="experience-card"
            >
              <exp.icon className="exp-icon" />
              <h3>{exp.title}</h3>
              <p>{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;