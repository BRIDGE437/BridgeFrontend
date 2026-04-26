interface StatItemProps {
  label: string;
  value: string | number;
}

export function StatItem({ label, value }: StatItemProps) {
  return (
    <div className="text-center">
      <div className="text-lg font-bold text-bridge-dark">{typeof value === 'number' ? value.toLocaleString('tr-TR') : value}</div>
      <div className="text-xs text-bridge-muted">{label}</div>
    </div>
  );
}
