// src/sections/Skills.tsx
import { SectionTitle } from "./SectionTitle";
import { motion } from "framer-motion";

export function Skills() {
  const groups: Record<string, string[]> = {
    "Front-end": ["React", "Angular", "Next.js", "Tailwind CSS", "Bootstrap"],
    "Back-end": ["Spring Boot", "Symfony", "Node.js", "Python"],
    "Bases de données": ["MySQL", "MongoDB", "PostgreSQL"],
    "Mobile": ["Flutter", "Android Studio"],
    "Outils & DevOps": ["Git", "Docker", "Postman", "UML"],
  };

  return (
    <section id="skills" className="py-16">
      <SectionTitle>Compétences</SectionTitle>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {Object.entries(groups).map(([category, skills], index) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="rounded-2xl p-6 border-slate-400 dark:border-slate-100 shadow-sm hover:shadow-md transition-all duration-300"
          >
            <h4 className="font-semibold text-lg mb-4 border-b border-slate-200 dark:border-slate-700 pb-2">
              {category}
            </h4>

            <ul className="flex flex-wrap gap-2 mt-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="px-3 py-1.5 text-sm rounded-full border border-slate-200 dark:border-slate-700  hover:scale-105 transition-transform duration-200"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
