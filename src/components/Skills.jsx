import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python", "C++", "Java", "HTML/CSS", "JavaScript", "React"]
  },
  {
    title: "AI & Machine Learning",
    skills: ["Pandas", "NumPy", "Matplotlib", "TensorFlow", "Tkinter", "OpenCV", "OpenAI API"]
  },
  {
    title: "Robotics & Embedded",
    skills: ["Arduino Uno", "Raspberry Pi 5", "Ultrasonic Sensors", "Autonomous Navigation", "Sensor Integration", "Peltier Modules"]
  },
  {
    title: "Testing & Quality Assurance",
    skills: ["Manual Testing", "Jira", "TestRail", "Testomat", "Katalon Studio", "Xebrio"]
  },
  {
    title: "UI/UX & Prototyping",
    skills: ["Figma", "Axure RP", "Wireframing", "Prototyping", "Usability Testing", "Cognitive Walkthrough"]
  },
  {
    title: "Software Engineering & Database",
    skills: ["SRS", "SDS", "BRD", "Firebase", "SQL", "Ubuntu"]
  }
];

export default function Skills() {
  return (
    <section id="skills">
      <motion.h2 
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Technical <span className="text-gradient">Skills</span>
      </motion.h2>

      <div className="grid-layout">
        {skillCategories.map((category, index) => (
          <motion.div 
            key={index}
            className="glass-panel card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <h3 className="card-title">{category.title}</h3>
            <div className="tag-container">
              {category.skills.map((skill, i) => (
                <span key={i} className="tag">{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
