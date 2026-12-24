import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiDownload, FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiReact, SiNodedotjs } from 'react-icons/si';
import { personalInfo } from '../data/portfolio';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-glow hero-glow-purple" />
      <div className="hero-glow hero-glow-cyan" />

      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="status-pill">
            <span className="status-dot" />
            <span>Open to Internships &amp; Freelance</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <div className="hero-role">
            <AnimatePresence mode="wait">
              <motion.span
                key={personalInfo.roles[roleIndex]}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                style={{ display: 'inline-block' }}
              >
                {personalInfo.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="hero-description">{personalInfo.heroSummary}</p>

          <div className="hero-cta-group">
            <a href={personalInfo.resumeUrl} download className="btn btn-primary">
              <FiDownload /> Download Resume
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me <FiArrowRight />
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="social-icon-btn"
              aria-label="Email"
            >
              <FiMail />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="profile-frame">
            <div className="profile-inner">
              {!imgError ? (
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.fullName}
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="profile-fallback">
                  <span className="profile-fallback-initials gradient-text">
                    {personalInfo.logoText}
                  </span>
                  <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
                    Add <code>public/profile.jpg</code> to display photo
                  </span>
                </div>
              )}
            </div>
          </div>

          <motion.div
            className="floating-badge badge-1"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <SiReact color="#22D3EE" size={20} />
            <span>React + Vite</span>
          </motion.div>

          <motion.div
            className="floating-badge badge-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <SiNodedotjs color="#8B5CF6" size={20} />
            <span>MERN Stack</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}