import { TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { TrendItem } from "@/lib/types";

interface TrendingTopicsProps {
  trends: TrendItem[];
}

export function TrendingTopics({ trends }: TrendingTopicsProps) {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-4 h-4 text-bridge-orange" />
        <h4 className="font-bold text-sm text-bridge-dark">
          Ekosistem Trendleri
        </h4>
      </div>
      <div className="space-y-3">
        {trends.map((trend, i) => (
          <div
            key={i}
            className="flex items-center justify-between py-1"
          >
            <span className="text-sm text-bridge-orange font-medium">
              {trend.tag}
            </span>
            <span className="text-xs text-bridge-muted">
              {trend.shareCount} paylaşım
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
