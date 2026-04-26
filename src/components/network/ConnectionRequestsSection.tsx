import { Badge } from "@/components/ui/badge";
import { ConnectionRequestCard } from "@/components/network/ConnectionRequestCard";
import { ConnectionRequest } from "@/lib/types";

interface ConnectionRequestsSectionProps {
  requests: ConnectionRequest[];
}

export function ConnectionRequestsSection({
  requests,
}: ConnectionRequestsSectionProps) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-lg font-bold text-bridge-dark font-display">
          Bağlantı İstekleri
        </h2>
        <Badge variant="match">{requests.length}</Badge>
      </div>
      <div className="space-y-3">
        {requests.map((req) => (
          <ConnectionRequestCard key={req.id} request={req} />
        ))}
      </div>
    </div>
  );
}
