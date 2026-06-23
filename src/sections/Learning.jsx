import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaDatabase, FaLock, FaSync, FaPaintBrush } from 'react-icons/fa';

const learningItems = [
  { icon: FaReact, name: 'Advanced React', color: '#61DAFB' },
  { icon: FaNodeJs, name: 'Node.js', color: '#68A063' },
  { icon: FaDatabase, name: 'Backend Integration', color: '#47A248' },
  { icon: FaLock, name: 'Authentication Systems', color: '#FF6B6B' },
  { icon: FaSync, name: 'Real-time Communication', color: '#4ECDC4' },
  { icon: FaPaintBrush, name: 'Clean UI Architecture', color: '#A8E6CF' }
];

const Learning = () => {
  return (
    <section id="learning" className="learning-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>Currently Learning</h2>
          <div className="underline"></div>
          <p>Expanding my skillset</p>
        </motion.div>

        <div className="learning-grid">
          {learningItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="learning-card"
            >
              <item.icon className="learning-icon" style={{ color: item.color }} />
              <h3>{item.name}</h3>
              <div className="learning-progress">
                <motion.div 
                  className="progress-bar"
                  initial={{ width: 0 }}
                  whileInView={{ width: '70%' }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Learning;