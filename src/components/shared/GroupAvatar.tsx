import { cn } from "@/lib/utils";

interface GroupAvatarProps {
  initials: string;
  color: string;
}

export function GroupAvatar({ initials, color }: GroupAvatarProps) {
  return (
    <div
      className={cn(
        "w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0",
        color
      )}
    >
      {initials}
    </div>
  );
}
