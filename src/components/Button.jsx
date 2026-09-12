import { Link } from "react-router-dom";

export default function Button({
  children,
  to,
  type = "button",
  variant = "primary",
  className = "",
  onClick,
  disabled = false,
  ariaLabel,
}) {
  const variantStyles = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    "outline-light": "btn-outline-light",
  };

  const styles = variantStyles[variant] || variantStyles.primary;

  if (to) {
    const handleLinkClick = (event) => {
      if (disabled) {
        event.preventDefault();
        return;
      }

      onClick?.(event);
    };

    return (
      <Link
        to={to}
        onClick={handleLinkClick}
        aria-label={ariaLabel}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
        className={`${styles} ${disabled ? "pointer-events-none cursor-not-allowed opacity-50" : ""
          } ${className}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${styles} ${disabled ? "cursor-not-allowed opacity-50" : ""
        } ${className}`}
    >
      {children}
    </button>
  );
}