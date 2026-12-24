import { motion } from 'framer-motion';
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiC,
  SiMongodb,
  SiNetlify,
  SiVercel,
  SiRailway,
  SiGit,
  SiVite,
  SiKalilinux,
} from 'react-icons/si';
import { FiServer, FiCode } from 'react-icons/fi';
import { skillCategories } from '../data/portfolio';

const iconMap = {
  react: <SiReact />,
  js: <SiJavascript />,
  html: <SiHtml5 />,
  tailwind: <SiTailwindcss />,
  motion: <SiFramer />,
  node: <SiNodedotjs />,
  express: <SiExpress />,
  api: <FiServer />,
  c: <SiC />,
  mongo: <SiMongodb />,
  netlify: <SiNetlify />,
  vercel: <SiVercel />,
  railway: <SiRailway />,
  git: <SiGit />,
  vite: <SiVite />,
  vscode: <FiCode />,
  terminal: <SiKalilinux />,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Technical Arsenal</span>
          <h2 className="section-title">
            Skills &amp; <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            Tools and frameworks I use to architect, build, and deploy modern applications.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              className="skill-group-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: catIdx * 0.08 }}
            >
              <h3 className="skill-group-title">{category.title}</h3>
              <div className="skill-list">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="skill-item-top">
                      <span className="skill-name-wrap">
                        <span className="skill-icon">{iconMap[skill.icon]}</span>
                        {skill.name}
                      </span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-track">
                      <motion.div
                        className="skill-bar"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}