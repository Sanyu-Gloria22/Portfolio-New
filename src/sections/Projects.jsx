import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: 'Amani Care AI',
    description: 'AI-powered women\'s health companion winning 1st place at the Africa\'s Talking Women in Tech Hackathon. Leverages USSD/SMS APIs and DeepSeek AI to provide personalized health guidance for women at every life stage.',
    technologies: ['AI', 'USSD', 'SMS API', 'DeepSeek', 'Africa\'s Talking'],
    github: 'https://github.com/Sanyu-Gloria22',
    live: 'https://amanicare-every-woman.lovable.app/',
    image: '/projects/AmaniHealthCare.png',
    featured: true
  },
  {
    id: 2,
    title: 'My Grocery Buddy',
    description: 'Full-stack grocery shopping list web application that helps users create, organize, and manage shopping lists with cost estimation and purchase tracking features.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
    github: 'https://github.com/Sanyu-Gloria22',
    live: '#',
    image: '/projects/groceryBuddy.png',
    featured: true
  },
  {
    id: 3,
    title: 'Amorive',
    description: 'Modern mobile relationship platform helping users connect and build meaningful relationships. Features include onboarding, profile discovery, real-time messaging, and calling.',
    technologies: ['React.js', 'React Native', 'NestJS', 'Supabase', 'WebRTC'],
    github: 'https://github.com/Sanyu-Gloria22',
    live: 'https://getamorive.com/',
    image: '/projects/Amorive.png',
    featured: true
  },
  {
    id: 4,
    title: 'MWF Stock & Sales Management System',
    description: 'Comprehensive web application for managing stock inventory, tracking sales, and generating detailed business reports with an intuitive dashboard.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Chart.js'],
    github: 'https://github.com/Sanyu-Gloria22',
    live: '#',
    image: '/projects/Mayondo.png',
    featured: false
  },
  {
    id: 5,
    title: 'Portfolio Website 2025',
    description: 'Modern, responsive portfolio website showcasing my work, skills, and experience as a frontend developer with smooth animations and glassmorphism effects.',
    technologies: ['React', 'Framer Motion', 'CSS3', 'EmailJS', 'Formspree'],
    github: 'https://github.com/Sanyu-Gloria22',
    live: '#',
    image: '/projects/myPortfolio.png',
    featured: false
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
              className={`project-card ${project.featured ? 'featured' : ''}`}
            >
              {project.featured && (
                <div className="featured-badge">🌟 Featured</div>
              )}
              <div className="project-image">
                <img 
                  src={project.image} 
                  alt={project.title}
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/400x250/800020/ffffff?text=${encodeURIComponent(project.title)}`;
                  }}
                />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <FaGithub /> Code
                    </a>
                    {project.live && project.live !== '#' && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <FaExternalLinkAlt /> Live Demo
                      </a>
                    )}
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
