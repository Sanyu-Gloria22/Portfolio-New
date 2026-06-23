import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // YOUR FORM ID FROM FORMSPREE
    const FORMSPREE_ID = 'mqeodozg';
    
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus(''), 5000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus(''), 5000);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>Contact Me</h2>
          <div className="underline"></div>
          <p>Let's work together</p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="contact-info"
          >
            <h3>Get in touch</h3>
            <p>I'm always interested in hearing about new opportunities and exciting projects.</p>
            
            <div className="info-item">
              <FaEnvelope />
              <div>
                <h4>Email</h4>
                <p>sanyugloria243@gmail.com</p>
              </div>
            </div>
            
            <div className="info-item">
              <FaMapMarkerAlt />
              <div>
                <h4>Location</h4>
                <p>Uganda</p>
              </div>
            </div>
            
            <div className="info-item">
              <FaGithub />
              <div>
                <h4>GitHub</h4>
                <p>github.com/Sanyu-Gloria22</p>
              </div>
            </div>
            
            <div className="info-item">
              <FaLinkedin />
              <div>
                <h4>LinkedIn</h4>
                <p>linkedin.com/in/sanyu-gloria</p>
              </div>
            </div>
          </motion.div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            
            <button type="submit" className="submit-btn" disabled={status === 'sending'}>
              {status === 'sending' ? (
                'Sending...'
              ) : status === 'success' ? (
                '✓ Sent Successfully!'
              ) : (
                'Send Message'
              )}
            </button>
            
            {status === 'success' && (
              <p className="success-message">✓ Message sent! I'll get back to you soon.</p>
            )}
            
            {status === 'error' && (
              <p className="error-message">✗ Failed to send. Please email me directly.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
