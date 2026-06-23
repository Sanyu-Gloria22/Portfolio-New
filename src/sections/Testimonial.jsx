import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

const Testimonial = () => {
  return (
    <section className="testimonial-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="testimonial-card"
        >
          <FaQuoteLeft className="quote-icon" />
          <h3>Motivational Quote</h3>
          <p className="quote-text">
            "The only way to do great work is to love what you do. 
            Keep pushing boundaries, stay curious, and never stop learning. 
            Every line of code is an opportunity to create something amazing."
          </p>
          <div className="quote-author">
            <h4>Stay Inspired</h4>
            <p>Keep Coding, Keep Growing</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonial;