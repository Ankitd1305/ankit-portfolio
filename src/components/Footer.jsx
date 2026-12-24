import { FiArrowUp, FiGithub, FiLinkedin, FiYoutube, FiInstagram } from 'react-icons/fi';
import { personalInfo } from '../data/portfolio';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <a href="#home" className="logo">
            <span className="logo-badge">{personalInfo.logoText}</span>
            <span>{personalInfo.name}</span>
          </a>

          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Journey</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="hero-socials">
            <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="GitHub">
              <FiGithub />
            </a>
            <a href={personalInfo.linkedinUrl} target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <a href={personalInfo.youtubeUrl} target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="YouTube">
              <FiYoutube />
            </a>
            <a href={personalInfo.instagramUrl} target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="Instagram">
              <FiInstagram />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.</p>
          <button onClick={scrollToTop} className="back-to-top" aria-label="Back to top">
            <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}