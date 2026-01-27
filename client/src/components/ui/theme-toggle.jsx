import React from "react";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export const ThemeToggle = ({ className = "" }) => {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className={`
        relative inline-flex items-center justify-center
        w-12 h-12 rounded-full
        bg-gradient-to-br from-orange-400 to-pink-500
        dark:from-purple-600 dark:to-blue-600
        shadow-lg hover:shadow-xl
        transition-all duration-300
        ${className}
      `}
      aria-label="Toggle theme"
    >
      <motion.div
        initial={false}
        animate={{
          rotate: isDark ? 180 : 0,
          scale: isDark ? 1 : 1.2
        }}
        transition={{ duration: 0.3 }}
      >
        {isDark ? (
          <Moon className="w-5 h-5 text-white" />
        ) : (
          <Sun className="w-5 h-5 text-white" />
        )}
      </motion.div>
    </motion.button>
  );
};

export const ThemeToggleButton = ({ variant = "default" }) => {
  const { theme, toggleTheme, isDark } = useTheme();

  if (variant === "switch") {
    return (
      <button
        onClick={toggleTheme}
        className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-200 dark:bg-gray-700 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Sun className={`w-4 h-4 ${!isDark ? 'text-orange-500' : 'text-gray-400'}`} />
          <div className="relative w-12 h-6 bg-gray-300 dark:bg-gray-600 rounded-full">
            <motion.div
              animate={{ x: isDark ? 24 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md"
            />
          </div>
          <Moon className={`w-4 h-4 ${isDark ? 'text-blue-400' : 'text-gray-400'}`} />
        </div>
      </button>
    );
  }

  return <ThemeToggle />;
};

export default ThemeToggle;
