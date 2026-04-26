import { TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { EcoTrend } from "@/lib/types";

interface TrendPanelProps {
  trends: EcoTrend[];
}

export function TrendPanel({ trends }: TrendPanelProps) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-bold text-sm text-bridge-dark">
          Eko-Sistem Trendleri
        </h4>
        <TrendingUp className="w-4 h-4 text-bridge-orange" />
      </div>
      <div className="space-y-4">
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
      <button className="mt-4 text-xs text-bridge-orange font-semibold hover:underline">
        Tümünü Gör
      </button>
    </Card>
  );
}
