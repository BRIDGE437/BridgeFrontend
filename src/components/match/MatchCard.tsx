import Link from "next/link";
import { MoreHorizontal } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MatchBadge } from "@/components/shared/MatchBadge";
import { TrustScore } from "@/components/shared/TrustScore";
import { Match } from "@/lib/types";

interface MatchCardProps {
  match: Match;
}

export function MatchCard({ match }: MatchCardProps) {
  return (
    <Card className="p-5 hover:shadow-md relative">
      {/* Match Badge */}
      <div className="absolute top-4 right-4">
        <MatchBadge percentage={match.matchPercentage} />
      </div>

      {/* Avatar & Trust Score */}
      <div className="flex flex-col items-center text-center mt-2">
        <Avatar name={match.name} size="lg" userId={match.id} />
        <TrustScore score={match.trustScore} />

        <Link href={`/profil/${match.id}`} className="mt-2 font-bold text-bridge-dark text-sm hover:underline">
          {match.name}
        </Link>
        <p className="text-xs text-bridge-orange font-medium">{match.title}</p>
      </div>

      {/* Reasons */}
      <div className="mt-4 space-y-2">
        {match.reasons.map((reason, i) => (
          <div key={i} className="flex items-start gap-2">
            <span className="text-bridge-orange mt-0.5 text-sm">•</span>
            <p className="text-xs text-bridge-dark leading-relaxed">{reason}</p>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4">
        <Button variant="outline" size="sm" className="flex-1">
          Bağlan
        </Button>
        <button className="p-2 rounded-full hover:bg-bridge-cream transition-colors">
          <MoreHorizontal className="w-4 h-4 text-bridge-muted" />
        </button>
      </div>
    </Card>
  );
}
