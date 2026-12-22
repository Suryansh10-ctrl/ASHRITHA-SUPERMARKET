import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}

export function Container({
  children,
  className = "",
  size = "default",
}: ContainerProps) {
  const maxWidth =
    size === "narrow"
      ? "max-w-4xl"
      : size === "wide"
        ? "max-w-[90rem]"
        : "max-w-7xl";

  return (
    <div className={`mx-auto w-full px-5 sm:px-8 lg:px-12 ${maxWidth} ${className}`}>
      {children}
    </div>
  );
}
