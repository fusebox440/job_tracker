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
  const baseStyles = "font-semibold rounded-lg transition-all duration-200 flex items-center justify-center whitespace-nowrap active:scale-95";
  
  const sizeStyles = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-3.5 text-lg"
  };
  
  const variantStyles = {
    primary: "bg-gradient-to-r from-indigo-500 to-indigo-600 text-white hover:from-indigo-600 hover:to-indigo-700 shadow-lg hover:shadow-2xl hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:translate-y-0",
    secondary: "bg-gray-700 text-white hover:bg-gray-600 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed",
    danger: "bg-red-500 text-white hover:bg-red-600 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
  };

  return (
    <button
      type="submit"
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {disabled ? <PulseLoader color="#ffffff" size={8} /> : buttonLabel}
    </button>
  );
};

export default Button;
