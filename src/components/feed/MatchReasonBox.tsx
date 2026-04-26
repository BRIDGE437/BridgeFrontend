interface MatchReasonBoxProps {
  reasons: string[];
}

export function MatchReasonBox({ reasons }: MatchReasonBoxProps) {
  return (
    <div className="bg-bridge-orange/5 border border-bridge-orange/15 rounded-xl p-3 mt-3">
      <p className="text-xs font-bold text-bridge-orange uppercase tracking-wide mb-2">
        Neden Eşleştiniz?
      </p>
      <ul className="space-y-1">
        {reasons.map((reason, i) => (
          <li key={i} className="text-xs text-bridge-dark flex items-start gap-1.5">
            <span className="text-bridge-orange mt-0.5">•</span>
            {reason}
          </li>
        ))}
      </ul>
    </div>
  );
}
