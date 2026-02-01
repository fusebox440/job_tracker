import React from "react";

const FormInput = ({ type, name, id, placeholder, value, setState }) => {
  return (
    <div className="relative group">
      <input
        type={type}
        name={name}
        id={id}
        className={`
          w-full px-5 py-4 glass-card text-slate-100 text-base 
          rounded-2xl placeholder-slate-400 
          focus:outline-none focus:ring-2 focus:ring-electric-400/50 
          focus:border-electric-400/70 
          transition-all duration-300 
          hover:border-ocean-400/50 hover:shadow-md
          border-2 border-transparent
          backdrop-blur-md bg-gradient-to-br from-slate-800/60 to-slate-900/60
          group-hover:bg-slate-800/70
          focus:bg-slate-800/80 focus:shadow-glow
        `}
        placeholder={placeholder}
        value={value}
        onChange={(e) => setState(e.target.value)}
        required
      />
      {/* Premium focus ring */}
      <div className={`
        absolute inset-0 rounded-2xl bg-gradient-to-r 
        from-ocean-500/20 via-electric-400/20 to-ocean-500/20 
        opacity-0 group-focus-within:opacity-100 
        transition-opacity duration-300 -z-10 blur-sm
      `} />
    </div>
  );
};

export default FormInput;
