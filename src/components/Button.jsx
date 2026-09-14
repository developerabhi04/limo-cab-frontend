import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useRef, useState } from "react";

/**
 * Magnetic Button
 * The button subtly "pulls" toward the cursor within a radius,
 * then springs back when the mouse leaves. Works for both
 * <Link> (to=...) and normal <button> usage.
 */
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
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const variantStyles = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    "outline-light": "btn-outline-light",
  };

  const styles = variantStyles[variant] || variantStyles.primary;

  const handleMouseMove = (e) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    setPos({ x: relX * 0.35, y: relY * 0.45 });
  };

  const resetPos = () => setPos({ x: 0, y: 0 });

  const sharedMotionProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: resetPos,
    animate: { x: pos.x, y: pos.y },
    transition: { type: "spring", stiffness: 200, damping: 12, mass: 0.4 },
    whileTap: { scale: 0.94 },
  };

  const content = (
    <span className="relative z-10 inline-flex items-center gap-2">
      {children}
    </span>
  );

  if (to) {
    const handleLinkClick = (event) => {
      if (disabled) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    };

    return (
      <motion.div
        {...sharedMotionProps}
        className="inline-block will-change-transform"
      >
        <Link
          to={to}
          onClick={handleLinkClick}
          aria-label={ariaLabel}
          aria-disabled={disabled}
          tabIndex={disabled ? -1 : undefined}
          className={`group relative overflow-hidden ${styles} ${disabled ? "pointer-events-none cursor-not-allowed opacity-50" : ""
            } ${className}`}
        >
          <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...sharedMotionProps}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`group relative overflow-hidden will-change-transform ${styles} ${disabled ? "cursor-not-allowed opacity-50" : ""
        } ${className}`}
    >
      <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />
      {content}
    </motion.button>
  );
}