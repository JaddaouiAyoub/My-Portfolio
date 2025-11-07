import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

interface Props {
  theme: string;
  toggleTheme: () => void;
}

const ThemeToggle: React.FC<Props> = ({ theme, toggleTheme }) => {
  return (
    <motion.button
      onClick={toggleTheme}
      whileTap={{ rotate: 360 }}
      className="p-2 rounded-full border border-gray-300 dark:border-gray-600"
    >
      {theme === "light" ? (
        <Sun className="w-5 h-5 text-yellow-500" />
      ) : (
        <Moon className="w-5 h-5 text-gray-200" />
      )}
    </motion.button>
  );
};

export default ThemeToggle;
