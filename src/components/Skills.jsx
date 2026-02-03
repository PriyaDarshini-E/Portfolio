import { motion } from "framer-motion";

const skills = [
  "HTML5", "CSS3", "Tailwind CSS", "JavaScript (ES6+)",
  "React.js", "Node.js", "Express.js", "MongoDB",
  "SQL", "Java", "Bootstrap", "Git & GitHub"
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-black/40">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10 text-primary">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-dark border border-gray-800 p-4 rounded-lg text-center hover:scale-105 hover:border-primary transition"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
