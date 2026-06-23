import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: 'MWF Stock & Sales Management System',
    description: 'A comprehensive web application for managing stock inventory, tracking sales, and generating reports. Built with modern web technologies.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    github: 'https://github.com/Sanyu-Gloria22',
    live: '#',
    image: 'https://via.placeholder.com/400x250/1e293b/667eea?text=MWF+System'
  },
  {
    id: 2,
    title: 'My Grocery Buddy',
    description: 'Smart shopping list application that helps users organize groceries, track expenses, and plan meals efficiently.',
    technologies: ['React', 'Firebase', 'Tailwind CSS'],
    github: 'https://github.com/Sanyu-Gloria22',
    live: '#',
    image: 'https://via.placeholder.com/400x250/1e293b/667eea?text=Grocery+Buddy'
  },
  {
    id: 3,
    title: 'Portfolio Website',
    description: 'Modern, responsive portfolio website showcasing my work, skills, and experience as a frontend developer.',
    technologies: ['React', 'Framer Motion', 'CSS3'],
    github: 'https://github.com/Sanyu-Gloria22',
    live: '#',
    image: 'https://via.placeholder.com/400x250/1e293b/667eea?text=Portfolio'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>My Projects</h2>
          <div className="underline"></div>
          <p>Some of my recent work</p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="project-card"
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <FaGithub /> Code
                    </a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;