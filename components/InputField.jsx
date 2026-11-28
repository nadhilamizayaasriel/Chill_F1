import React from "react";
import "../css/inputfield.css";

function InputField({
  label,
  placeholder,
  name = "username",
  type = "text",
}) {
  return (
    <div className="input-field">
      <label>{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        name={name}
        required
      />
    </div>
  );
}

export default InputField;