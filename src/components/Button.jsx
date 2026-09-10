import { Link } from "react-router-dom";

export default function Button({
  children,
  to,
  type = "button",
  variant = "primary",
  className = "",
  onClick,
  disabled = false,
}) {
  const styles = variant === "secondary" ? "btn-secondary" : "btn-primary";

  if (to) {
    return (
      <Link to={to} className={`${styles} ${className}`}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${styles} ${className}`}>
      {children}
    </button>
  );
}
