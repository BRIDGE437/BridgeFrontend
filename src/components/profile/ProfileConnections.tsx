import Link from "next/link";
import { Users } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Connection } from "@/lib/types";

interface ProfileConnectionsProps {
  connections: Connection[];
  totalCount: number;
}

export function ProfileConnections({ connections, totalCount }: ProfileConnectionsProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-bridge-dark font-display">
          Bağlantılar
          <span className="ml-2 text-sm font-normal text-bridge-muted">
            {totalCount.toLocaleString("tr-TR")}
          </span>
        </h3>
        <button className="text-xs text-bridge-orange font-semibold hover:underline">
          Tümünü Gör
        </button>
      </div>

      {connections.length === 0 ? (
        <div className="flex flex-col items-center py-8 text-center">
          <Users className="w-10 h-10 text-bridge-muted/30 mb-3" />
          <p className="text-sm text-bridge-muted">Henüz bağlantı yok</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {connections.slice(0, 6).map((conn) => (
            <Link
              key={conn.id}
              href={`/profil/${conn.userId}`}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-bridge-cream transition-colors"
            >
              <Avatar name={conn.name} src={conn.avatar} size="md" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-bridge-dark truncate">
                  {conn.name}
                </p>
                <p className="text-xs text-bridge-muted truncate">
                  {conn.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </Card>
  );
}
