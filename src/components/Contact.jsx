import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiMail, FiMapPin, FiSend, FiGithub, FiLinkedin } from 'react-icons/fi';
import { personalInfo, emailConfig } from '../data/portfolio';

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(formRef.current);
    const name = formData.get('user_name')?.toString().trim();
    const email = formData.get('user_email')?.toString().trim();
    const message = formData.get('message')?.toString().trim();

    if (!name || !email || !message) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    if (
      emailConfig.serviceId.includes('YOUR_') ||
      emailConfig.templateId.includes('YOUR_') ||
      emailConfig.publicKey.includes('YOUR_')
    ) {
      setStatus({
        type: 'error',
        message: 'EmailJS keys are not configured yet. Add them in src/data/portfolio.js to send messages.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      await emailjs.sendForm(
        emailConfig.serviceId,
        emailConfig.templateId,
        formRef.current,
        { publicKey: emailConfig.publicKey }
      );
      setStatus({ type: 'success', message: 'Message sent successfully! I will get back to you soon.' });
      formRef.current.reset();
    } catch {
      setStatus({
        type: 'error',
        message: 'Failed to send message. Please verify your EmailJS credentials or email me directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">
            Let&apos;s build something <span className="gradient-text">impactful</span>
          </h2>
          <p className="section-subtitle">
            Available for software engineering internships, freelance web projects, and collaborations.
          </p>
        </div>

        <div className="contact-grid">
          <motion.div
            className="contact-info-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="contact-info-item">
              <div className="contact-icon-wrap">
                <FiMail />
              </div>
              <div>
                <h4 style={{ marginBottom: 4 }}>Email</h4>
                <a href={`mailto:${personalInfo.email}`} style={{ color: '#94a3b8' }}>
                  {personalInfo.email}
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon-wrap">
                <FiMapPin />
              </div>
              <div>
                <h4 style={{ marginBottom: 4 }}>Location</h4>
                <p style={{ color: '#94a3b8' }}>{personalInfo.location}</p>
              </div>
            </div>

            <div className="hero-socials" style={{ marginTop: 28 }}>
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
            </div>
          </motion.div>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="user_name">Name *</label>
                  <input
                    id="user_name"
                    name="user_name"
                    type="text"
                    className="form-control"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="user_email">Email *</label>
                  <input
                    id="user_email"
                    name="user_email"
                    type="email"
                    className="form-control"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="form-control"
                  placeholder="Internship / Project Inquiry"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-control"
                  placeholder="Tell me about your role or project..."
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <FiSend /> {submitting ? 'Sending...' : 'Send Message'}
              </button>

              {status.message && (
                <div className={`form-feedback ${status.type}`}>{status.message}</div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}