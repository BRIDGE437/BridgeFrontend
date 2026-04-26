import { MatchCard } from "@/components/match/MatchCard";
import { Match } from "@/lib/types";

interface MatchGridProps {
  matches: Match[];
}

export function MatchGrid({ matches }: MatchGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {matches.map((match) => (
        <MatchCard key={match.id} match={match} />
      ))}
    </div>
  );
}
