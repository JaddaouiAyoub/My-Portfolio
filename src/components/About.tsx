// src/sections/About.tsx
import { SectionTitle } from "../components/SectionTitle";
import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-12">
      <SectionTitle>À propos de moi</SectionTitle>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-transparent rounded-2xl p-6 border border-[#EAB676]/20 dark:border-[#E3B23C]/30 shadow-sm"
      >
        <p className=" leading-relaxed text-justify">
          Je m'appelle <span className="font-semibold text-[#721b4e] dark:text-[#EAB676]">Ayoub Jaddaoui</span>,
          ingénieur en Génie Informatique diplômé de l'<span className="font-semibold text-[#721b4e] dark:text-[#E3B23C]">ENSA Marrakech</span> (promotion 2025).  
          Passionné par le développement web et les nouvelles technologies, j’aime concevoir des solutions
          qui allient performance, esthétique et impact concret.
        </p>

        <p className=" leading-relaxed text-justify mt-4">
          J’ai participé à plusieurs projets utilisant <strong>Spring Boot</strong>, <strong>Angular</strong>,
          <strong> React</strong>, <strong>Symfony</strong> et <strong>Next.js</strong>, ce qui m’a permis de maîtriser
          les architectures modernes et les bonnes pratiques de développement.
          Je me distingue par ma <span className="font-medium text-[#721b4e] dark:text-[#EAB676]">patience</span>,
          mon <span className="font-medium text-[#721b4e] dark:text-[#EAB676]">sens des responsabilités</span>,
          et ma <span className="font-medium text-[#721b4e] dark:text-[#EAB676]">motivation à aller au bout des défis</span>,
          même dans les situations les plus exigeantes.
        </p>

        <p className=" leading-relaxed text-justify mt-4">
          Mon objectif est de continuer à apprendre et à innover, tout en collaborant au sein d’équipes qui partagent
          la même exigence de qualité et de créativité. Je crois profondément que chaque projet est une opportunité
          d’apprendre, d’évoluer et de construire un impact durable.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {["React", "Angular", "Spring Boot", "Next.js", "Symfony", "Flutter", "Node.js", "Tailwind CSS"].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-gradient-to-r from-[#EAB676]/20 to-[#E3B23C]/20  font-medium border border-[#EAB676]/30 dark:border-[#E3B23C]/30"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
