import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", size = "default", ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-planflow-yellow/50 disabled:pointer-events-none disabled:opacity-50";

    const variants: Record<string, string> = {
      default:
        "bg-planflow-yellow text-black hover:bg-planflow-yellow-dark shadow-sm",
      outline:
        "border border-zinc-700 bg-transparent text-zinc-400 hover:border-planflow-yellow/40 hover:text-planflow-yellow hover:bg-planflow-yellow/5",
      ghost:
        "bg-transparent text-zinc-400 hover:text-white hover:bg-zinc-800",
    };

    const sizes: Record<string, string> = {
      default: "h-10 px-6 py-2 text-sm rounded-full",
      sm: "h-8 px-4 text-xs rounded-full",
      lg: "h-12 px-8 text-base rounded-full",
      icon: "h-10 w-10 rounded-full",
    };

    return (
      <button
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
