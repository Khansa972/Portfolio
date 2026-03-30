import { motion } from 'framer-motion';

const experiences = [
  {
    role: "Vice President",
    org: "Shifa Software Engineering Society",
    period: "2025 - Current",
    desc: "Initiated the foundation of the society and coordinated with faculty to plan tech events."
  },
  {
    role: "Head of Event Management",
    org: "Shifa Robotics Society",
    period: "2023 - Current",
    desc: "Planned and managed university events, coordinated tasks, and provided guidance to team members."
  }
];

const achievements = [
  "1st place in Best Project, Robot Without Boundaries - NAMAL Tech Expo (2025)",
  "Sustainability Innovation Award - STM University (2024)",
  "1st place in Maze Solving Robot Car - CUST Islamabad (2024)",
  "AI Essential Course - Google",
  "JP Morgan Software Engineering Job Simulation - Forage"
];

export default function Experience() {
  return (
    <section id="experience">
      <motion.h2 
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Experience & <span className="text-gradient">Achievements</span>
      </motion.h2>

      <div className="grid-layout" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', alignItems: 'start' }}>
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 style={{ fontSize: '1.8rem', marginBottom: '2rem', color: '#fff' }}>Certifications</h3>
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {achievements.map((ach, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                  <span style={{ color: 'var(--accent-blue)', marginRight: '10px' }}>✦</span>
                  {ach}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 style={{ fontSize: '1.8rem', marginBottom: '2rem', color: '#fff' }}>Extracurricular Activities</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {experiences.map((exp, i) => (
              <div key={i} className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-neon)' }}>
                <h4 style={{ color: '#fff', fontSize: '1.2rem' }}>{exp.role}</h4>
                <p style={{ color: 'var(--accent-purple)', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{exp.org} | {exp.period}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{exp.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <footer style={{ marginTop: '5rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
        <p>© {new Date().getFullYear()} Khansa Bint-e-Zia. Designed & Built in 3D.</p>
        <p style={{ marginTop: '0.5rem' }}>
          <a href="mailto:khansazia627@gmail.com" style={{ color: 'var(--accent-neon)', textDecoration: 'none' }}>khansazia627@gmail.com</a> | +92 317 5026064
        </p>
      </footer>
    </section>
  );
}
