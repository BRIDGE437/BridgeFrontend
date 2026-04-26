import { Message } from "@/lib/types";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: Message;
  isSent: boolean;
}

export function MessageBubble({ message, isSent }: MessageBubbleProps) {
  return (
    <div className={cn("flex", isSent ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[70%] rounded-2xl px-4 py-2.5 shadow-sm",
          isSent
            ? "bg-bridge-orange text-white rounded-br-md"
            : "bg-white text-bridge-dark border border-gray-100 rounded-bl-md"
        )}
      >
        <p className="text-sm leading-relaxed">{message.content}</p>
        <span
          className={cn(
            "text-[10px] mt-1 block text-right",
            isSent ? "text-white/70" : "text-bridge-muted"
          )}
        >
          {message.timestamp}
        </span>
      </div>
    </div>
  );
}
