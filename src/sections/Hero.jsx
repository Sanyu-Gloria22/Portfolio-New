import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaCopy } from 'react-icons/fa';
import myImage from '../assets/images/myImage.png';

const roles = ['Frontend Developer', 'UI/UX Designer'];

// Fix this to your real address (previous version had a typo: two "@" symbols)
const EMAIL = 'sanyugloria243@gmail.com';

const Hero = () => {
  const [text, setText] = useState('');
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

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

  // Industry-standard pattern: let the browser/OS handle mailto: naturally
  // (via a real <a href="mailto:..."> element below), and offer a separate,
  // explicit "copy email" action instead of guessing whether mailto: worked.
  const handleCopyEmail = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setNotificationMessage('📧 Email copied to clipboard!');
    } catch (error) {
      setNotificationMessage('Could not copy automatically — ' + EMAIL);
    }
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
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
            I am a <span className="gradient-text-new">{text}</span>
            <span className="cursor-new">|</span>
          </motion.div>

          <motion.p
            className="hero-new-description"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            I build responsive, accessible and user-friendly web applications
            using React, JavaScript and modern web technologies. I'm passionate
            about solving real-world problems through clean and maintainable code.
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
            <a
              href="https://github.com/Sanyu-Gloria22"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="social-icon"
            >
              <FaGithub />
              <span className="social-tooltip">GitHub</span>
            </a>

            <a
              href="https://linkedin.com/in/sanyu-gloria"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="social-icon"
            >
              <FaLinkedin />
              <span className="social-tooltip">LinkedIn</span>
            </a>

            {/* Real mailto link so it behaves like any other link (opens
                default mail client, works with right-click "copy link",
                works with keyboard/screen readers, no JS required). */}
            <a
              href={`mailto:${EMAIL}`}
              aria-label="Email"
              className="social-icon"
            >
              <FaEnvelope />
              <span className="social-tooltip">Email</span>
            </a>

            {/* Secondary, explicit action for people who don't have a mail
                client configured — no guessing, they choose to copy. */}
            <button
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="social-icon social-icon-btn"
            >
              <FaCopy />
              <span className="social-tooltip">Copy Email</span>
            </button>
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

      {showNotification && (
        <div className="email-notification">
          {notificationMessage}
        </div>
      )}
    </section>
  );
};

export default Hero;