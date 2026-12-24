import { motion } from 'framer-motion';
import { timelineItems } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Journey &amp; Milestones</span>
          <h2 className="section-title">
            Education &amp; <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            Academic path, remote internship selections, hackathons, and certifications.
          </p>
        </div>

        <div className="timeline">
          {timelineItems.map((item, idx) => (
            <motion.div
              key={`${item.title}-${idx}`}
              className="timeline-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <span className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-meta">
                  <span className="timeline-type">{item.type}</span>
                  <span className="timeline-period">{item.period}</span>
                </div>
                <h3 className="timeline-title">{item.title}</h3>
                <div className="timeline-org">{item.organization}</div>
                <p className="timeline-desc">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}