import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
  onClick?: () => void;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
}) => {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold text-[13px] tracking-wide rounded-full transition-all duration-300 cursor-pointer";

  const variants = {
    primary:
      "px-6 py-3 bg-accent text-white hover:bg-accent-muted shadow-lg shadow-accent/15 hover:shadow-accent/25 hover:-translate-y-px",
    secondary:
      "px-6 py-3 bg-bg-elevated border border-white/[0.06] text-slate-300 hover:border-accent/20 hover:text-white hover:-translate-y-px",
    ghost: "px-3 py-2 text-slate-500 hover:text-slate-200",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
};

export default Button;
