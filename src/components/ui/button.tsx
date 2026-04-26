import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "google" | "premium";
  size?: "sm" | "default" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-bridge-orange text-white shadow-[0_4px_20px_rgba(232,86,10,0.3)] hover:bg-bridge-orange-hover hover:shadow-[0_8px_28px_rgba(232,86,10,0.35)] hover:-translate-y-0.5":
              variant === "primary",
            "bg-transparent border-2 border-bridge-orange text-bridge-orange hover:bg-bridge-orange/5":
              variant === "outline",
            "bg-transparent text-bridge-dark hover:bg-bridge-dark/5":
              variant === "ghost",
            "bg-white border border-gray-200 text-bridge-dark shadow-sm hover:shadow-md":
              variant === "google",
            "bg-bridge-orange text-white w-full hover:bg-bridge-orange-hover":
              variant === "premium",
          },
          {
            "text-xs py-1.5 px-4": size === "sm",
            "text-sm py-2.5 px-6": size === "default",
            "text-base py-3 px-8": size === "lg",
            "p-2": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
