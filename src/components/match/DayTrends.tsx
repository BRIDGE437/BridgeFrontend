import { Card } from "@/components/ui/card";
import { DayTrend } from "@/lib/types";

interface DayTrendsProps {
  trends: DayTrend[];
}

export function DayTrends({ trends }: DayTrendsProps) {
  return (
    <Card className="p-5">
      <h4 className="font-bold text-sm text-bridge-dark mb-4">
        Günün Trendleri
      </h4>
      <div className="space-y-3">
        {trends.map((trend, i) => (
          <div key={i}>
            <span className="text-[0.65rem] font-bold text-bridge-orange uppercase tracking-wider">
              {trend.category}
            </span>
            <h5 className="text-sm font-semibold text-bridge-dark mt-0.5">
              {trend.title}
            </h5>
            <p className="text-xs text-bridge-muted">{trend.engagement}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
