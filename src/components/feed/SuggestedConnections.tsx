import Link from "next/link";
import { UserPlus } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { SuggestedUser } from "@/lib/types";

interface SuggestedConnectionsProps {
  suggestions: SuggestedUser[];
}

export function SuggestedConnections({ suggestions }: SuggestedConnectionsProps) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-bold text-sm text-bridge-dark">
          Önerilen Bağlantılar
        </h4>
        <button className="text-xs text-bridge-orange font-semibold hover:underline">
          Tümünü Gör
        </button>
      </div>
      <div className="space-y-3">
        {suggestions.map((user) => (
          <div key={user.id} className="flex items-center gap-3">
            <Avatar name={user.name} size="sm" userId={user.id} />
            <div className="flex-1 min-w-0">
              <Link href={`/profil/${user.id}`} className="text-sm font-semibold text-bridge-dark truncate block hover:underline">
                {user.name}
              </Link>
              <p className="text-xs text-bridge-muted truncate">{user.title}</p>
            </div>
            <button className="p-1.5 rounded-full hover:bg-bridge-orange/10 text-bridge-orange transition-colors">
              <UserPlus className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </Card>
  );
}
