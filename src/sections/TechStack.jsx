import { motion } from 'framer-motion';
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub,
  FaFigma, FaNodeJs, FaBootstrap
} from 'react-icons/fa';
import {
  SiMongodb, 
  SiExpress, 
  SiPostman,
  SiNestjs,
  SiSupabase,
  SiTrello
} from 'react-icons/si';
import { DiVisualstudio } from 'react-icons/di';
import { GiSpiderWeb } from 'react-icons/gi';

const techStack = {
  frontend: [
    { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
    { name: 'CSS', icon: FaCss3Alt, color: '#1572B6' },
    { name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
    { name: 'React', icon: FaReact, color: '#61DAFB' },
    { name: 'Bootstrap', icon: FaBootstrap, color: '#7952B3' },
    { name: 'React Native', icon: FaReact, color: '#61DAFB' },
  ],
  backend: [
    { name: 'Node.js', icon: FaNodeJs, color: '#68A063' },
    { name: 'Express', icon: SiExpress, color: '#FFFFFF' },
    { name: 'Nest.js', icon: SiNestjs, color: '#E0234E' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
  ],
  tools: [
    { name: 'Git', icon: FaGitAlt, color: '#F05032' },
    { name: 'GitHub', icon: FaGithub, color: '#FFFFFF' },
    { name: 'VS Code', icon: DiVisualstudio, color: '#007ACC' },
    { name: 'Figma', icon: FaFigma, color: '#F24E1E' },
    { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
    { name: 'Trello', icon: SiTrello, color: '#0052CC' },
    { name: 'draw.io', icon: GiSpiderWeb, color: '#F08705' },
    { name: 'Visily', icon: GiSpiderWeb, color: '#4A90D9' },
  ]
};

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

        {/* Frontend Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="tech-category"
        >
          <h3 className="tech-category-title">Frontend</h3>
          <div className="tech-grid">
            {techStack.frontend.map((tech, index) => (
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
        </motion.div>

        {/* Backend Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="tech-category"
        >
          <h3 className="tech-category-title">Backend</h3>
          <div className="tech-grid">
            {techStack.backend.map((tech, index) => (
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
        </motion.div>

        {/* Tools Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="tech-category"
        >
          <h3 className="tech-category-title">Tools & Platforms</h3>
          <div className="tech-grid">
            {techStack.tools.map((tech, index) => (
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
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
