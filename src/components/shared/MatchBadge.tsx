interface MatchBadgeProps {
  percentage: number;
}

export function MatchBadge({ percentage }: MatchBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-bridge-orange px-3 py-1 text-xs font-bold text-white">
      %{percentage} EŞLEŞME
    </span>
  );
}
