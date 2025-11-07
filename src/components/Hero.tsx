import { motion } from "framer-motion";
import profile from "../assets/profile.png"; // Assurez-vous que le chemin est correct

export function Hero() {
  const quote = "Du front-end au back-end, chaque ligne de code est une étape vers la création d'une expérience complète.";

  return (
    <section id="hero" className="relative py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      {/* Partie Texte */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Salut, je suis <span className="text-indigo-600 dark:text-indigo-400">Ayoub Jaddaoui</span>
        </h1>
        <p className="mt-4 text-lg">
          Ingénieur en Informatique passionné par le développement web et mobile. Je réalise des applications robustes et performantes orientées UX.
        </p>

        {/* Nouvelle section pour la citation */}
        <p className="mt-6 text-indigo-700 dark:text-indigo-300 italic text-xl font-medium border-l-4 border-indigo-600 pl-4">
          "{quote}"
        </p>

        <div className="mt-8 flex gap-4">
          <a href="#projects" className="inline-block px-6 py-3 rounded-lg bg-indigo-600 text-white font-semibold shadow-lg hover:bg-indigo-700 transition-colors duration-300">Découvrir mes projets</a>
          <a href="#cv" className="inline-block px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300">Voir mon CV</a>
        </div>
      </motion.div>

      {/* Partie Image améliorée */}
      <motion.div
        initial={{ opacity: 0, x: 20, scale: 0.95 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex items-center justify-center relative"
      >
        <div
          className="relative w-full max-w-md h-[550px] rounded-3xl overflow-hidden
                     bg-gradient-to-br from-indigo-100 to-white
                     dark:from-gray-800 dark:to-gray-900
                     shadow-2xl hover:shadow-indigo-500/50 dark:hover:shadow-indigo-800/50
                     transform hover:scale-[1.02] transition-all duration-500 ease-in-out
                     flex items-center justify-center"
        >
          {/* Un élément pour un effet de fond subtil si l'image est semi-transparente */}
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-50 to-purple-50 opacity-20 dark:from-gray-700 dark:to-gray-800"></div>
          <img
            src={profile}
            alt="Ayoub Jaddaoui"
            className="w-full h-full object-contain object-top filter drop-shadow-lg"
          />
        </div>
      </motion.div>
    </section>
  );
}