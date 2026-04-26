import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string | null;
  name: string;
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  showRing?: boolean;
  userId?: string;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

const sizeClasses = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-lg",
  xl: "w-20 h-20 text-xl",
  "2xl": "w-[120px] h-[120px] text-3xl",
};

function Avatar({ src, name, size = "md", showRing = false, userId, className, ...props }: AvatarProps) {
  const avatarEl = (
    <div
      className={cn(
        "relative rounded-full overflow-hidden shrink-0",
        sizeClasses[size],
        showRing && "ring-2 ring-bridge-orange ring-offset-2",
        className
      )}
      {...props}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {src ? (
        <img src={src} alt={name} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-bridge-orange to-orange-400 flex items-center justify-center text-white font-semibold">
          {getInitials(name)}
        </div>
      )}
    </div>
  );

  if (userId) {
    return (
      <Link
        href={`/profil/${userId}`}
        className="shrink-0 rounded-full hover:ring-2 hover:ring-bridge-orange/30 transition-all"
      >
        {avatarEl}
      </Link>
    );
  }

  return avatarEl;
}

export { Avatar };
