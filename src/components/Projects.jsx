import { motion } from 'framer-motion';

const projects = [
  {
    title: "PathFinder",
    desc: "Smart Project File Search & Navigation Tool with interactive tree visualization and fast file search.",
    tech: ["React", "PHP"]
  },
  {
    title: "Speech Practice Arena",
    desc: "Evaluated Yoodli platform via Nielsen’s Heuristics. Designed prototype in Figma and refined interface through Usability Evaluation and Cognitive Walkthrough.",
    tech: ["Figma", "UI/UX", "Prototyping", "Usability Testing"]
  },
  {
    title: "Robot Without Boundaries",
    desc: "1st Place - NAMAL Tech Expo 2025. Multi-purpose robotic system with intelligent control.",
    tech: ["Robotics", "Hardware"]
  },
  {
    title: "Maze Solving Robot Car",
    desc: "1st Place - CUST 2024. Autonomous robot car using ultrasonic sensors for real-time obstacle detection.",
    tech: ["Arduino Uno", "Sensors"]
  },
  {
    title: "DeepFake Images Detector",
    desc: "CNN-based image classifier to distinguish real vs. manipulated images.",
    tech: ["TensorFlow", "CNN"]
  },
  {
    title: "Medical AI Chatbot",
    desc: "Health-focused chatbot built using OOAD principles and integrated with AI.",
    tech: ["Python", "OpenAI API"]
  },
  {
    title: "Real-Time Face Recognition",
    desc: "Detecting and identifying faces live from a camera feed using a trained dataset.",
    tech: ["Python", "OpenCV", "Raspberry Pi"]
  },
  {
    title: "Sudoku Solver Game",
    desc: "Modular Java game using recursive backtracking for automatic solving.",
    tech: ["Java", "OOP"]
  },
  {
    title: "VirtualFit",
    desc: "Android app for virtual clothing try-on with size estimation API integration.",
    tech: ["Android", "Firebase"]
  }
];

export default function Projects() {
  return (
    <section id="projects">
      <motion.h2 
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Academic <span className="text-gradient">Projects</span>
      </motion.h2>

      <div className="grid-layout">
        {projects.map((project, index) => (
          <motion.div 
            key={index}
            className="glass-panel card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(14, 165, 233, 0.4)" }}
          >
            <h3 className="card-title">{project.title}</h3>
            <p className="card-content">{project.desc}</p>
            <div className="tag-container">
              {project.tech.map((t, i) => (
                <span key={i} className="tag">{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
