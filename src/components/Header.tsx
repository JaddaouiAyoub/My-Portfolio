import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

interface HeaderProps {
  theme: string;
  toggleTheme: () => void;
}

export default function Header({ theme, toggleTheme }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "Accueil", href: "#hero" },
    { label: "À propos", href: "#about" },
    { label: "Parcours", href: "#timeline" },
    { label: "Projets", href: "#projects" },
    { label: "Compétences", href: "#skills" },
    { label: "CV", href: "#cv" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-4 backdrop-blur-md border-b transition-colors duration-500 shadow-sm
       `}
    >
      {/* Logo animé */}
      <motion.div
        className="flex items-center gap-2 cursor-pointer select-none"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        {/* Remplace par <img src=\"/logo.png\" alt=\"Logo Ayoub\" className=\"w-8 h-8\" /> si tu as un logo */}
        <div className="w-9 h-9 rounded-md bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-bold text-lg">
          AJ
        </div>
        <span className="font-semibold ">
          Ayoub Jaddaoui
        </span>
      </motion.div>

      {/* Navigation desktop */}
      <nav className="hidden md:flex gap-6 text-sm font-medium">
        {menuItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className=" hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Theme toggle + menu mobile */}
      <div className="flex items-center gap-4">
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

        {/* Bouton menu mobile */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-slate-800 dark:text-slate-100" />
          ) : (
            <Menu className="w-6 h-6 text-slate-800 dark:text-slate-100" />
          )}
        </button>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`absolute top-full left-0 w-full flex flex-col items-center py-4 gap-3 shadow-md md:hidden border-t
              ${
                theme === "light"
                  ? "bg-white/90 border-slate-200"
                  : "bg-slate-900/90 border-slate-800"
              }`}
          >
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
