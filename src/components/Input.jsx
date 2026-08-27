function Input({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  icon,
  rightElement,
}) {
  return (
    <div className="form-group">
      {label && (
        <label htmlFor={name} className="form-label">
          {label}
        </label>
      )}

      <div className="input-wrapper">
        {icon && <span className="input-icon">{icon}</span>}

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="form-input"
        />

        {rightElement && (
          <div className="input-right">
            {rightElement}
          </div>
        )}
      </div>
    </div>
  );
}

export default Input;