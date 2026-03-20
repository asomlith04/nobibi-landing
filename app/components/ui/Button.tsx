import { type ReactNode, type ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
  children: ReactNode;
  href?: string;
  className?: string;
}

export default function Button({
  variant = "primary",
  children,
  href,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-body font-medium transition-all duration-300 cursor-pointer";
  const radius = "rounded-[var(--glass-radius-sm)]";

  const variants = {
    primary: `${base} ${radius} px-8 py-3.5 bg-purple text-white hover:shadow-[var(--glass-shadow-hover)] hover:scale-[1.03] active:scale-[0.98]`,
    ghost: `${base} ${radius} px-8 py-3.5 border border-purple/30 text-purple hover:bg-purple/5 hover:border-purple/50 active:scale-[0.98]`,
  };

  const cls = `${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }

  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
