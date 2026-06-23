import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaMobileAlt, FaPalette, FaRocket, FaChartLine } from 'react-icons/fa';

const services = [
  {
    icon: FaLaptopCode,
    title: 'Frontend Web Development',
    description: 'Building modern, responsive websites using React.js and modern frameworks'
  },
  {
    icon: FaMobileAlt,
    title: 'Responsive Website Design',
    description: 'Creating mobile-first designs that work perfectly on all screen sizes'
  },
  {
    icon: FaPalette,
    title: 'UI Implementation',
    description: 'Converting designs into pixel-perfect, interactive user interfaces'
  },
  {
    icon: FaRocket,
    title: 'Landing Page Development',
    description: 'Creating high-converting, fast-loading landing pages'
  },
  {
    icon: FaChartLine,
    title: 'Web App Interfaces',
    description: 'Building complex web application interfaces with smooth user experiences'
  }
];

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>Services I Offer</h2>
          <div className="underline"></div>
          <p>What I can do for you</p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="service-card"
            >
              <service.icon className="service-icon" />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;