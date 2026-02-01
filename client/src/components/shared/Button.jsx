import React from "react";
import PulseLoader from "react-spinners/PulseLoader";

const Button = ({ 
  buttonLabel, 
  onClick, 
  disabled = false,
  className = "",
  variant = "primary",
  size = "md"
}) => {
  const baseStyles = "font-semibold rounded-2xl transition-all duration-300 flex items-center justify-center whitespace-nowrap relative overflow-hidden group font-display";
  
  const sizeStyles = {
    sm: "px-5 py-2.5 text-sm min-h-[40px]",
    md: "px-8 py-3.5 text-base min-h-[48px]",
    lg: "px-10 py-4 text-lg min-h-[56px]"
  };
  
  const variantStyles = {
    primary: `
      bg-gradient-to-r from-ocean-500 via-ocean-600 to-electric-500 
      text-white shadow-neon border border-ocean-400/30
      hover:shadow-glow-lg hover:border-electric-400/50
      hover:from-ocean-400 hover:via-electric-500 hover:to-ocean-500
      active:scale-95 transform
      disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none 
      disabled:hover:scale-100 disabled:from-slate-600 disabled:to-slate-700
      before:absolute before:inset-0 before:bg-gradient-to-r 
      before:from-white/0 before:via-white/10 before:to-white/0 
      before:translate-x-[-100%] hover:before:translate-x-[100%] 
      before:transition-transform before:duration-700
    `,
    secondary: `
      glass-card text-slate-100 border-slate-600/50 
      hover:bg-slate-700/50 hover:border-electric-400/50 
      hover:shadow-lg hover:text-electric-400
      active:scale-95 transform
      disabled:opacity-40 disabled:cursor-not-allowed
    `,
    outline: `
      border-2 border-ocean-500 text-ocean-400 bg-transparent
      hover:bg-ocean-500/10 hover:text-ocean-300 hover:border-ocean-400
      hover:shadow-glow active:scale-95 transform
      disabled:opacity-40 disabled:cursor-not-allowed
    `,
    danger: `
      bg-gradient-to-r from-danger-500 to-danger-600 
      text-white shadow-lg border border-danger-400/30
      hover:from-danger-400 hover:to-danger-500 hover:shadow-xl
      hover:border-danger-300/50 active:scale-95 transform
      disabled:opacity-40 disabled:cursor-not-allowed
    `,
    success: `
      bg-gradient-to-r from-success-500 to-success-600 
      text-white shadow-glow border border-success-400/30
      hover:from-success-400 hover:to-success-500 hover:shadow-glow-lg
      hover:border-success-300/50 active:scale-95 transform
      disabled:opacity-40 disabled:cursor-not-allowed
    `
  };

  return (
    <button
      type="submit"
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {disabled ? 
        <PulseLoader color="rgba(148, 163, 184, 0.8)" size={8} /> : 
        <span className="relative z-10">{buttonLabel}</span>
      }
    </button>
  );
};

export default Button;
