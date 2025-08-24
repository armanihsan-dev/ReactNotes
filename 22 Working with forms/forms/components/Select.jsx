import React from 'react';

const Select = ({
  label,
  id,
  name,
  onChange,
  value,
  options,
  error,
  defaultOption,
}) => {
  return (
    <div className="input-container">
      <label htmlFor={id}>{label}</label>
      <select id={id} name={name} value={value} onChange={onChange}>
        {defaultOption && (
          <option value="" hidden>
            {defaultOption}
          </option>
        )}
        {options.map((option, index) => (
          <option style={{ color: 'black' }} key={index} value={option}>
            {option}
          </option>
        ))}
      </select>
      <label style={{ color: 'red' }}>{error}</label>
    </div>
  );
};

export default Select;
