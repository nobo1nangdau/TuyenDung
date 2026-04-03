import React from "react";
import "./FormInput.scss";

const FormInput = ({ label, type = "text", value, onChange, name, placeholder }) => {
  return (
    <div className="form-input">
      <label className="form-input__label">{label}</label>
      <input
        className="form-input__field"
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
};

export default FormInput;
