import { Users, UserPlus, Eye, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { NetworkStats } from "@/lib/types";

interface NetworkStatsHeaderProps {
  stats: NetworkStats;
}

export function NetworkStatsHeader({ stats }: NetworkStatsHeaderProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        {/* Total Connections */}
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 rounded-xl bg-bridge-cream flex items-center justify-center">
            <Users className="w-5 h-5 text-bridge-dark" />
          </div>
          <div>
            <p className="text-2xl font-bold text-bridge-dark font-display">
              {stats.totalConnections.toLocaleString("tr-TR")}
            </p>
            <p className="text-xs text-bridge-muted">Toplam Bağlantı</p>
          </div>
        </div>

        <div className="w-px h-12 bg-gray-100" />

        {/* New Requests */}
        <div className="flex items-center gap-3 flex-1 justify-center">
          <div className="w-10 h-10 rounded-xl bg-bridge-orange/10 flex items-center justify-center">
            <UserPlus className="w-5 h-5 text-bridge-orange" />
          </div>
          <div>
            <p className="text-2xl font-bold text-bridge-orange font-display">
              {stats.newRequestsThisWeek}
            </p>
            <p className="text-xs text-bridge-muted">Yeni İstek</p>
          </div>
        </div>

        <div className="w-px h-12 bg-gray-100" />

        {/* Profile Views */}
        <div className="flex items-center gap-3 flex-1 justify-end">
          <div className="w-10 h-10 rounded-xl bg-bridge-cream flex items-center justify-center">
            <Eye className="w-5 h-5 text-bridge-dark" />
          </div>
          <div>
            <p className="text-2xl font-bold text-bridge-dark font-display">
              {stats.profileViewsCount}
            </p>
            <div className="flex items-center gap-1">
              <p className="text-xs text-bridge-muted">Profil Görüntülenme</p>
              <span className="flex items-center text-xs text-emerald-600 font-semibold">
                <TrendingUp className="w-3 h-3 mr-0.5" />
                +{stats.profileViewsTrend}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
