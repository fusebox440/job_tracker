import React from "react";

const FormLabel = ({ htmlFor, labelHeading }) => {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-semibold text-white-500 mb-2 select-none"
    >
      {labelHeading}
    </label>
  );
};

export default FormLabel;
