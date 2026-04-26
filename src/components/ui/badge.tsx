import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "orange" | "teal" | "purple" | "blue" | "green" | "gray" | "match";
}

function Badge({ className, variant = "orange", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[0.7rem] font-semibold tracking-wide",
        {
          "bg-bridge-orange/10 text-bridge-orange border border-bridge-orange/20":
            variant === "orange",
          "bg-teal-50 text-teal-700 border border-teal-200":
            variant === "teal",
          "bg-purple-50 text-purple-700 border border-purple-200":
            variant === "purple",
          "bg-blue-50 text-blue-700 border border-blue-200":
            variant === "blue",
          "bg-emerald-50 text-emerald-700 border border-emerald-200":
            variant === "green",
          "bg-gray-100 text-gray-600 border border-gray-200":
            variant === "gray",
          "bg-bridge-orange text-white font-bold":
            variant === "match",
        },
        className
      )}
      {...props}
    />
  );
}

export { Badge };
