function Button({
  children,
  type = "button",
  variant = "primary",
  disabled = false,
  onClick,
  fullWidth = false,
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`btn btn-${variant} ${
        fullWidth ? "btn-full" : ""
      }`}
    >
      {children}
    </button>
  );
}

export default Button;