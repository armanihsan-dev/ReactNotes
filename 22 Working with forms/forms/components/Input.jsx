import React from 'react';

const Input = ({ id, name, value, onChange, error, label }) => {
  return (
    <div className="input-container">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={name} value={value} onChange={onChange} />
      <label style={{ color: 'red' }}>{error}</label>
    </div>
  );
};

export default Input;
