import React from "react";

const FormInput = ({ type, name, id, placeholder, value, setState }) => {
  return (
    <input
      type={type}
      name={name}
      id={id}
      className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-700 text-white-500 text-base rounded-lg placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-30 transition-all duration-200 hover:border-gray-600 placeholder-shown:text-gray-400"
      placeholder={placeholder}
      value={value}
      onChange={(e) => setState(e.target.value)}
      required
    />
  );
};

export default FormInput;
