import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about">
      <motion.h2 
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        About <span className="text-gradient">Me</span>
      </motion.h2>
      
      <div className="grid-layout" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        <motion.div 
          className="glass-panel card"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="card-title">Summary</h3>
          <p className="card-content">
            I am a Software Engineering student with a strong foundation in Artificial Intelligence and hands-on experience in modeling, software documentation (SRS, SDS, BRD), UI/UX design, and real-world projects involving AI, automation, and robotics. I am focused on building innovative, real-world solutions through technology.
          </p>
        </motion.div>

        <motion.div 
          className="glass-panel card"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="card-title">Education</h3>
          <div className="card-content">
            <h4 style={{ color: '#fff', marginBottom: '0.5rem' }}>Shifa Tameer-E-Millat University, Islamabad</h4>
            <p style={{ color: 'var(--accent-neon)', fontWeight: '600', marginBottom: '0.5rem' }}>Bachelor of Science | Software Engineering</p>
            <p><strong>Timeline:</strong> March 2023 – Present</p>
            <p><strong>CGPA:</strong> 3.93/4.00</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
