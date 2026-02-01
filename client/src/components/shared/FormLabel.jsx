import React from "react";

const FormLabel = ({ htmlFor, labelHeading }) => {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-bold text-electric-400 font-display uppercase tracking-wide select-none"
    >
      {labelHeading}
    </label>
  );
};

export default FormLabel;
