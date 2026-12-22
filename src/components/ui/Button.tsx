import Link from "next/link";
import type { ReactNode, ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "outline" | "light" | "outline-light" | "mango";

interface SharedProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-leaf text-cream border border-leaf hover:bg-leaf-deep hover:border-leaf-deep active:bg-leaf-deep",
  outline:
    "bg-transparent text-leaf border border-leaf hover:bg-leaf hover:text-cream active:bg-leaf-deep active:text-cream",
  light:
    "bg-cream text-leaf border border-cream hover:bg-cream-warm hover:border-cream-warm active:bg-cream-warm",
  "outline-light":
    "bg-transparent text-cream border border-cream/80 hover:bg-cream hover:text-leaf active:bg-cream-warm active:text-leaf",
  mango:
    "bg-mango text-ink border border-mango hover:bg-[#f2b224] hover:border-[#f2b224] active:bg-[#e8a820]",
};

const baseClasses =
  "inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[var(--radius)] px-5 py-2.5 text-[0.95rem] font-semibold tracking-[-0.005em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";

interface ButtonLinkProps extends SharedProps {
  href: string;
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: ButtonLinkProps) {
  return (
    <Link href={href} className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </Link>
  );
}

interface ButtonProps
  extends SharedProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {}

export function Button({
  variant = "primary",
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${baseClasses} ${variantClasses[variant]} cursor-pointer ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
