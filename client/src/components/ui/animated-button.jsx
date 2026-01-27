import React from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export const AnimatedButton = ({ 
  children, 
  variant = "primary", 
  size = "md",
  loading = false,
  disabled = false,
  onClick,
  className = "",
  icon: Icon,
  ...props 
}) => {
  const variants = {
    primary: "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl",
    secondary: "bg-white text-gray-900 border-2 border-gray-200 hover:border-orange-400 shadow-md hover:shadow-lg",
    ghost: "bg-transparent hover:bg-orange-50 text-gray-700 hover:text-orange-600",
    outline: "bg-transparent border-2 border-orange-500 text-orange-600 hover:bg-orange-50",
    danger: "bg-red-500 hover:bg-red-600 text-white shadow-lg hover:shadow-xl"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
    icon: "p-3"
  };

  const isDisabled = disabled || loading;

  return (
    <motion.button
      whileHover={!isDisabled ? { scale: 1.02, y: -2 } : {}}
      whileTap={!isDisabled ? { scale: 0.98 } : {}}
      onClick={!isDisabled ? onClick : undefined}
      disabled={isDisabled}
      className={`
        relative inline-flex items-center justify-center gap-2 
        font-semibold rounded-xl transition-all duration-300
        ${variants[variant]} 
        ${sizes[size]}
        ${isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        ${className}
      `}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {!loading && Icon && <Icon className="w-5 h-5" />}
      {children}
      
      {/* Ripple effect */}
      {!isDisabled && (
        <span className="absolute inset-0 rounded-xl overflow-hidden">
          <span className="absolute inset-0 animate-pulse opacity-0 hover:opacity-10 bg-white transition-opacity" />
        </span>
      )}
    </motion.button>
  );
};

export const FloatingActionButton = ({ onClick, icon: Icon, label, className = "" }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={`
        fixed bottom-8 right-8 z-40
        w-14 h-14 rounded-full
        bg-gradient-to-br from-orange-500 to-red-500
        text-white shadow-2xl
        flex items-center justify-center
        hover:shadow-glow
        transition-all duration-300
        ${className}
      `}
      title={label}
    >
      <Icon className="w-6 h-6" />
    </motion.button>
  );
};

export const IconButton = ({ 
  icon: Icon, 
  onClick, 
  variant = "ghost",
  size = "md",
  className = "",
  ...props 
}) => {
  const variants = {
    primary: "bg-orange-500 hover:bg-orange-600 text-white",
    ghost: "bg-transparent hover:bg-gray-100 text-gray-700",
    outline: "bg-transparent border-2 border-gray-200 hover:border-orange-400 text-gray-700"
  };

  const sizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        inline-flex items-center justify-center
        rounded-full transition-all duration-200
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      <Icon className="w-5 h-5" />
    </motion.button>
  );
};

export default AnimatedButton;
