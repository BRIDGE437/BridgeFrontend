interface TrustScoreProps {
  score: number;
}

export function TrustScore({ score }: TrustScoreProps) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="text-[0.6rem] text-bridge-muted uppercase tracking-wider font-semibold">
        GÜVEN SKORU
      </span>
      <span className="text-xl font-bold text-bridge-dark font-display">
        {score}
      </span>
    </div>
  );
}
